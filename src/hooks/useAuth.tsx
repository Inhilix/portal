import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../types'

interface AuthCtx {
  user: User | null
  token: string | null
  login: (user: User, token: string) => void
  logout: () => void
}

const Context = createContext<AuthCtx | null>(null)

const STORAGE_KEY = 'studyai-auth'

function loadInitial(): { user: User | null; token: string | null } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { user: null, token: null }
    return JSON.parse(raw)
  } catch { return { user: null, token: null } }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(loadInitial)

  function login(user: User, token: string) {
    const next = { user, token }
    setState(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  function logout() {
    setState({ user: null, token: null })
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <Context.Provider value={{ ...state, login, logout }}>
      {children}
    </Context.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(Context)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
