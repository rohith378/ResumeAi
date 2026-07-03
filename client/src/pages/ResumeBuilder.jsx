import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ATSResult from '../components/atsResult'
import {
  ArrowLeft, Briefcase, FileText, FolderIcon,
  GraduationCap, Share2, Sparkles, User, Download,
  Eye, EyeOff, Save, ChevronLeft, ChevronRight
} from 'lucide-react'
import PersonalInfoForm from '../components/PersonalInfoForm'
import ResumePreview from '../components/ResumePreview'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import { toast } from 'react-hot-toast'

const SECTIONS = [
  { id: 'personal', name: 'Personal Info', icon: User },
  { id: 'summary', name: 'Summary', icon: FileText },
  { id: 'experience', name: 'Experience', icon: Briefcase },
  { id: 'education', name: 'Education', icon: GraduationCap },
  { id: 'projects', name: 'Projects', icon: FolderIcon },
  { id: 'skills', name: 'Skills', icon: Sparkles },
]

const ResumeBuilder = () => {
  const { resumeId } = useParams()
  const { token } = useSelector(state => state.auth)
  const [showPreview, setShowPreview] = useState(false)

  const [resumeData, setresumeData] = useState({
    _id: '', title: '', personal_info: {},
    professional_summary: '', experience: [],
    education: [], project: [], skills: [],
    template: 'classic', accent_color: '#10b981', public: false,
  })

  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)
  const [atsResult, setAtsResult] = useState(null)
  const [atsLoading, setAtsLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const activeSection = SECTIONS[activeSectionIndex]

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
      const imageFile = resumeData.personal_info.image instanceof File ? resumeData.personal_info.image : null
      delete updated.personal_info.image
      const formData = new FormData()
      formData.append('resumeId', resumeId)
      formData.append('resumeData', JSON.stringify(updated))
      if (imageFile) formData.append('image', imageFile)
      removeBackground && formData.append('removeBackground', 'yes')
      const { data } = await api.put('/api/resumes/update', formData, { headers: { Authorization: `Bearer ${token}` } })
      setresumeData(data.resume)
      toast.success('Saved!')
    } catch (e) { toast.error(e?.response?.data?.message || e.message) }
    finally { setSaving(false) }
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

  return (
    <div className='min-h-screen bg-[#f0faf4]'>

      {/* Top navbar */}
      <div className='bg-white border-b border-emerald-100 px-4 py-3 flex items-center justify-between gap-2'>
        <Link to='/app' className='flex items-center gap-1 text-sm text-gray-500 hover:text-emerald-600 transition-colors shrink-0'>
          <ArrowLeft className='size-4' />
          <span className='hidden sm:inline'>Back</span>
        </Link>
        <span className='text-sm font-semibold text-gray-700 truncate max-w-[120px] sm:max-w-xs'>{resumeData.title}</span>
        <div className='flex items-center gap-1.5'>
          <button onClick={checkATS} className='flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors'>
            <Sparkles className='size-3.5' />
            <span className='hidden sm:inline'>ATS Score</span>
          </button>
          <button onClick={changeVisibility} className='flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors'>
            {resumeData.public ? <Eye className='size-3.5' /> : <EyeOff className='size-3.5' />}
            <span className='hidden sm:inline'>{resumeData.public ? 'Public' : 'Private'}</span>
          </button>
          {resumeData.public && (
            <button onClick={handleShare} className='flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors'>
              <Share2 className='size-3.5' />
              <span className='hidden sm:inline'>Share</span>
            </button>
          )}
          <button onClick={() => window.print()} className='flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors'>
            <Download className='size-3.5' />
            <span className='hidden sm:inline'>Download</span>
          </button>
          {/* Mobile preview toggle */}
          <button onClick={() => setShowPreview(!showPreview)} className='lg:hidden flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-emerald-600 text-white rounded-lg'>
            {showPreview ? 'Edit' : 'Preview'}
          </button>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-3 sm:px-4 py-4'>
        <div className='grid lg:grid-cols-12 gap-4 lg:gap-6'>

          {/* Left panel - Form — hidden on mobile when preview is shown */}
          <div className={`lg:col-span-5 ${showPreview ? 'hidden lg:block' : 'block'}`}>
            <div className='bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden'>

              {/* Progress bar */}
              <div className='h-1 bg-gray-100'>
                <div className='h-full bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-500'
                  style={{ width: `${(activeSectionIndex / (SECTIONS.length - 1)) * 100}%` }} />
              </div>

              {/* Header: Template/Color + Prev/Next */}
              <div className='flex items-center justify-between px-4 py-3 border-b border-gray-100'>
                <div className='flex items-center gap-2'>
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) => setresumeData(prev => ({ ...prev, template }))}
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(color) => setresumeData(prev => ({ ...prev, accent_color: color }))}
                  />
                </div>
                <div className='flex items-center'>
                  <button
                    onClick={() => setActiveSectionIndex(prev => Math.max(prev - 1, 0))}
                    disabled={activeSectionIndex === 0}
                    className='flex items-center gap-0.5 px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-lg transition-all disabled:opacity-30'
                  >
                    <ChevronLeft className='size-4' /> <span className='hidden sm:inline'>Previous</span>
                  </button>
                  <button
                    onClick={() => setActiveSectionIndex(prev => Math.min(prev + 1, SECTIONS.length - 1))}
                    disabled={activeSectionIndex === SECTIONS.length - 1}
                    className='flex items-center gap-0.5 px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded-lg transition-all disabled:opacity-30'
                  >
                    <span className='hidden sm:inline'>Next</span> <ChevronRight className='size-4' />
                  </button>
                </div>
              </div>

              {/* Section tabs - scrollable */}
              <div className='flex overflow-x-auto px-3 pt-3 pb-0 gap-1 border-b border-gray-100 scrollbar-hide'>
                {SECTIONS.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => { setActiveSectionIndex(index); setAtsResult(null) }}
                    className={`flex items-center gap-1 px-2.5 py-2 text-xs font-medium rounded-t-lg whitespace-nowrap transition-all border-b-2 ${
                      activeSectionIndex === index
                        ? 'text-emerald-600 border-emerald-500 bg-emerald-50'
                        : 'text-gray-400 border-transparent hover:text-gray-600'
                    }`}
                  >
                    <section.icon className='size-3.5 shrink-0' />
                    <span>{section.name}</span>
                  </button>
                ))}
              </div>

              {/* Form content */}
              <div className='p-4'>
                {atsLoading ? (
                  <div className='flex flex-col items-center justify-center py-16 gap-4'>
                    <div className='w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin' />
                    <p className='text-sm text-gray-400'>Analyzing resume...</p>
                  </div>
                ) : atsResult ? (
                  <ATSResult result={atsResult} onClose={() => setAtsResult(null)} />
                ) : (
                  <>
                    {activeSection.id === 'personal' && <PersonalInfoForm data={resumeData.personal_info} onChange={d => setresumeData(p => ({ ...p, personal_info: d }))} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground} />}
                    {activeSection.id === 'summary' && <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={d => setresumeData(p => ({ ...p, professional_summary: d }))} setresumeData={setresumeData} />}
                    {activeSection.id === 'experience' && <ExperienceForm data={resumeData.experience} onChange={d => setresumeData(p => ({ ...p, experience: d }))} />}
                    {activeSection.id === 'education' && <EducationForm data={resumeData.education} onChange={d => setresumeData(p => ({ ...p, education: d }))} />}
                    {activeSection.id === 'projects' && <ProjectForm data={resumeData.project || []} onChange={d => setresumeData(p => ({ ...p, project: d }))} />}
                    {activeSection.id === 'skills' && <SkillsForm data={resumeData.skills} onChange={d => setresumeData(p => ({ ...p, skills: d }))} />}
                  </>
                )}
              </div>

              {/* Save button */}
              <div className='px-4 pb-4'>
                <button
                  onClick={saveResume}
                  disabled={saving}
                  className='w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-emerald-100 disabled:opacity-60'
                >
                  <Save className='size-4' />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>

          {/* Right panel - Preview — hidden on mobile when editing */}
          <div className={`lg:col-span-7 ${showPreview ? 'block' : 'hidden lg:block'}`}>
            <ResumePreview
              data={resumeData}
              template={resumeData.template}
              accentColor={resumeData.accent_color}
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder
