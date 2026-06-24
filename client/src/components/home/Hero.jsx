import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight, Video, Menu, X } from 'lucide-react'

const Hero = () => {
  const { user } = useSelector(state => state.auth)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='bg-[#f0faf4]'>
      {/* Navbar */}
      <nav className='flex items-center justify-between max-w-6xl mx-auto px-6 py-4 '>
        <Link to='/'>
          <img src='/logo.svg' alt='logo' className='h-9 w-auto' />
        </Link>
        <div className='hidden md:flex items-center gap-8 text-sm text-gray-500'>
          <a href='#' className='hover:text-emerald-600 transition-colors'>Home</a>
          <a href='#features' className='hover:text-emerald-600 transition-colors'>Features</a>
          <a href='#testimonials' className='hover:text-emerald-600 transition-colors'>Testimonials</a>
          <a href='#contact' className='hover:text-emerald-600 transition-colors'>Contact</a>
        </div>
        <div className='hidden md:flex items-center gap-3'>
          {user ? (
            <Link to='/app' className='px-6 py-2.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-semibold rounded-full transition-all shadow-md shadow-emerald-200'>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to='/app?state=register' className='px-6 py-2.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-semibold rounded-full transition-all shadow-md shadow-emerald-200'>
                Get started
              </Link>
              <Link to='/app?state=login' className='px-6 py-2.5 bg-white border border-emerald-100 hover:bg-emerald-50 text-gray-700 text-sm rounded-full transition-all'>
                Login
              </Link>
            </>
          )}
        </div>
        <button onClick={() => setMenuOpen(true)} className='md:hidden p-2 rounded-lg hover:bg-emerald-50'>
          <Menu className='size-5 text-gray-600' />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-8 text-lg'>
          <button onClick={() => setMenuOpen(false)} className='absolute top-5 right-5 p-2 rounded-lg hover:bg-gray-100'>
            <X className='size-5' />
          </button>
          <a href='#' onClick={() => setMenuOpen(false)} className='text-gray-700 hover:text-emerald-600'>Home</a>
          <a href='#features' onClick={() => setMenuOpen(false)} className='text-gray-700 hover:text-emerald-600'>Features</a>
          <a href='#testimonials' onClick={() => setMenuOpen(false)} className='text-gray-700 hover:text-emerald-600'>Testimonials</a>
          <a href='#contact' onClick={() => setMenuOpen(false)} className='text-gray-700 hover:text-emerald-600'>Contact</a>
          <Link to='/app' className='px-8 py-3 bg-emerald-500 text-white rounded-full font-semibold'>Get started</Link>
        </div>
      )}

      {/* Hero */}
      <div className='relative flex flex-col items-center justify-center text-center px-4 pt-20 pb-12 overflow-hidden'>
        {/* Orbs */}
        <div className='absolute w-80 h-80 bg-emerald-200 rounded-full blur-[100px] opacity-30 -top-20 -left-20 pointer-events-none' />
        <div className='absolute w-60 h-60 bg-green-200 rounded-full blur-[80px] opacity-25 bottom-0 -right-10 pointer-events-none' />

        {/* Badge */}
        <div className='inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium px-4 py-1.5 rounded-full mb-6'>
          <span className='w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse' />
          AI-Powered Resume Builder
        </div>

        <h1 className='text-5xl md:text-6xl lg:text-7xl font-extrabold text-emerald-950 max-w-4xl leading-tight relative z-10'>
          Build Your Dream Job with{' '}
          <span className='bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent'>AI-Powered</span>{' '}
          Resumes.
        </h1>

        <p className='mt-6 text-base text-gray-500 max-w-md leading-relaxed relative z-10'>
          Create professional, ATS-friendly resumes in minutes. Let AI handle the writing while you focus on landing the job.
        </p>

        <div className='flex items-center gap-4 mt-10 relative z-10'>
          <Link
            to='/app'
            className='flex items-center gap-2 px-8 py-3.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full font-bold transition-all shadow-lg shadow-emerald-200 ring-2 ring-emerald-400 ring-offset-2'
          >
            Get started <ArrowRight className='size-4' />
          </Link>
          <button className='flex items-center gap-2 px-7 py-3.5 bg-white border border-emerald-100 hover:bg-emerald-50 text-gray-600 rounded-full font-medium transition-all shadow-sm'>
            <Video className='size-4 stroke-1' /> Try demo
          </button>
        </div>

        {/* Stats */}
       
      </div>
    </div>
  )
}

export default Hero
