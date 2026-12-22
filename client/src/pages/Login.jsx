import React from 'react'
import { Lock, Mail, User2Icon } from 'lucide-react'
import api from '../configs/api'
import { useDispatch } from 'react-redux'
import { storeToken } from '../app/session'
import { login } from '../app/features/authSlice'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

const inputClass = 'w-full px-4 py-3.5 bg-emerald-50/60 rounded-xl text-sm text-gray-800 placeholder-gray-400 outline-none border border-emerald-100 focus:border-emerald-400 focus:bg-white transition-all'

const features = ['AI-powered writing assistant', 'ATS score checker', 'PDF upload and auto-parse', 'Multiple professional templates', 'One-click PDF download']

const RightPanel = ({ title, subtitle }) => (
  <div className='hidden lg:flex flex-1 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 relative overflow-hidden flex-col justify-between p-12'>
    <div className='absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none' />
    <div className='relative z-10'>
      <p className='text-white/80 text-sm font-medium'>ResumeAI</p>
    </div>
    <div className='relative z-10'>
      <h2 className='text-4xl font-extrabold text-white leading-tight mb-4'>{title}</h2>
      <p className='text-emerald-100 text-sm leading-relaxed max-w-sm'>{subtitle}</p>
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

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const query = new URLSearchParams(window.location.search)
  const [state, setState] = React.useState(query.get('state') === 'register' ? 'register' : 'login')
  const [formData, setFormData] = React.useState({ name: '', email: '', password: '' })
  const [remember, setRemember] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post(`/api/users/${state}`, formData)
      storeToken(data.token, remember)
      dispatch(login(data))
      toast.success(data.message)
      navigate('/app')
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally { setLoading(false) }
  }

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  return (
    <div className='min-h-screen flex bg-gradient-to-r from-white via-white to-emerald-50'>
      {/* Left - Form */}
      <div className='flex-1 flex flex-col justify-center px-8 md:px-16 relative'>
        {/* Subtle right-side green fade */}
        <div className='absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-r from-transparent to-emerald-100/40 pointer-events-none hidden lg:block' />
        <div className='max-w-md w-full mx-auto relative z-10'>
          <Link to='/'><img src='/logo.svg' alt='logo' className='h-9 w-auto mb-10' /></Link>
          <h1 className='text-3xl font-bold text-gray-900 mb-1'>{state === 'login' ? 'Sign in' : 'Create account'}</h1>
          <p className='text-sm text-gray-400 mb-8'>{state === 'login' ? 'Welcome back! Please enter your details.' : 'Start building your professional resume today.'}</p>
          <form onSubmit={handleSubmit} className='space-y-4'>
            {state !== 'login' && (
              <div>
                <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>Full Name</label>
                <input type='text' name='name' placeholder='John Doe' value={formData.name} onChange={handleChange} className={inputClass} required />
              </div>
            )}
            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>Email Address</label>
              <input type='email' name='email' placeholder='johndoe@gmail.com' value={formData.email} onChange={handleChange} className={inputClass} required />
            </div>
            <div>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block'>Password</label>
              <input type='password' name='password' placeholder='••••••••' value={formData.password} onChange={handleChange} className={inputClass} required />
            </div>
            {state === 'login' && (
              <div className='flex items-center justify-between pt-1'>
                <label className='flex items-center gap-2 text-sm text-gray-400 cursor-pointer'>
                  <input type='checkbox' checked={remember} onChange={e => setRemember(e.target.checked)} className='rounded border-gray-300 accent-emerald-500' /> Remember me
                </label>
                <Link to='/forgot-password' className='text-sm text-emerald-600 hover:underline font-medium'>Forgot Password</Link>
              </div>
            )}
            <button type='submit' disabled={loading} className='w-full py-3.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-emerald-100 disabled:opacity-60 mt-2'>
              {loading ? 'Please wait...' : state === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
          <p className='text-sm text-gray-400 mt-6'>
            {state === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setState(prev => prev === 'login' ? 'register' : 'login')} className='text-emerald-600 hover:underline font-semibold'>
              {state === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
      <RightPanel title={'Build Your Dream\nResume with AI'} subtitle='Our AI-powered resume builder helps you create ATS-friendly, professional resumes in minutes.' />
    </div>
  )
}

export default Login
