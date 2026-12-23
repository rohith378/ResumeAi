import React, { useState } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

import { AuthScreen } from '../components/Studio'
const inputClass = 'w-full px-4 py-3 bg-white rounded-lg text-sm text-gray-800 placeholder-gray-400'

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
    <AuthScreen>
          {sent ? (
            <div className='text-center py-8'>
              <div className='w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200'>
                <Mail className='size-7 text-blue-500' />
              </div>
              <h2 className='text-2xl font-bold text-gray-900 mb-2'>Check your email</h2>
              <p className='text-gray-600 text-sm mb-6'>We sent a reset link to <span className='text-blue-600 font-medium'>{email}</span></p>
              <Link to='/app?state=login' className='text-sm text-blue-600 hover:underline font-medium'>Back to Sign in</Link>
            </div>
          ) : (
            <>
              <Link to='/app?state=login' className='flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 mb-8 transition-colors'>
                <ArrowLeft className='size-4' /> Back to Sign in
              </Link>
              <h1 className='text-3xl font-bold text-gray-900 mb-1'>Forgot Password?</h1>
              <p className='text-sm text-gray-600 mb-8'>No worries, we'll send you reset instructions.</p>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                  <label className='text-xs font-semibold text-gray-500  mb-2 block'>Email Address</label>
                  <input type='email' placeholder='johndoe@gmail.com' value={email} onChange={e => setEmail(e.target.value)} className={inputClass} required />
                </div>
                <button type='submit' disabled={loading} className='w-full py-3.5 bg-[#3656e7] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-100 disabled:opacity-60'>
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
            </>
          )}
    </AuthScreen>
  )
}

export default ForgotPassword
