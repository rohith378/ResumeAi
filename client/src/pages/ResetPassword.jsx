import React, { useState } from 'react'
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import api from '../configs/api'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { AuthScreen } from '../components/Studio'
const inputClass = 'w-full px-4 py-3 bg-white rounded-lg text-sm text-gray-800 placeholder-gray-400'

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
    <AuthScreen>
          <Link to='/app?state=login' className='flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 mb-8 transition-colors'>
            <ArrowLeft className='size-4' /> Back to Sign in
          </Link>
          <h1 className='text-3xl font-bold text-gray-900 mb-1'>Set New Password</h1>
          <p className='text-sm text-gray-600 mb-8'>Must be at least 8 characters.</p>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label className='text-xs font-semibold text-gray-500  mb-2 block'>New Password</label>
              <div className='relative'>
                <input type={showPass ? 'text' : 'password'} placeholder='••••••••' value={password} onChange={e => setPassword(e.target.value)} className={inputClass + ' pr-12'} required minLength={8} />
                <button type='button' onClick={() => setShowPass(!showPass)} className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-600'>
                  {showPass ? <EyeOff className='size-4' /> : <Eye className='size-4' />}
                </button>
              </div>
            </div>
            <div>
              <label className='text-xs font-semibold text-gray-500  mb-2 block'>Confirm Password</label>
              <input type={showPass ? 'text' : 'password'} placeholder='••••••••' value={confirm} onChange={e => setConfirm(e.target.value)} className={inputClass} required minLength={8} />
            </div>
            <button type='submit' disabled={loading} className='w-full py-3.5 bg-[#3656e7] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-100 disabled:opacity-60'>
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
    </AuthScreen>
  )
}

export default ResetPassword
