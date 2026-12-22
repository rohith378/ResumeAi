import { CheckIcon, LayoutIcon } from 'lucide-react'
import React, { forwardRef, useState, useRef, useEffect } from 'react'

const templates = [
  { id: 'classic', name: 'Classic', preview: 'Clean traditional format with professional typography.' },
  { id: 'modern', name: 'Modern', preview: 'Sleek design with strategic use of color and modern fonts.' },
  { id: 'minimal-image', name: 'Minimal Image', preview: 'Minimal design with a profile image.' },
  { id: 'minimal', name: 'Minimal', preview: 'Ultra-clean design that puts content front and center.' },
]

const TemplateSelector = forwardRef(({ selectedTemplate, onChange }, ref) => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className='relative' ref={containerRef}>
      <button
        ref={ref}
        aria-label="Template"
        onClick={() => setIsOpen(!isOpen)}
        className='flex items-center gap-1 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 transition-all px-3 py-2 rounded-lg'
      >
        <LayoutIcon size={14} />
        <span className='max-sm:hidden'>Template</span>
      </button>

      {isOpen && (
        <div className='absolute top-full left-0 w-64 p-3 mt-2 space-y-2 z-50 bg-white rounded-xl border border-gray-200 shadow-lg'>
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => { onChange(template.id); setIsOpen(false) }}
              className={`relative p-3 border rounded-lg cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className='flex items-center justify-between'>
                <h4 className='font-medium text-sm text-gray-800'>{template.name}</h4>
                {selectedTemplate === template.id && (
                  <div className='size-5 bg-blue-500 rounded-full flex items-center justify-center shrink-0'>
                    <CheckIcon className='w-3 h-3 text-white' />
                  </div>
                )}
              </div>
              <p className='mt-1 text-xs text-gray-400'>{template.preview}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
})

TemplateSelector.displayName = 'TemplateSelector'
export default TemplateSelector
