import { useLayoutEffect, useRef } from 'react'
import ClassicTemplate from './templates/ClassicTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import ModernTemplate from './templates/ModernTemplate'
import IndustryTemplate, { ExtraDetails } from './templates/IndustryTemplate'
import { templates } from '../utils/templates'
import './paper.css'

const legacy = { classic: ClassicTemplate, modern: ModernTemplate, minimal: MinimalTemplate, 'minimal-image': MinimalImageTemplate }

function Document({ data, template, accentColor }) {
  const id = templates.some(t => t.id === template) ? template : 'classic'
  const Legacy = legacy[id]
  if (!Legacy) return <IndustryTemplate data={data} variant={id} accentColor={accentColor} />
  return <>
    <Legacy data={data} accentColor={accentColor} />
    <div className="legacy-extra"><ExtraDetails data={data} /></div>
  </>
}

// A fixed A4 sheet preserves the exact line lengths when the viewport changes.
// Print uses normal document flow so the browser can paginate long resumes.
export default function ResumePreview({ data, template = data.template, accentColor = data.accent_color, thumbnail = false }) {
  const outer = useRef(null)
  const sheet = useRef(null)
  useLayoutEffect(() => {
    const frame = outer.current
    const page = sheet.current
    const resize = () => {
      if (!frame.clientWidth || !page.offsetWidth || window.matchMedia('print').matches) return
      const scale = frame.clientWidth / page.offsetWidth
      frame.style.setProperty('--scale', scale)
      frame.style.height = Math.ceil(page.offsetHeight * scale) + 'px'
    }
    const observer = new ResizeObserver(resize)
    observer.observe(frame)
    observer.observe(page)
    resize()
    return () => observer.disconnect()
  }, [])
  const color = /^#?[\da-f]{6}$/i.test(accentColor) ? '#' + accentColor.replace('#', '') : '#3656e7'
  return <div className="sheet-frame" ref={outer} inert={thumbnail || undefined} aria-hidden={thumbnail || undefined}>
    <div className="sheet" ref={sheet} id={thumbnail ? undefined : 'resume-preview'}>
      <Document data={data} template={template} accentColor={color} />
    </div>
  </div>
}
