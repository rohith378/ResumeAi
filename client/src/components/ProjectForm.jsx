import { Plus, Trash2 } from 'lucide-react'
import React from 'react'

const ProjectForm = ({ data = [], onChange }) => {
  const addProject = () => {
    const newProject = { name: '', type: '', link: '', description: '' }
    onChange([...(data || []), newProject])
  }

  const removeProject = (index) => {
    onChange(data.filter((_, i) => i !== index))
  }

  const updateProject = (index, field, value) => {
    const updated = [...data]
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated)
  }

  return (
    <div>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Projects</h3>
          <p className='text-sm text-gray-500'>Use a new line for each bullet.</p>
        </div>
        <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors'>
          <Plus className='size-4' />Add Project
        </button>
      </div>

      <div className='space-y-4 mt-6'>
        {(data || []).map((project, index) => (
          <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
            <div className='flex justify-between items-start'>
              <h4>Project #{index + 1}</h4>
              <button aria-label="Remove project" onClick={() => removeProject(index)} className='text-red-500 hover:text-red-700 transition-colors'>
                <Trash2 className='size-4' />
              </button>
            </div>
            <div className='grid gap-3'>
              <input value={project.name || ''} onChange={(e) => updateProject(index, 'name', e.target.value)} type='text' placeholder='Project Name' className='px-3 py-2 text-sm rounded-lg border border-gray-200' />
              <input value={project.type || ''} onChange={(e) => updateProject(index, 'type', e.target.value)} type='text' placeholder='Technologies or project type' aria-label='Technologies or project type' className='px-3 py-2 text-sm rounded-lg border border-gray-200' />
              <input value={project.link || ''} onChange={e => updateProject(index, 'link', e.target.value)} type="url" placeholder="Live demo URL" aria-label="Live demo URL" className="px-3 py-2 text-sm" />
              <textarea rows={5} value={project.description || ''} onChange={(e) => updateProject(index, 'description', e.target.value)} placeholder='Describe your project...' className='w-full px-3 py-2 text-sm rounded-lg resize-none border border-gray-200' />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectForm
