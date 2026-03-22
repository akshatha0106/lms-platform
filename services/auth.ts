import api from './api'
import type { User } from '@/types'

export interface RegisterData {
  email: string
  password: string
  name: string
  role: 'STUDENT' | 'INSTRUCTOR'
}

export interface LoginData {
  email: string
  password: string
}

function setTokenCookie(token: string) {
  const maxAge = 7 * 24 * 60 * 60 // 7 days
  document.cookie = `token=${token}; path=/; max-age=${maxAge}; SameSite=Lax`
}

function clearTokenCookie() {
  document.cookie = 'token=; path=/; max-age=0'
}

export const authService = {
  async register(data: RegisterData) {
    const response = await api.post('/api/auth/register', data)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
      setTokenCookie(response.data.token)
    }
    return response.data
  },

  async login(data: LoginData) {
    const response = await api.post('/api/auth/login', data)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
      setTokenCookie(response.data.token)
    }
    return response.data
  },

  async logout() {
    localStorage.removeItem('token')
    clearTokenCookie()
  },

  async getCurrentUser() {
    const response = await api.get('/api/auth/me')
    return response.data
  },

  getToken() {
    return localStorage.getItem('token')
  },

  isAuthenticated() {
    return !!this.getToken()
  },
}
