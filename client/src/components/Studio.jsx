import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FileCheck2, X, ArrowLeft } from 'lucide-react'
import ResumePreview from './ResumePreview'
import { example } from '../utils/templates'

export function Brand({ to = '/', onClick }) {
  return <Link className="wordmark" to={to} onClick={onClick} aria-label="Resume home">
    <span aria-hidden="true" />resume<b>.</b>
  </Link>
}

export function PaperArt() {
  return <div className="art dots" aria-hidden="true">
    <div className="art-sheet"><ResumePreview thumbnail data={example} template="studio" /></div>
    <div className="art-label"><FileCheck2 size={20} /> One-page resume</div>
  </div>
}

export function AuthScreen({ children }) {
  return <div className="studio-auth">
    <header className="studio-bar"><Brand/><Link to="/" className="ui-btn quiet"><ArrowLeft size={16}/> Back to home</Link></header>
    <main><div className="auth-form">{children}</div><PaperArt /></main>
  </div>
}

export function Modal({ title, onClose, children, wide = false, busy = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const modal = ref.current
    modal.showModal()
    return () => modal.close()
  }, [])
  return <dialog className={'dialog' + (wide ? ' gallery-dialog' : '')} aria-label={title} ref={ref}
    onCancel={e => { e.preventDefault(); if (!busy) onClose() }}
    onClick={e => { if (e.target === e.currentTarget && !busy) onClose() }}>
    <div className="dialog-body">
      <div className="dialog-head"><h2>{title}</h2><button aria-label="Close" type="button" disabled={busy} className="ui-btn quiet" onClick={onClose}><X size={18}/></button></div>
      {children}
    </div>
  </dialog>
}
