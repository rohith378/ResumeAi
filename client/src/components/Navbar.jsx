import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { clearSession } from '../app/session'
import { logout } from '../app/features/authSlice'
import { LogOut } from 'lucide-react'

const Navbar = () => {
  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const logoutUser = () => {
    clearSession()
    dispatch(logout())
    navigate('/')
  }

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

  return (
    <div className='print:hidden bg-white border-b border-gray-200'>
      <nav className='flex items-center justify-between max-w-6xl mx-auto px-6 py-3'>
        <Link to='/'>
          <img src='/logo.svg' alt='logo' className='h-9 w-auto' />
        </Link>
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold'>
              {initials}
            </div>
            <span className='text-sm text-gray-700 max-sm:hidden'>{user?.name}</span>
          </div>
          <button
            onClick={logoutUser}
            className='flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all'
          >
            <LogOut className='size-3.5' /> Logout
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
