import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-white border-t border-emerald-100 py-12 px-6'>
      <div className='max-w-6xl mx-auto flex flex-wrap justify-between gap-10'>
        <div>
          <img src='/logo.svg' alt='logo' className='h-8 w-auto mb-3' />
          <p className='text-sm text-gray-400 max-w-xs'>AI-driven resumes, designed for the future of hiring.</p>
          <div className='flex gap-3 mt-4'>
            {['T', 'L', 'Y'].map((s, i) => (
              <a key={i} href='#' className='w-8 h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold transition-colors'>
                {s}
              </a>
            ))}
          </div>
        </div>
        <div className='flex gap-16 text-sm'>
          <div>
            <p className='font-semibold text-gray-800 mb-3'>Product</p>
            <ul className='space-y-2 text-gray-400'>
              <li><a href='#' className='hover:text-emerald-600 transition-colors'>Home</a></li>
              <li><a href='#features' className='hover:text-emerald-600 transition-colors'>Features</a></li>
              <li><Link to='/app' className='hover:text-emerald-600 transition-colors'>Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <p className='font-semibold text-gray-800 mb-3'>Legal</p>
            <ul className='space-y-2 text-gray-400'>
              <li><a href='#' className='hover:text-emerald-600 transition-colors'>Privacy</a></li>
              <li><a href='#' className='hover:text-emerald-600 transition-colors'>Terms</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className='max-w-6xl mx-auto mt-10 pt-6 border-t border-emerald-50 text-center text-xs text-gray-400'>
        © 2025 ResumeAI. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
