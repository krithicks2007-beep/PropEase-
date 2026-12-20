import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { ACCOUNTS } from '../data/mock.js'

const STORAGE_KEY = 'propease.auth.v1'
const AuthContext = createContext(null)

function readStoredUser() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !ACCOUNTS[parsed.email]) return null
    const account = ACCOUNTS[parsed.email]
    return {
      email: account.email,
      role: account.role,
      name: account.name,
      initials: account.initials,
      portal: account.portal,
    }
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = useCallback((email, password) => {
    const key = String(email || '').trim().toLowerCase()
    const account = ACCOUNTS[key]

    if (!account) {
      throw new Error('No PropEase account matches that email. Try one of the demo accounts.')
    }
    if (account.password !== password) {
      throw new Error('That password is incorrect. Use the demo password shown below.')
    }

    const nextUser = {
      email: account.email,
      role: account.role,
      name: account.name,
      initials: account.initials,
      portal: account.portal,
    }
    setUser(nextUser)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    } catch {
      /* storage can be unavailable in private mode — the session still works */
    }
    return nextUser
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* no-op */
    }
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
