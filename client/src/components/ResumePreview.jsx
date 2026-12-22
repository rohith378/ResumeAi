import React from 'react'
import ClassicTemplate from './templates/ClassicTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import ModernTemplate from './templates/ModernTemplate'

const printStyles = `
@page { size: A4; margin: 10mm; }
@media print {
  html, body { width: auto; height: auto; overflow: visible; }
  #resume-preview { -webkit-print-color-adjust: exact; print-color-adjust: exact; overflow-wrap: anywhere; }
  #resume-preview h1, #resume-preview h2, #resume-preview h3 { break-after: avoid; }
  [role="status"] { display: none; }
}
`

const ResumePreview = ({ data, template, accentColor, classes = '' }) => {
  if (/^[a-f0-9]{6}$/i.test(accentColor)) accentColor = '#' + accentColor
  const renderTemplate = () => {
    switch (template) {
      case 'modern': return <ModernTemplate data={data} accentColor={accentColor} />
      case 'minimal': return <MinimalTemplate data={data} accentColor={accentColor} />
      case 'minimal-image': return <MinimalImageTemplate data={data} accentColor={accentColor} />
      default: return <ClassicTemplate data={data} accentColor={accentColor} />
    }
  }

  return (
    <div className='w-full bg-gray-100 print:bg-white'>
      <style>{printStyles}</style>
      <div id='resume-preview' className={'border border-gray-200 print:shadow-none print:border-none ' + classes}>
        {renderTemplate()}
      </div>
    </div>
  )
}

export default ResumePreview
