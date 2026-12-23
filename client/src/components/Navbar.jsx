import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { clearSession } from '../app/session'
import { logout } from '../app/features/authSlice'
import { Brand } from './Studio'

export default function Navbar({ children }) {
  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  function logoutUser() {
    clearSession()
    dispatch(logout())
    navigate('/')
  }
  return <header className="studio-bar dashboard-bar">
    <Brand />
    <div className="actions dashboard-actions">{children}</div>
    <div className="actions"><span className="user-initials" title={user?.name}>{initials}</span>
      <button onClick={logoutUser} className="ui-btn quiet" aria-label="Logout"><LogOut size={16}/>Logout</button>
    </div>
  </header>
}
