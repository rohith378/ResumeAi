import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight, ScanText, Download, WandSparkles } from 'lucide-react'
import { useState } from 'react'
import { Brand, Modal, PaperArt } from '../components/Studio'
import TemplateSelector from '../components/TemplateSelector'
import ResumePreview from '../components/ResumePreview'
import { templates, example, templateName } from '../utils/templates'

export default function Home() {
  const user = useSelector(s => s.auth.user)
  const [more, setMore] = useState(false)
  const [preview, setPreview] = useState('')
  const start = user ? '/app' : '/app?state=register'
  return <div className="home-page">
    <header className="studio-bar">
      <Brand />
      <nav><a href="#templates">Templates</a><a href="#features">Features</a></nav>
      <div className="actions">
        {!user && <Link className="ui-btn quiet" to="/app?state=login">Sign in</Link>}
        <Link className="ui-btn primary" to={start}>{user ? 'My resumes' : 'Get started'} <ArrowRight size={16}/></Link>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>A resume built<br />for <em>your next role.</em></h1>
          <p>Import a PDF or start fresh. Refine your writing with AI and see every edit on the page.</p>
          <div className="actions">
            <Link className="ui-btn primary" to={start}>Build my resume <ArrowRight size={19}/></Link>
            <a className="ui-btn quiet" href="#templates">View examples</a>
          </div>
        </div>
        <PaperArt />
      </section>
      <section className="catalog" id="templates">
        <div className="page-heading">
          <div><h2>Resume templates</h2><p>Preview a layout before you start. Switch anytime as you write.</p></div>
          <button className="ui-btn" onClick={() => setMore(!more)}>{more ? 'Show fewer' : 'View all ' + templates.length}</button>
        </div>
        <TemplateSelector items={more ? templates : templates.slice(0, 4)} onChange={setPreview} />
      </section>
      <section id="features" className="features">
        <div><WandSparkles/><h3>Refine your writing</h3><p>Use AI to tighten your summary and turn responsibilities into clear achievements.</p></div>
        <div><ScanText/><h3>Check your resume</h3><p>Review missing sections and see suggestions before you apply.</p></div>
        <div><Download/><h3>Export or share</h3><p>Save a PDF for applications or switch on a public link when you’re ready.</p></div>
      </section>
    </main>
    <footer><Brand/><Link className="ui-btn primary" to={start}>Build my resume <ArrowRight size={16}/></Link></footer>
    {preview && <Modal title={templateName(preview)} onClose={() => setPreview('')}>
      <ResumePreview data={example} template={preview} thumbnail />
      <Link className="ui-btn primary use-template" to={start + (user ? '?' : '&') + 'template=' + preview}>Use this template <ArrowRight size={16}/></Link>
    </Modal>}
  </div>
}
