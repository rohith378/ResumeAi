import React from 'react'
import { Lock, Mail, User2Icon } from 'lucide-react'
import api from '../configs/api'
import { useDispatch } from 'react-redux'
import { login } from '../app/features/authSlice'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const query = new URLSearchParams(window.location.search)
  const [state, setState] = React.useState(query.get('state') || 'login')
  const [formData, setFormData] = React.useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = React.useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post(`/api/users/${state}`, formData)
      dispatch(login(data))
      localStorage.setItem('token', data.token)
      toast.success(data.message)
      navigate('/app')
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally { setLoading(false) }
  }

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  return (
    <div className='min-h-screen bg-[#f0faf4] flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='flex justify-center mb-8'>
          <img src='/logo.svg' alt='logo' className='h-10 w-auto' />
        </div>

        <div className='bg-white rounded-2xl shadow-sm border border-emerald-100 p-8'>
          <h1 className='text-xl font-bold text-emerald-950 mb-1'>
            {state === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className='text-sm text-gray-400 mb-6'>
            {state === 'login' ? 'Sign in to continue to your resumes' : 'Start building your professional resume'}
          </p>

          <form onSubmit={handleSubmit} className='space-y-4'>
            {state !== 'login' && (
              <div className='flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-emerald-400 focus-within:border-transparent transition-all'>
                <User2Icon className='size-4 text-gray-400 shrink-0' />
                <input type='text' name='name' placeholder='Full name' value={formData.name} onChange={handleChange} className='flex-1 text-sm outline-none bg-transparent' required />
              </div>
            )}
            <div className='flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-emerald-400 focus-within:border-transparent transition-all'>
              <Mail className='size-4 text-gray-400 shrink-0' />
              <input type='email' name='email' placeholder='Email address' value={formData.email} onChange={handleChange} className='flex-1 text-sm outline-none bg-transparent' required />
            </div>
            <div className='flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-emerald-400 focus-within:border-transparent transition-all'>
              <Lock className='size-4 text-gray-400 shrink-0' />
              <input type='password' name='password' placeholder='Password' value={formData.password} onChange={handleChange} className='flex-1 text-sm outline-none bg-transparent' required />
            </div>

            {state === 'login' && (
              <div className='text-right'>
                <Link to='/forgot-password' className='text-xs text-emerald-600 hover:underline'>Forgot password?</Link>
              </div>
            )}

            <button type='submit' disabled={loading} className='w-full py-3 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-emerald-200 disabled:opacity-60'>
              {loading ? 'Please wait...' : state === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className='text-center text-sm text-gray-400 mt-5'>
            {state === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setState(prev => prev === 'login' ? 'register' : 'login')} className='text-emerald-600 hover:underline font-medium'>
              {state === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
