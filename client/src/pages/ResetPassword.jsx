import React, { useState } from 'react'
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'

const inputClass = 'w-full px-4 py-3.5 bg-emerald-50/60 rounded-xl text-sm text-gray-800 placeholder-gray-400 outline-none border border-emerald-100 focus:border-emerald-400 focus:bg-white transition-all'

const features = ['AI-powered writing assistant', 'ATS score checker', 'PDF upload and auto-parse', 'Multiple professional templates', 'One-click PDF download']

const RightPanel = () => (
  <div className='hidden lg:flex flex-1 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 relative overflow-hidden flex-col justify-between p-12'>
    <div className='absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='relative z-10'><p className='text-white/80 text-sm font-medium'>ResumeAI</p></div>
    <div className='relative z-10'>
      <h2 className='text-4xl font-extrabold text-white leading-tight mb-4'>Secure your<br />account.</h2>
      <p className='text-emerald-100 text-sm leading-relaxed max-w-sm'>Choose a strong password to keep your resume data safe and secure.</p>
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

const ResetPassword = () => {
  const { token } = useParams()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirm) { toast.error('Passwords do not match'); return }
    setLoading(true)
    try {
      const { data } = await api.post(`/api/users/reset-password/${token}`, { password })
      toast.success(data.message)
      navigate('/app?state=login')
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
          <Link to='/app?state=login' className='flex items-center gap-1.5 text-sm text-gray-400 hover:text-emerald-600 mb-8 transition-colors'>
            <ArrowLeft className='size-4' /> Back to Sign in
          </Link>
          <h1 className='text-3xl font-bold text-gray-900 mb-1'>Set New Password</h1>
          <p className='text-sm text-gray-400 mb-8'>Must be at least 8 characters.</p>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>New Password</label>
              <div className='relative'>
                <input type={showPass ? 'text' : 'password'} placeholder='••••••••' value={password} onChange={e => setPassword(e.target.value)} className={inputClass + ' pr-12'} required minLength={8} />
                <button type='button' onClick={() => setShowPass(!showPass)} className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'>
                  {showPass ? <EyeOff className='size-4' /> : <Eye className='size-4' />}
                </button>
              </div>
            </div>
            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>Confirm Password</label>
              <input type={showPass ? 'text' : 'password'} placeholder='••••••••' value={confirm} onChange={e => setConfirm(e.target.value)} className={inputClass} required minLength={8} />
            </div>
            <button type='submit' disabled={loading} className='w-full py-3.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-emerald-100 disabled:opacity-60'>
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        </div>
      </div>
      <RightPanel />
    </div>
  )
}

export default ResetPassword
