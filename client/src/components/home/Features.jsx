import React from 'react'
import { Sparkles, FileText, Target, Upload } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'AI Writing',
    description: "Enhance your professional summary and job descriptions with AI suggestions that are ATS-friendly.",
    color: 'bg-emerald-50 text-emerald-600',
    border: 'hover:border-emerald-300',
    bar: 'from-emerald-400 to-green-500',
  },
  {
    icon: Target,
    title: 'ATS Score',
    description: 'Get instant feedback on how well your resume performs against applicant tracking systems.',
    color: 'bg-green-50 text-green-600',
    border: 'hover:border-green-300',
    bar: 'from-green-400 to-emerald-500',
  },
  {
    icon: Upload,
    title: 'Upload & Parse PDF',
    description: "Upload your existing resume and we'll extract and organize your information automatically.",
    color: 'bg-teal-50 text-teal-600',
    border: 'hover:border-teal-300',
    bar: 'from-teal-400 to-green-500',
  },
  {
    icon: FileText,
    title: 'Multiple Templates',
    description: 'Choose from classic, modern, minimal and more — all professionally designed templates.',
    color: 'bg-lime-50 text-lime-700',
    border: 'hover:border-lime-300',
    bar: 'from-lime-400 to-green-500',
  },
]

const Features = () => {
  return (
    <div id='features' className='bg-white py-24 scroll-mt-10'>
      <div className='max-w-6xl mx-auto px-6'>
        <div className='text-center mb-14'>
          <span className='inline-flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-4 py-1.5 mb-4'>
            <Sparkles className='size-3.5' /> Features
          </span>
          <h2 className='text-3xl md:text-4xl font-bold text-emerald-950'>Everything you need to land the job</h2>
          <p className='mt-4 text-gray-500 max-w-xl mx-auto'>Create a professional resume effortlessly — powered by AI, optimized for ATS.</p>
        </div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {features.map((f, i) => (
            <div key={i} className={`bg-white rounded-2xl border border-gray-100 ${f.border} p-6 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden group`}>
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${f.bar} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className='size-5' />
              </div>
              <h3 className='font-semibold text-gray-800 mb-2'>{f.title}</h3>
              <p className='text-sm text-gray-500 leading-relaxed'>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features
