import React, { forwardRef, useState, useRef, useEffect } from 'react'
import { Check, Palette } from 'lucide-react'

const colors = [
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Purple', value: '#8B5CF6' },
  { name: 'Green', value: '#10B981' },
  { name: 'Red', value: '#EF4444' },
  { name: 'Orange', value: '#F97316' },
  { name: 'Teal', value: '#14B8A6' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Gray', value: '#6B7280' },
  { name: 'Black', value: '#1F2937' },
]

const ColorPicker = forwardRef(({ selectedColor, onChange }, ref) => {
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
        aria-label="Accent color"
        onClick={() => setIsOpen(!isOpen)}
        className='flex items-center gap-1 text-sm text-purple-600 bg-purple-50 hover:bg-purple-100 transition-all px-3 py-2 rounded-lg'
      >
        <Palette size={16} />
        <span className='max-sm:hidden'>Accent</span>
      </button>

      {isOpen && (
        <div className='absolute top-full left-0 w-56 grid grid-cols-5 gap-2 p-3 mt-2 z-50 bg-white rounded-xl border border-gray-200 shadow-lg'>
          {colors.map((color) => (
            <div
              key={color.value}
              onClick={() => { onChange(color.value); setIsOpen(false) }}
              className='flex flex-col items-center gap-1 cursor-pointer group'
              title={color.name}
            >
              <div
                className='w-8 h-8 rounded-full border-2 border-transparent group-hover:border-gray-300 transition-all flex items-center justify-center'
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && <Check className='size-4 text-white' />}
              </div>
              <p className='text-[10px] text-gray-500'>{color.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
})

ColorPicker.displayName = 'ColorPicker'
export default ColorPicker
