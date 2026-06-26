import React, { useState } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const inputClass = 'w-full px-4 py-3.5 bg-emerald-50/60 rounded-xl text-sm text-gray-800 placeholder-gray-400 outline-none border border-emerald-100 focus:border-emerald-400 focus:bg-white transition-all'

const features = ['AI-powered writing assistant', 'ATS score checker', 'PDF upload and auto-parse', 'Multiple professional templates', 'One-click PDF download']

const RightPanel = () => (
  <div className='hidden lg:flex flex-1 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 relative overflow-hidden flex-col justify-between p-12'>
    <div className='absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='relative z-10'><p className='text-white/80 text-sm font-medium'>ResumeAI</p></div>
    <div className='relative z-10'>
      <h2 className='text-4xl font-extrabold text-white leading-tight mb-4'>No worries,<br />we've got you.</h2>
      <p className='text-emerald-100 text-sm leading-relaxed max-w-sm'>Reset your password quickly and get back to building your perfect resume.</p>
    </div>
    <div className='relative z-10 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20'>
      <p className='text-white font-semibold text-base mb-4'>Everything you need to get hired</p>
      <div className='space-y-3'>
        {features.map((feature, i) => (
          <div key={i} className='flex items-center gap-3'>
            <div className='w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0'>
              <svg className='w-3 h-3 text-white' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={3}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M5 13l4 4L19 7' />
              </svg>
            </div>
            <span className='text-emerald-50 text-sm'>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/api/users/forgot-password', { email })
      toast.success(data.message)
      setSent(true)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally { setLoading(false) }
  }

  return (
    <div className='min-h-screen flex bg-gradient-to-r from-white via-white to-emerald-50'>
      <div className='flex-1 flex flex-col justify-center px-8 md:px-16 relative'>
        <div className='absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-r from-transparent to-emerald-100/40 pointer-events-none hidden lg:block' />
        <div className='max-w-md w-full mx-auto relative z-10'>
          <Link to='/'><img src='/logo.svg' alt='logo' className='h-9 w-auto mb-10' /></Link>
          {sent ? (
            <div className='text-center py-8'>
              <div className='w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200'>
                <Mail className='size-7 text-emerald-500' />
              </div>
              <h2 className='text-2xl font-bold text-gray-900 mb-2'>Check your email</h2>
              <p className='text-gray-400 text-sm mb-6'>We sent a reset link to <span className='text-emerald-600 font-medium'>{email}</span></p>
              <Link to='/app?state=login' className='text-sm text-emerald-600 hover:underline font-medium'>Back to Sign in</Link>
            </div>
          ) : (
            <>
              <Link to='/app?state=login' className='flex items-center gap-1.5 text-sm text-gray-400 hover:text-emerald-600 mb-8 transition-colors'>
                <ArrowLeft className='size-4' /> Back to Sign in
              </Link>
              <h1 className='text-3xl font-bold text-gray-900 mb-1'>Forgot Password?</h1>
              <p className='text-sm text-gray-400 mb-8'>No worries, we'll send you reset instructions.</p>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                  <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>Email Address</label>
                  <input type='email' placeholder='johndoe@gmail.com' value={email} onChange={e => setEmail(e.target.value)} className={inputClass} required />
                </div>
                <button type='submit' disabled={loading} className='w-full py-3.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-emerald-100 disabled:opacity-60'>
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      <RightPanel />
    </div>
  )
}

export default ForgotPassword
