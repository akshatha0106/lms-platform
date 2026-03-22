'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authService } from '@/services/auth'
import type { User } from '@/types'
import { useRouter } from 'next/navigation'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<any>
  register: (data: { email: string; password: string; name: string; role: 'STUDENT' | 'INSTRUCTOR' }) => Promise<any>
  logout: () => void
  isAuthenticated: boolean
  refetch: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const fetchUser = useCallback(async () => {
    try {
      const token = authService.getToken()
      if (!token) {
        setLoading(false)
        return
      }

      const response = await authService.getCurrentUser()
      if (response.success && response.data) {
        setUser(response.data)
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      authService.logout()
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const getDashboardForRole = (role: string) => {
    switch (role) {
      case 'STUDENT': return '/student/dashboard'
      case 'INSTRUCTOR': return '/instructor/dashboard'
      case 'ADMIN': return '/admin/dashboard'
      default: return '/student/dashboard'
    }
  }

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password })
    if (response.token && response.user) {
      setUser(response.user)
      // Full page redirect ensures token is in localStorage before dashboard loads
      window.location.href = getDashboardForRole(response.user.role)
    }
    return response
  }

  const register = async (data: { 
    email: string
    password: string
    name: string
    role: 'STUDENT' | 'INSTRUCTOR'
  }) => {
    const response = await authService.register(data)
    if (response.token && response.user) {
      setUser(response.user)
      window.location.href = getDashboardForRole(response.user.role)
    }
    return response
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!user,
      refetch: fetchUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}
