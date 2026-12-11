'use client'

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'
import { createClient } from '@/lib/supabase/client'
import { startAuthSync, type AuthState } from '@/lib/auth-session-sync'
import type { User } from '@supabase/supabase-js'

interface AuthContextType {
  user: User | null
  isAdmin: boolean
  loading: boolean
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = createClient()
  const [{ user, isAdmin, loading }, setAuth] = useState<AuthState>({ user: null, isAdmin: false, loading: true })
  const sync = useRef<ReturnType<typeof startAuthSync> | null>(null)

  useEffect(() => {
    const current = startAuthSync(supabase, setAuth)
    sync.current = current
    return () => {
      current.stop()
      if (sync.current === current) sync.current = null
    }
  }, [supabase])

  const logout = async () => {
    await supabase.auth.signOut()
    sync.current?.clear()
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return context
}
