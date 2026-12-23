import React from 'react'
import api from '../configs/api'
import { useDispatch } from 'react-redux'
import { storeToken } from '../app/session'
import { login } from '../app/features/authSlice'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

import { AuthScreen } from '../components/Studio'
const inputClass = 'w-full px-4 py-3 bg-white rounded-lg text-sm text-gray-800 placeholder-gray-400'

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
      navigate('/app' + (query.get('template') ? '?template=' + encodeURIComponent(query.get('template')) : ''))
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally { setLoading(false) }
  }

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  return (
    <AuthScreen>
          <h1 className='text-3xl font-bold text-gray-900 mb-1'>{state === 'login' ? 'Welcome back' : 'Create account'}</h1>
          <p className='text-sm text-gray-600 mb-8'>{state === 'login' ? 'Sign in to continue editing your resumes.' : 'Start building your professional resume today.'}</p>
          <form onSubmit={handleSubmit} className='space-y-4'>
            {state !== 'login' && (
              <div>
                <label className='text-xs font-semibold text-gray-500  mb-2 block' htmlFor='auth-name'>Full Name</label>
                <input type='text' id='auth-name' name='name' placeholder='John Doe' value={formData.name} onChange={handleChange} className={inputClass} required />
              </div>
            )}
            <div>
              <label className='text-xs font-semibold text-gray-500  mb-2 block' htmlFor='auth-email'>Email Address</label>
              <input type='email' id='auth-email' name='email' placeholder='johndoe@gmail.com' value={formData.email} onChange={handleChange} className={inputClass} required />
            </div>
            <div>
              <label className='text-xs font-semibold text-gray-500  mb-2 block' htmlFor='auth-password'>Password</label>
              <input type='password' id='auth-password' name='password' placeholder='••••••••' value={formData.password} onChange={handleChange} className={inputClass} required />
            </div>
            {state === 'login' && (
              <div className='flex items-center justify-between pt-1'>
                <label className='flex items-center gap-2 text-sm text-gray-600 cursor-pointer'>
                  <input type='checkbox' checked={remember} onChange={e => setRemember(e.target.checked)} className='rounded border-gray-300 accent-blue-500' /> Remember me
                </label>
                <Link to='/forgot-password' className='text-sm text-blue-600 hover:underline font-medium'>Forgot Password</Link>
              </div>
            )}
            <button type='submit' disabled={loading} className='w-full py-3.5 bg-[#3656e7] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-100 disabled:opacity-60 mt-2'>
              {loading ? 'Please wait...' : state === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
          <p className='text-sm text-gray-600 mt-6'>
            {state === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setState(prev => prev === 'login' ? 'register' : 'login')} className='text-blue-600 hover:underline font-semibold'>
              {state === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
    </AuthScreen>
  )
}

export default Login
