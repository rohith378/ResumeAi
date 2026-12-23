import { Check } from 'lucide-react'
import ResumePreview from './ResumePreview'
import { example, templates } from '../utils/templates'

export default function TemplateSelector({ selectedTemplate, onChange, items = templates }) {
  return <div className="template-grid">{items.map(({id, name, description}) =>
    <button key={id} type="button" aria-label={name} className="template-tile" aria-pressed={selectedTemplate === id} onClick={() => onChange(id)}>
      <div className="thumbnail"><ResumePreview thumbnail data={example} template={id} /></div>
      <div className="template-label"><b>{name}</b>{selectedTemplate === id && <Check size={17}/>}</div>
      <p>{description}</p>
    </button>
  )}</div>
}
