'use client'

import { useState, useEffect } from 'react'
import api from '@/services/api'
import type { Course } from '@/types'

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCourses = async (params?: {
    category?: string
    level?: string
    search?: string
  }) => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams()
      if (params?.category) queryParams.append('category', params.category)
      if (params?.level) queryParams.append('level', params.level)
      if (params?.search) queryParams.append('search', params.search)

      const response = await api.get(`/api/courses?${queryParams.toString()}`)
      if (response.data.success) {
        setCourses(response.data.data)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch courses')
    } finally {
      setLoading(false)
    }
  }

  const fetchCourseById = async (id: string) => {
    try {
      setLoading(true)
      const response = await api.get(`/api/courses/${id}`)
      if (response.data.success) {
        return response.data.data
      }
      return null
    } catch (err: any) {
      setError(err.message || 'Failed to fetch course')
      return null
    } finally {
      setLoading(false)
    }
  }

  const createCourse = async (data: Partial<Course>) => {
    try {
      const response = await api.post('/api/courses', data)
      if (response.data.success) {
        setCourses(prev => [...prev, response.data.data])
        return response.data.data
      }
      return null
    } catch (err: any) {
      setError(err.message || 'Failed to create course')
      return null
    }
  }

  const updateCourse = async (id: string, data: Partial<Course>) => {
    try {
      const response = await api.put(`/api/courses/${id}`, data)
      if (response.data.success) {
        setCourses(prev => prev.map(course => 
          course.id === id ? response.data.data : course
        ))
        return response.data.data
      }
      return null
    } catch (err: any) {
      setError(err.message || 'Failed to update course')
      return null
    }
  }

  const deleteCourse = async (id: string) => {
    try {
      const response = await api.delete(`/api/courses/${id}`)
      if (response.data.success) {
        setCourses(prev => prev.filter(course => course.id !== id))
        return true
      }
      return false
    } catch (err: any) {
      setError(err.message || 'Failed to delete course')
      return false
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  return {
    courses,
    loading,
    error,
    fetchCourses,
    fetchCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
  }
}
