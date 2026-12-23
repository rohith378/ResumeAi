import { Check } from 'lucide-react'
const colors = [
  ['Blue','#3B82F6'], ['Indigo','#4f46e5'], ['Purple','#7c3aed'], ['Forest','#157047'], ['Wine','#9f2441'],
  ['Terracotta','#b94d24'], ['Teal','#0f766e'], ['Rose','#be185d'], ['Slate','#475569'], ['Black','#161c2c'],
]
export default function ColorPicker({ selectedColor, onChange }) {
  return <div className="palette">
    {colors.map(([name, value]) => {
      const selected = value.toLowerCase() === selectedColor?.toLowerCase()
      return <button key={value} type="button" style={{'--swatch':value}} aria-pressed={selected} onClick={() => onChange(value)}>
        <span>{selected && <Check size={17} />}</span>{name}
      </button>
    })}
  </div>
}
