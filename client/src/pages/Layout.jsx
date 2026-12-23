import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Login from './Login'

export default function Layout() {
  const { user, loading } = useSelector(state => state.auth)
  if (loading) return <p className="p-8" role="status">Opening your workspace…</p>
  return user ? <Outlet /> : <Login />
}
