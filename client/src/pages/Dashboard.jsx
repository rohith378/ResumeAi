import React, { useState, useEffect } from 'react'
import { PlusIcon, UploadCloudIcon, FilePenLineIcon, TrashIcon, PencilIcon, XIcon, UploadCloud, LoaderCircleIcon, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'
import api from '../configs/api.js'

// Modal MUST be defined outside Dashboard to prevent remount on every render
const Modal = ({ show, onClose, title: modalTitle, children }) => {
  if (!show) return null
  return (
    <div onClick={onClose} className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
      <div onClick={e => e.stopPropagation()} className='relative bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl'>
        <h2 className='text-lg font-semibold text-gray-800 mb-5'>{modalTitle}</h2>
        {children}
        <button onClick={onClose} className='absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100 text-gray-400'>
          <XIcon className='size-4' />
        </button>
      </div>
    </div>
  )
}

const Dashboard = () => {
  const { user, token } = useSelector(state => state.auth)
  const colors = ['#6366f1', '#f59e0b', '#ef4444', '#0ea5e9', '#10b981', '#8b5cf6']
  const [allResumes, setAllResumes] = useState([])
  const [showCreateResume, setShowCreateResume] = useState(false)
  const [showUploadResume, setShowUploadResume] = useState(false)
  const [title, settitle] = useState('')
  const [resume, setresume] = useState(null)
  const [editResumeId, seteditResumeId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()
    api.get('/api/users/resumes', {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then(({ data }) => setAllResumes(data.resumes))
      .catch(error => {
        if (!controller.signal.aborted) toast.error(error.response?.data?.message || error.message)
      })
    return () => controller.abort()
  }, [token])

  const createResume = async (event) => {
    event.preventDefault()
    try {
      const { data } = await api.post('/api/resumes/create', { title }, { headers: { Authorization: `Bearer ${token}` } })
      setAllResumes([...allResumes, data.resume])
      settitle(''); setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) { toast.error(error?.response?.data?.message || error.message) }
  }

  const uploadResume = async (event) => {
    event.preventDefault()
    if (!title) { toast.error('Please enter a title'); return }
    if (!resume) { toast.error('Please select a file'); return }
    setIsLoading(true)
    try {
      const { default: pdfToText } = await import("../utils/pdfText.js")
      const resumeText = await pdfToText(resume)
      const { data } = await api.post('/api/ai/upload-resume', { title, resumeText }, { headers: { Authorization: `Bearer ${token}` } })
      settitle(''); setresume(null); setShowUploadResume(false)
      navigate(`/app/builder/${data.resumeId}`)
    } catch (error) { toast.error(error?.response?.data?.message || error.message) }
    finally { setIsLoading(false) }
  }

  const editTitle = async (event) => {
    event.preventDefault()
    try {
      await api.put('/api/resumes/update/', { resumeId: editResumeId, resumeData: { title } }, { headers: { Authorization: `Bearer ${token}` } })
      setAllResumes(allResumes.map(r => r._id === editResumeId ? { ...r, title } : r))
      settitle(''); seteditResumeId('')
      toast.success('Title updated')
    } catch (error) { toast.error(error?.response?.data?.message || error.message) }
  }

  const deleteResume = async (resumeId) => {
    if (!window.confirm('Delete this resume?')) return
    try {
      await api.delete(`/api/resumes/delete/${resumeId}`, { headers: { Authorization: `Bearer ${token}` } })
      setAllResumes(allResumes.filter(r => r._id !== resumeId))
      toast.success('Deleted')
    } catch (error) { toast.error(error?.response?.data?.message || error.message) }
  }


  return (
    <div className='min-h-screen bg-[#f4f5f7]'>
      <div className='max-w-6xl mx-auto px-6 py-8'>

        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-gray-900'>My Resumes</h1>
          <p className='text-sm text-gray-500 mt-1'>Welcome back, {user?.name}</p>
        </div>

        <div className='flex gap-4 mb-8'>
          <button onClick={() => setShowCreateResume(true)} className='flex items-center gap-3 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition-all shadow-sm hover:shadow-md'>
            <PlusIcon className='size-4' /> New Resume
          </button>
          <button onClick={() => setShowUploadResume(true)} className='flex items-center gap-3 px-5 py-3 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-xl font-medium text-sm transition-all shadow-sm'>
            <UploadCloudIcon className='size-4' /> Upload Existing
          </button>
        </div>

        {allResumes.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-20 text-center'>
            <div className='w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4'>
              <FileText className='size-8 text-gray-400' />
            </div>
            <h3 className='text-gray-700 font-medium'>No resumes yet</h3>
            <p className='text-sm text-gray-400 mt-1'>Create your first resume to get started</p>
          </div>
        ) : (
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
            {allResumes.map((resume, index) => {
              const color = colors[index % colors.length]
              return (
                <div key={resume._id} onClick={() => navigate(`/app/builder/${resume._id}`)} className='relative group bg-white rounded-2xl border border-gray-100 p-4 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200'>
                  <div className='w-10 h-10 rounded-xl flex items-center justify-center mb-3' style={{ backgroundColor: color + '15' }}>
                    <FilePenLineIcon className='size-5' style={{ color }} />
                  </div>
                  <p className='text-sm font-medium text-gray-800 truncate'>{resume.title}</p>
                  <p className='text-xs text-gray-400 mt-1'>{new Date(resume.updatedAt).toLocaleDateString()}</p>
                  <div onClick={e => e.stopPropagation()} className='absolute top-2 right-2 hidden group-hover:flex items-center gap-0.5 bg-white rounded-lg shadow-md border border-gray-100 p-0.5'>
                    <button onClick={() => { seteditResumeId(resume._id); settitle(resume.title) }} className='p-1.5 hover:bg-gray-100 rounded text-gray-500 transition-colors'>
                      <PencilIcon className='size-3.5' />
                    </button>
                    <button onClick={() => deleteResume(resume._id)} className='p-1.5 hover:bg-red-50 rounded text-red-400 transition-colors'>
                      <TrashIcon className='size-3.5' />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Create Resume Modal */}
      <Modal show={showCreateResume} onClose={() => { setShowCreateResume(false); settitle('') }} title='Create Resume'>
        <form onSubmit={createResume}>
          <input
            type='text'
            placeholder='Resume title (e.g. Software Engineer)'
            value={title}
            onChange={e => settitle(e.target.value)}
            className='w-full px-4 py-2.5 mb-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            required
            autoFocus
          />
          <button className='w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors'>
            Create Resume
          </button>
        </form>
      </Modal>

      {/* Upload Resume Modal */}
      <Modal show={showUploadResume} onClose={() => { setShowUploadResume(false); settitle(''); setresume(null) }} title='Upload Resume'>
        <form onSubmit={uploadResume}>
          <input
            type='text'
            placeholder='Resume title'
            value={title}
            onChange={e => settitle(e.target.value)}
            className='w-full px-4 py-2.5 mb-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            required
            autoFocus
          />
          <label htmlFor='resume-input' className='block mb-4 cursor-pointer'>
            <div className='flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl p-8 hover:border-blue-400 hover:bg-blue-50 transition-colors'>
              {resume ? <p className='text-sm text-blue-600 font-medium'>{resume.name}</p> : (<><UploadCloud className='size-10 text-gray-300' /><p className='text-sm text-gray-400'>Click to upload PDF</p></>)}
            </div>
          </label>
          <input type='file' id='resume-input' accept='.pdf' hidden onChange={e => setresume(e.target.files[0])} />
          <button disabled={isLoading} className='w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-60'>
            {isLoading && <LoaderCircleIcon className='animate-spin size-4' />}
            {isLoading ? 'Processing...' : 'Upload & Parse'}
          </button>
        </form>
      </Modal>

      {/* Edit Title Modal */}
      <Modal show={!!editResumeId} onClose={() => { seteditResumeId(''); settitle('') }} title='Rename Resume'>
        <form onSubmit={editTitle}>
          <input
            type='text'
            placeholder='New title'
            value={title}
            onChange={e => settitle(e.target.value)}
            className='w-full px-4 py-2.5 mb-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            required
            autoFocus
          />
          <button className='w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors'>
            Update Title
          </button>
        </form>
      </Modal>
    </div>
  )
}

export default Dashboard
