import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const CallToAction = () => {
  return (
    <div id='contact' className='bg-[#f0faf4] py-20'>
      <div className='max-w-5xl mx-auto px-6'>
        <div className='bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl px-8 py-16 text-center text-white relative overflow-hidden'>
          <div className='absolute w-64 h-64 bg-white/10 rounded-full blur-3xl -top-10 -left-10 pointer-events-none' />
          <div className='absolute w-48 h-48 bg-white/10 rounded-full blur-3xl -bottom-10 -right-10 pointer-events-none' />
          <h2 className='text-3xl md:text-4xl font-bold mb-4 relative z-10'>Ready to land your dream job?</h2>
          <p className='text-emerald-100 max-w-md mx-auto mb-8 relative z-10'>
            Build a professional resume in minutes with AI assistance — completely free to start.
          </p>
          <Link
            to='/app'
            className='inline-flex items-center gap-2 px-8 py-3.5 bg-white text-emerald-600 font-bold rounded-full hover:bg-emerald-50 transition-colors shadow-lg relative z-10'
          >
            Get Started Free <ArrowRight className='size-4' />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CallToAction
