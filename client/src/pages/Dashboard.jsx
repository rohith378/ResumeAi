import { useState, useEffect } from 'react'
import { Plus, UploadCloud, Pencil, Trash2, FileText, ArrowUpRight, Globe2, Lock } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import { templates, templateName } from '../utils/templates'
import { Modal } from '../components/Studio'
import Navbar from '../components/Navbar'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'

const titles = { create: 'Create Resume', upload: 'Import PDF', rename: 'Rename resume', remove: 'Delete resume?' }

function ResumeCard({ resume, onAction }) {
  const to = '/app/builder/' + resume._id
  const blank = !resume.personal_info?.full_name && !resume.professional_summary && ![resume.skills, resume.education, resume.experience, resume.project].some(list => list?.length)
  return <article className="resume-card">
    <div className="thumbnail">
      {blank ? <div className="draft"><FileText size={39}/><span>Blank draft</span></div> : <ResumePreview data={resume} thumbnail />}
      <Link to={to} className="card-open" aria-label={'Edit ' + resume.title} />
    </div>
    <div className="card-details">
      <Link to={to}><strong>{resume.title}</strong><ArrowUpRight size={17}/></Link>
      <p>{templateName(resume.template)} · Edited {new Date(resume.updatedAt).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })}</p>
      <div className="actions">
        <span>{resume.public ? <><Globe2 size={14}/> Public</> : <><Lock size={14}/> Private</>}</span>
        <button className="ui-btn quiet" aria-label={'Rename ' + resume.title} onClick={() => onAction('rename', resume)}><Pencil size={16}/></button>
        <button className="ui-btn quiet danger" aria-label={'Delete ' + resume.title} onClick={() => onAction('remove', resume)}><Trash2 size={16}/></button>
      </div>
    </div>
  </article>
}

export default function Dashboard() {
  const { token } = useSelector(state => state.auth)
  const [search, setSearch] = useSearchParams()
  const initial = templates.find(t => t.id === search.get('template'))
  const [template, setTemplate] = useState(initial?.id || 'studio')
  const [resumes, setResumes] = useState(null)
  const [formError, setFormError] = useState('')
  const [error, setError] = useState(false)
  const [mode, setMode] = useState(initial ? 'create' : '')
  const [title, setTitle] = useState('')
  const [selected, setSelected] = useState(null)
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const headers = { Authorization: 'Bearer ' + token }

  useEffect(() => {
    const controller = new AbortController()
    document.title = 'My resumes · Resume Studio'
    api.get('/api/users/resumes', {
      headers: { Authorization: 'Bearer ' + token }, signal: controller.signal,
    }).then(({ data }) => setResumes(data.resumes.sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt))))
      .catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [token])

  function open(action, resume, id = 'studio') {
    setTitle(resume?.title || '')
    setFormError('')
    setFile(null)
    setSelected(resume)
    setTemplate(id)
    setMode(action)
  }
  function close() {
    setMode('')
    if (initial) setSearch({}, { replace: true })
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    if (mode !== 'remove' && !title.trim()) return setFormError('Enter a resume title.')
    setFormError('')
    setBusy(true)
    try {
      const params = { title: title.trim(), template }
      if (mode === 'create') {
        const { data } = await api.post('/api/resumes/create', params, { headers })
        navigate('/app/builder/' + data.resume._id, { replace: !!initial })
      } else if (mode === 'upload') {
        if (!file || !file.name.toLowerCase().endsWith('.pdf')) return setFormError('Select a PDF.')
        const { default: pdfToText } = await import('../utils/pdfText')
        const resumeText = await pdfToText(file)
        const { data } = await api.post('/api/ai/upload-resume', { ...params, resumeText }, { headers })
        navigate('/app/builder/' + data.resumeId)
      } else if (mode === 'rename') {
        await api.put('/api/resumes/update', { resumeId: selected._id, resumeData: { title: params.title } }, { headers })
        setResumes(all => all.map(r => r._id === selected._id ? { ...r, title: params.title } : r))
        close()
      } else if (mode === 'remove') {
        await api.delete('/api/resumes/delete/' + selected._id, { headers })
        setResumes(all => all.filter(r => r._id !== selected._id))
        close()
      }
    } catch (e) { setFormError(e.response?.data?.message || e.message) }
    finally { setBusy(false) }
  }
  return <div className="dashboard">
    <Navbar>
      <button className="ui-btn" onClick={() => open('upload')}><UploadCloud size={17} /> Import PDF</button>
      <button className="ui-btn primary" onClick={() => open('create')}><Plus size={17} /> New Resume</button>
    </Navbar>
    <main>
      <h1>My Resumes</h1>
      {error ? <p role="alert">Could not load your resumes. <button className="underline" onClick={() => window.location.reload()}>Retry</button></p>
        : !resumes ? <p role="status">Loading resumes…</p>
        : resumes.length ? <div className="resume-grid">{resumes.map(r => <ResumeCard key={r._id} resume={r} onAction={open}/>)}</div>
        : <p className="muted">Start with a template below or import an existing PDF.</p>}
      {resumes && <section className="starter">
        <h2>{resumes.length ? 'Start another resume' : 'Choose a template'}</h2>
        <TemplateSelector onChange={id => open('create', null, id)} />
      </section>}
    </main>
    {mode && <Modal title={titles[mode]} onClose={close} busy={busy}>
      <form className="space-y-5" onSubmit={submit}>
        {mode === 'remove' ? <p>Delete “{selected.title}” and its shared link? This cannot be undone.</p> :
          <label className="field">Resume title
            <input required autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="Resume title (e.g. Software Engineer)" />
          </label>}
        {mode === 'upload' && <>
          <label className="field">PDF with selectable text
            <input type="file" required accept="application/pdf,.pdf" onChange={e => setFile(e.target.files[0])} />
          </label>
          <p className="muted">Your resume text and embedded links go to the AI parser. Review the imported details before sharing.</p>
        </>}
        {['create','upload'].includes(mode) && <label className="field">Template
          <select value={template} onChange={e => setTemplate(e.target.value)}>{templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        </label>}
        {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
        <button type="submit" disabled={busy} className={'ui-btn w-full ' + (mode === 'remove' ? 'destructive' : 'primary')}>
          {busy ? (mode === 'upload' ? 'Importing…' : 'Please wait…') : ({remove:'Delete resume', rename:'Save title'})[mode] || titles[mode]}
        </button>
      </form>
    </Modal>}
  </div>
}
