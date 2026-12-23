import { createElement, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ATSResult from '../components/atsResult'
import {
  ArrowLeft, AlignLeft, Briefcase, FileText, FolderIcon,
  GraduationCap, Share2, Sparkles, User, Download,
  Eye, EyeOff, Save, ChevronLeft, ChevronRight, Palette, LayoutTemplate, Maximize2, ListChecks, ChevronDown, LoaderCircle
} from 'lucide-react'
import PersonalInfoForm from '../components/PersonalInfoForm'
import ResumePreview from '../components/ResumePreview'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import { toast } from 'react-hot-toast'

import AdditionalForm from '../components/AdditionalForm'
import { Brand, Modal } from '../components/Studio'
import { templateName } from '../utils/templates'

const SECTIONS = [
  { id: 'personal', name: 'Personal details', icon: User },
  { id: 'summary', name: 'Summary', icon: AlignLeft },
  { id: 'experience', name: 'Experience', icon: Briefcase },
  { id: 'education', name: 'Education', icon: GraduationCap },
  { id: 'projects', name: 'Projects', icon: FolderIcon },
  { id: 'skills', name: 'Skills', icon: Sparkles },
  { id: 'extra', name: 'Additional info', icon: FileText },
]

const ResumeBuilder = () => {
  const { resumeId } = useParams()
  return <Editor key={resumeId} resumeId={resumeId} />
}

const Editor = ({ resumeId }) => {
  const { token } = useSelector(state => state.auth)
  const [showPreview, setShowPreview] = useState(false)

  const [resumeData, setData] = useState(null)
  const [dialog, setDialog] = useState('')
  const [dirty, setDirty] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const revision = useRef(0)
  const scrollPane = useRef(null)
  function setresumeData(value) {
    revision.current++
    setDirty(true)
    setData(value)
  }
  function update(key, value) {
    setresumeData(previous => ({ ...previous, [key]: value }))
  }
  function changeSection(index) {
    setActiveSectionIndex(index)
    setAtsResult(null)
    setShowPreview(false)
    scrollPane.current?.scrollTo(0, 0)
  }
  function leave(e) {
    if (dirty && !window.confirm('Leave without saving your changes?')) e.preventDefault()
  }
  useEffect(() => {
    if (!dirty) return
    const warn = e => { e.preventDefault(); e.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  const [loadError, setLoadError] = useState(null)
  const [photo, setPhoto] = useState(null)

  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)
  const [atsResult, setAtsResult] = useState(null)
  const [atsLoading, setAtsLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const activeSection = SECTIONS[activeSectionIndex]

  useEffect(() => {
    const controller = new AbortController()
    api.get('/api/resumes/get/' + resumeId, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then(({ data }) => {
      setData(data.resume)
      document.title = data.resume.title
    }).catch(error => {
      if (!controller.signal.aborted) setLoadError(error.response?.data?.message || 'Could not load your resume.')
    })
    return () => controller.abort()
  }, [resumeId, token])

  if (loadError) return <div role="alert" className="p-8">{loadError} <Link className="underline" to="/app">Back to dashboard</Link></div>
  if (resumeData?._id !== resumeId) return <p className="p-8" role="status">Loading resume…</p>

  const selectPhoto = file => {
    revision.current++
    setDirty(true)
    setPhoto(file)
    setRemoveBackground(false)
  }

  const saveResume = async () => {
    try {
      const sentRevision = revision.current
      setSaving(true)
      const updated = { ...resumeData, personal_info: { ...resumeData.personal_info } }
      delete updated.personal_info.image
      delete updated.public
      const formData = new FormData()
      formData.append('resumeId', resumeId)
      formData.append('resumeData', JSON.stringify(updated))
      if (photo) {
        formData.append('image', photo)
        if (removeBackground) formData.append('removeBackground', 'yes')
      }
      const { data } = await api.put('/api/resumes/update', formData, { headers: { Authorization: `Bearer ${token}` } })
      // Keep any edits made while waiting for the upload to finish.
      setData(prev => ({
        ...prev, personal_info: { ...prev.personal_info, image: data.resume.personal_info.image },
      }))
      if (photo) setPhoto(current => current === photo ? null : current)
      if (sentRevision === revision.current) {
        setDirty(false)
        toast.success('Saved!')
      } else toast.success('Saved. Newer changes are still pending.')
    } catch (e) { toast.error(e?.response?.data?.message || e.message) }
    finally { setSaving(false) }
  }

  const changeVisibility = async () => {
    if (!resumeData.public && !window.confirm('Make the saved version public? Anyone with the link can see your contact details.')) return
    setPublishing(true)
    try {
      const { data } = await api.put('/api/resumes/update', { resumeId, resumeData: { public: !resumeData.public } },
        { headers: { Authorization: 'Bearer ' + token } })
      setData(prev => ({ ...prev, public: data.resume.public }))
      toast.success(data.resume.public ? 'Public link enabled' : 'Resume is private')
    } catch { toast.error('Could not change sharing settings.') }
    finally { setPublishing(false) }
  }

  const handleShare = async () => {
    const url = window.location.origin + '/view/' + resumeId
    try {
      if (navigator.share) await navigator.share({ url, text: 'My Resume' })
      else { await navigator.clipboard.writeText(url); toast.success('Link copied!') }
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt('Copy your resume link', url)
    }
  }

  const checkATS = async () => {
    try {
      setShowPreview(false); setAtsLoading(true); setAtsResult(null); scrollPane.current?.scrollTo(0, 0)
      const res = await api.post('/api/resumes/ats-score', { resumeData }, { headers: { Authorization: `Bearer ${token}` } })
      setAtsResult(res.data.result)
    } catch (e) { toast.error(e?.response?.data?.message || e.message) }
    finally { setAtsLoading(false) }
  }

  const current = activeSection.id
  const preview = photo ? { ...resumeData, personal_info: { ...resumeData.personal_info, image: photo } } : resumeData
  const template = templateName(resumeData.template)
  const isLast = activeSectionIndex === SECTIONS.length - 1
  const locked = publishing || saving
  return <div className={'editor-shell' + (showPreview ? ' expanded' : '')}>
    <header className="studio-bar">
      <Brand onClick={leave}/>
      <div className="crumb">
        <Link to="/app" onClick={leave}><ArrowLeft size={16}/> My resumes</Link>
        <ChevronRight size={15} /><strong>{resumeData.title}</strong>
      </div>
      <div className="actions">
        <button aria-label="ATS Score" className="ui-btn quiet" onClick={checkATS} disabled={atsLoading}>
          <ListChecks size={18}/><span>ATS <span className="long-label">check</span></span>
        </button>
        <button className="ui-btn quiet" aria-label={resumeData.public ? 'Public' : 'Private'} onClick={changeVisibility} disabled={locked}>
          {resumeData.public ? <Eye size={17}/> : <EyeOff size={17}/>} <span className="long-label">{resumeData.public ? 'Public' : 'Private'}</span>
        </button>
        {resumeData.public && <button aria-label="Share" onClick={handleShare} className="ui-btn quiet"><Share2 size={17}/></button>}
        <button className="ui-btn" aria-label="Save Changes" disabled={locked} onClick={saveResume}>
          {saving ? <LoaderCircle className="animate-spin" size={16}/> : <Save size={16}/>} {saving ? 'Saving…' : 'Save'}
        </button>
        <button aria-label="Download" className="ui-btn primary" onClick={() => window.print()}>
          <Download size={17}/><span><span className="long-label">Export </span>PDF</span>
        </button>
      </div>
    </header>
    <div className="mobile-tools">
      <select aria-label="Resume section" value={activeSectionIndex} disabled={atsLoading} onChange={e => changeSection(Number(e.target.value))}>
        {SECTIONS.map((item, i) => <option key={item.id} value={i}>{item.name}</option>)}
      </select>
      <button className="ui-btn quiet" aria-label="Template" onClick={() => setDialog('template')}><LayoutTemplate size={18}/></button>
      <button className="ui-btn quiet" aria-label="Accent color" onClick={() => setDialog('accent')}><Palette size={18}/></button>
      <button className="ui-btn" onClick={() => setShowPreview(!showPreview)}>{showPreview ? 'Edit' : 'Preview'}</button>
    </div>
    <main className="work-area">
      <nav className="side-nav">
        <h2>Sections</h2>
        {SECTIONS.map(({id, name, icon: Icon}, i) => <button key={id} className={current === id && !atsResult ? 'selected' : ''} disabled={atsLoading} onClick={() => changeSection(i)}>
          {createElement(Icon, { size: 17 })}{name}
        </button>)}
        <hr/><h2>Design</h2>
        <button aria-label="Template" onClick={() => setDialog('template')}><LayoutTemplate size={17}/>Template</button>
        <button aria-label="Accent color" onClick={() => setDialog('accent')}><Palette size={17}/>Accent color <span className="color-dot" style={{background:resumeData.accent_color}}/></button>
      </nav>
      <div className="form-pane">
        <div className="fields" ref={scrollPane}>
          {atsLoading ? <p role="status" className="flex items-center gap-3"><LoaderCircle className="animate-spin" size={18}/>Analyzing resume…</p>
            : atsResult ? <ATSResult result={atsResult} onClose={() => setAtsResult(null)} />
            : <>
              {current === 'personal' && <PersonalInfoForm data={resumeData.personal_info || {}} onChange={d => update('personal_info', d)} photo={photo} onPhoto={selectPhoto} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground} />}
              {current === 'summary' && <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={d => update('professional_summary', d)} setresumeData={setresumeData} />}
              {current === 'experience' && <ExperienceForm data={resumeData.experience || []} onChange={d => update('experience', d)} />}
              {current === 'education' && <EducationForm data={resumeData.education || []} onChange={d => update('education', d)} />}
              {current === 'projects' && <ProjectForm data={resumeData.project || []} onChange={d => update('project', d)} />}
              {current === 'skills' && <SkillsForm data={resumeData.skills || []} onChange={d => update('skills', d)} />}
              {current === 'extra' && <AdditionalForm data={resumeData} update={update}/>}
            </>}
        </div>
        <footer className="step-footer">
          <span role="status">{saving ? 'Saving…' : dirty ? 'Unsaved changes' : 'Saved'}</span>
          <div className="actions">
            {activeSectionIndex > 0 && !atsResult && <button className="ui-btn quiet" aria-label="Previous" onClick={() => changeSection(activeSectionIndex - 1)} disabled={atsLoading}><ChevronLeft size={18}/> Back</button>}
            <button className="ui-btn primary" disabled={atsLoading} onClick={() => atsResult ? setAtsResult(null) : isLast ? setShowPreview(true) : changeSection(activeSectionIndex + 1)}>
              {atsResult ? 'Edit resume' : isLast ? 'Review' : 'Next'}<ChevronRight size={17}/>
            </button>
          </div>
        </footer>
      </div>
      <section className="paper-pane dots" aria-label="Resume preview">
        <div className="paper-width">
          <div className="view-tools">
            <button className="ui-btn quiet" onClick={() => setDialog('template')}><LayoutTemplate size={16}/> {template} <ChevronDown size={14}/></button>
            <button className="ui-btn quiet" onClick={() => setShowPreview(!showPreview)}>{showPreview ? <><ArrowLeft size={16}/> Back to editor</> : <><Maximize2 size={16}/> Preview</>}</button>
          </div>
          <ResumePreview data={preview} />
          <p className="paper-note">A4 · Choose “Save as PDF” in the print dialog.</p>
        </div>
      </section>
    </main>
    {dialog === 'template' && <Modal wide title="Choose a template" onClose={() => setDialog('')}>
      <TemplateSelector selectedTemplate={resumeData.template} onChange={id => { update('template', id); setDialog('') }}/>
    </Modal>}
    {dialog === 'accent' && <Modal title="Accent color" onClose={() => setDialog('')}>
      <ColorPicker selectedColor={resumeData.accent_color} onChange={color => { update('accent_color', color); setDialog('') }} />
    </Modal>}
  </div>
}

export default ResumeBuilder
