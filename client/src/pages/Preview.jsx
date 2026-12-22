import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ResumePreview from '../components/ResumePreview'
import { ArrowLeftIcon, Loader } from 'lucide-react'
import api from '../configs/api'

const Preview = () => {
    const { resumeId } = useParams()

    const [result, setResult] = useState(null)
    const isLoading = result?.id !== resumeId
    const resumeData = isLoading ? null : result.resume

    useEffect(() => {
      const controller = new AbortController()
      api.get('/api/resumes/public/' + resumeId, { signal: controller.signal })
        .then(({ data }) => setResult({ id: resumeId, resume: data.resume }))
        .catch(error => {
          if (controller.signal.aborted) return
          const message = [400, 404].includes(error.response?.status)
            ? 'Resume not found'
            : 'Could not load this resume. Please try again.'
          setResult({ id: resumeId, message })
        })
      return () => controller.abort()
    }, [resumeId])

  return resumeData ? (
    <div className='bg-slate-100'>
         <div className='max-w-3xl mx-auto py-10'>
            <ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} classes="py-4 bg-white"/>
         </div>
    </div>
  ) : (
    <div className=''>
       {isLoading ? <Loader className='animate-spin mx-auto mt-40'/> : (
        <div className='flex flex-col items-center justify-center h-screen '>
            <p className='text-center text-2xl text-slate-400 font-medium flex justify-center items-center'>{result.message}</p>
            <a href="/" className='mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-green-400 flex justify-center items-center transition-colors '>
                <ArrowLeftIcon className='mr-2 size-4'/>
                go to home page
            </a>
        </div>
       )}
    </div>
  )
}

export default Preview