'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { BookOpen, LogOut, Users, BarChart3, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthContext } from '@/contexts/AuthContext'
import api from '@/services/api'

export default function AdminDashboard() {
  const { user, loading: authLoading, logout } = useAuthContext()
  const router = useRouter()
  const [stats, setStats] = useState({ courses: 0, users: 0 })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [coursesRes, usersRes] = await Promise.all([
          api.get('/api/courses'),
          api.get('/api/courses'), // We don't have users API - use placeholder
        ])
        if (coursesRes.data.success && coursesRes.data.data) {
          setStats(prev => ({ ...prev, courses: coursesRes.data.data.length }))
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err)
      }
    }
    if (user) fetchStats()
  }, [user])

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  const handleLogout = () => {
    logout()
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold text-gray-900">LMS Platform</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">{user.name} (Admin)</span>
            <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 mb-8">Platform overview and management</p>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <BookOpen className="h-8 w-8 text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stats.courses}</p>
                  <p className="text-gray-600">Total Courses</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-teal-100 rounded-lg">
                  <Users className="h-8 w-8 text-teal-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">—</p>
                  <p className="text-gray-600">Total Users</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BarChart3 className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">—</p>
                  <p className="text-gray-600">Analytics</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/courses">
                <div className="p-4 rounded-lg border hover:bg-gray-50 cursor-pointer transition-colors">
                  <BookOpen className="h-8 w-8 text-indigo-600 mb-2" />
                  <h3 className="font-medium text-gray-900">Browse Courses</h3>
                  <p className="text-sm text-gray-500">View all platform courses</p>
                </div>
              </Link>
              <div className="p-4 rounded-lg border bg-gray-50">
                <Award className="h-8 w-8 text-gray-400 mb-2" />
                <h3 className="font-medium text-gray-900">User Management</h3>
                <p className="text-sm text-gray-500">Coming soon</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
