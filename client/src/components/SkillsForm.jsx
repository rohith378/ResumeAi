import { useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function SkillsForm({ data = [], onChange }) {
  const [group, setGroup] = useState('')
  const [value, setValue] = useState('')
  function add(e) {
    e.preventDefault()
    const category = group.trim().replace(/:$/, '')
    const next = category ? [category + ': ' + value.trim()] : value.split(',').map(s => s.trim()).filter(Boolean)
    if (!value.trim()) return
    onChange([...new Set([...data, ...next])])
    setValue('')
    setGroup('')
  }
  return <div className="space-y-5">
    <h3>Skills</h3>
    <form className="space-y-4" onSubmit={add}>
      <label className="field">Group name (optional)
        <input placeholder="Frontend" value={group} onChange={e => setGroup(e.target.value)} />
      </label>
      <label className="field">Skills, separated by commas
        <input placeholder="React, JavaScript, CSS" value={value} onChange={e => setValue(e.target.value)} />
      </label>
      <button className="ui-btn primary" disabled={!value.trim()}><Plus size={16} /> Add skills</button>
    </form>
    <div className="space-y-2">
      {data.map((skill, i) => <div className="skill-entry" key={i}>
        <input aria-label={'Skill ' + (i + 1)} value={skill} onChange={e => onChange(data.map((s, j) => j === i ? e.target.value : s))} />
        <button aria-label={'Remove ' + skill} onClick={() => onChange(data.filter((_, j) => j !== i))}><X size={17} /></button>
      </div>)}
    </div>
  </div>
}
