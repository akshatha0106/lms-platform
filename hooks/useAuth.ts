'use client'

import { useState, useEffect, useCallback } from 'react'
import { authService } from '@/services/auth'
import type { User } from '@/types'
import { useRouter } from 'next/navigation'

export function useAuth() {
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

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password })
    if (response.token && response.user) {
      setUser(response.user)
      router.push('/student/dashboard')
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
      router.push('/student/dashboard')
    }
    return response
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    router.push('/')
  }

  return {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    refetch: fetchUser,
  }
}
