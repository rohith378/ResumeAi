export function readToken() {
  return sessionStorage.getItem('token') || localStorage.getItem('token') || localStorage.getItem('tt_token')
}

export function clearSession() {
  sessionStorage.removeItem('token')
  localStorage.removeItem('token')
  localStorage.removeItem('tt_token')
  localStorage.removeItem('tt_user')
}

export function storeToken(token, remember) {
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem('token', token)
}
