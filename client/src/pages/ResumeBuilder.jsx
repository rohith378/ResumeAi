import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ATSResult from '../components/atsResult'
import {
  ArrowLeft, Briefcase, FileText, FolderIcon,
  GraduationCap, Share2, Sparkles, User, Download,
  Eye, EyeOff, Save, Palette, Layout, Check
} from 'lucide-react'
import PersonalInfoForm from '../components/PersonalInfoForm'
import ResumePreview from '../components/ResumePreview'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import { toast } from 'react-hot-toast'

const TEMPLATES = [
  { id: 'classic', name: 'Classic' },
  { id: 'modern', name: 'Modern' },
  { id: 'minimal', name: 'Minimal' },
  { id: 'minimal-image', name: 'Minimal Image' },
]

const COLORS = [
  '#3B82F6', '#6366F1', '#8B5CF6', '#10B981',
  '#EF4444', '#F97316', '#14B8A6', '#EC4899',
  '#6B7280', '#1F2937',
]

const SECTIONS = [
  { id: 'personal', name: 'Personal Info', icon: User },
  { id: 'summary', name: 'Summary', icon: FileText },
  { id: 'experience', name: 'Experience', icon: Briefcase },
  { id: 'education', name: 'Education', icon: GraduationCap },
  { id: 'projects', name: 'Projects', icon: FolderIcon },
  { id: 'skills', name: 'Skills', icon: Sparkles },
  { id: 'template', name: 'Template', icon: Layout },
  { id: 'color', name: 'Accent Color', icon: Palette },
]

const ResumeBuilder = () => {
  const { resumeId } = useParams()
  const { token } = useSelector(state => state.auth)

  const [resumeData, setresumeData] = useState({
    _id: '', title: '', personal_info: {},
    professional_summary: '', experience: [],
    education: [], project: [], skills: [],
    template: 'classic', accent_color: '#3B82F6', public: false,
  })

  const [activeSectionId, setActiveSectionId] = useState('personal')
  const [removeBackground, setRemoveBackground] = useState(false)
  const [atsResult, setAtsResult] = useState(null)
  const [atsLoading, setAtsLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const activeSection = SECTIONS.find(s => s.id === activeSectionId)

  const loadExistingResume = async () => {
    try {
      const { data } = await api.get('/api/resumes/get/' + resumeId, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (data.resume) { setresumeData(data.resume); document.title = data.resume.title }
    } catch { toast.error('Failed to load resume') }
  }

  useEffect(() => { loadExistingResume() }, [])

  const saveResume = async () => {
    try {
      setSaving(true)
      let updated = structuredClone(resumeData)
      if (typeof resumeData.personal_info.image === 'object') delete updated.personal_info.image
      const formData = new FormData()
      formData.append('resumeId', resumeId)
      formData.append('resumeData', JSON.stringify(updated))
      removeBackground && formData.append('removeBackground', 'yes')
      typeof resumeData.personal_info.image === 'object' && formData.append('image', resumeData.personal_info.image)
      const { data } = await api.put('/api/resumes/update', formData, { headers: { Authorization: `Bearer ${token}` } })
      setresumeData(data.resume)
      toast.success('Saved!')
    } catch { toast.error('Failed to save') } finally { setSaving(false) }
  }

  const changeVisibility = async () => {
    try {
      const formData = new FormData()
      formData.append('resumeId', resumeId)
      formData.append('resumeData', JSON.stringify({ public: !resumeData.public }))
      await api.put('/api/resumes/update', formData, { headers: { Authorization: `Bearer ${token}` } })
      setresumeData(prev => ({ ...prev, public: !prev.public }))
      toast.success(`Now ${!resumeData.public ? 'public' : 'private'}`)
    } catch { toast.error('Failed') }
  }

  const handleShare = () => {
    const url = window.location.href.split('/app')[0] + '/view/' + resumeId
    if (navigator.share) navigator.share({ url, text: 'My Resume' })
    else { navigator.clipboard.writeText(url); toast.success('Link copied!') }
  }

  const checkATS = async () => {
    try {
      setAtsLoading(true); setAtsResult(null)
      const res = await api.post('/api/resumes/ats-score', { resumeData }, { headers: { Authorization: `Bearer ${token}` } })
      setAtsResult(res.data.result)
    } catch (e) { toast.error(e?.response?.data?.message || e.message) }
    finally { setAtsLoading(false) }
  }

  const renderPanel = () => {
    if (atsLoading) return (
      <div className='flex flex-col items-center justify-center h-full gap-4'>
        <div className='w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin' />
        <p className='text-sm text-gray-400'>Analyzing resume...</p>
      </div>
    )
    if (atsResult) return <ATSResult result={atsResult} onClose={() => setAtsResult(null)} />

    switch (activeSectionId) {
      case 'personal': return <PersonalInfoForm data={resumeData.personal_info} onChange={d => setresumeData(p => ({ ...p, personal_info: d }))} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground} />
      case 'summary': return <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={d => setresumeData(p => ({ ...p, professional_summary: d }))} setresumeData={setresumeData} />
      case 'experience': return <ExperienceForm data={resumeData.experience} onChange={d => setresumeData(p => ({ ...p, experience: d }))} />
      case 'education': return <EducationForm data={resumeData.education} onChange={d => setresumeData(p => ({ ...p, education: d }))} />
      case 'projects': return <ProjectForm data={resumeData.project || []} onChange={d => setresumeData(p => ({ ...p, project: d }))} />
      case 'skills': return <SkillsForm data={resumeData.skills} onChange={d => setresumeData(p => ({ ...p, skills: d }))} />

      case 'template': return (
        <div className='space-y-3'>
          <p className='text-xs text-gray-400 mb-4'>Choose a template for your resume</p>
          {TEMPLATES.map(t => (
            <div
              key={t.id}
              onClick={() => setresumeData(p => ({ ...p, template: t.id }))}
              className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${resumeData.template === t.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <span className='text-sm font-medium text-gray-800'>{t.name}</span>
              {resumeData.template === t.id && (
                <div className='w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center'>
                  <Check className='size-3 text-white' />
                </div>
              )}
            </div>
          ))}
        </div>
      )

      case 'color': return (
        <div>
          <p className='text-xs text-gray-400 mb-4'>Choose an accent color</p>
          <div className='grid grid-cols-5 gap-3'>
            {COLORS.map(color => (
              <button
                key={color}
                onClick={() => setresumeData(p => ({ ...p, accent_color: color }))}
                className='w-12 h-12 rounded-full border-4 transition-all flex items-center justify-center'
                style={{
                  backgroundColor: color,
                  borderColor: resumeData.accent_color === color ? color : 'transparent',
                  outline: resumeData.accent_color === color ? `3px solid ${color}` : '3px solid transparent',
                  outlineOffset: '2px',
                }}
              >
                {resumeData.accent_color === color && <Check className='size-4 text-white' />}
              </button>
            ))}
          </div>
        </div>
      )

      default: return null
    }
  }

  return (
    <div className='flex h-screen bg-[#f4f5f7] overflow-hidden'>

      {/* Icon sidebar */}
      <div className='w-14 bg-[#1a1a2e] flex flex-col items-center py-4 gap-1 shrink-0'>
        <Link to='/app' className='p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all mb-4'>
          <ArrowLeft className='size-5' />
        </Link>
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => { setActiveSectionId(section.id); setAtsResult(null) }}
            title={section.name}
            className={`p-2.5 rounded-lg transition-all ${activeSectionId === section.id && !atsResult ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
          >
            <section.icon className='size-5' />
          </button>
        ))}
      </div>

      {/* Form panel */}
      <div className='w-[340px] bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-hidden'>
        <div className='px-5 py-4 border-b border-gray-100'>
          <h2 className='text-sm font-semibold text-gray-800'>{atsResult ? 'Resume Review' : activeSection?.name}</h2>
          <p className='text-xs text-gray-400 mt-0.5'>{resumeData.title}</p>
        </div>

        <div className='flex-1 overflow-y-auto p-5'>
          {renderPanel()}
        </div>

        <div className='px-5 py-4 border-t border-gray-100'>
          <button onClick={saveResume} disabled={saving} className='w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all disabled:opacity-60'>
            <Save className='size-4' />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Preview panel */}
      <div className='flex-1 flex flex-col overflow-hidden'>
        <div className='h-14 bg-white border-b border-gray-200 flex items-center justify-between px-5 shrink-0'>
          <span className='text-sm font-medium text-gray-700'>{resumeData.title}</span>
          <div className='flex items-center gap-2'>
            <button onClick={checkATS} className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors'>
              <Sparkles className='size-3.5' /> ATS Score
            </button>
            <button onClick={changeVisibility} className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors'>
              {resumeData.public ? <Eye className='size-3.5' /> : <EyeOff className='size-3.5' />}
              {resumeData.public ? 'Public' : 'Private'}
            </button>
            {resumeData.public && (
              <button onClick={handleShare} className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors'>
                <Share2 className='size-3.5' /> Share
              </button>
            )}
            <button onClick={() => window.print()} className='flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors'>
              <Download className='size-3.5' /> Download
            </button>
          </div>
        </div>

        <div className='flex-1 overflow-auto p-6 flex justify-center'>
          <div className='w-full max-w-3xl'>
            <ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder
