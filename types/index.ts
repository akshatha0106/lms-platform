export interface User {
  id: string
  email: string
  name: string
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN'
  avatarUrl?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  thumbnailUrl?: string | null
  instructorId: string
  category: string
  level: string
  price: number
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
  instructor?: User
  modules?: Module[]
  enrollments?: Enrollment[]
}

export interface Module {
  id: string
  courseId: string
  title: string
  order: number
  createdAt: Date
  updatedAt: Date
  course?: Course
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  moduleId: string
  title: string
  videoUrl?: string | null
  duration?: number | null
  order: number
  isFree: boolean
  createdAt: Date
  updatedAt: Date
  module?: Module
  courseProgress?: CourseProgress[]
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  progress: number
  enrolledAt: Date
  updatedAt: Date
  user?: User
  course?: Course
}

export interface CourseProgress {
  id: string
  userId: string
  courseId: string
  lessonId: string
  completed: boolean
  completedAt?: Date | null
  createdAt: Date
  updatedAt: Date
  user?: User
  lesson?: Lesson
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface AuthTokens {
  token: string
  user: User
}
