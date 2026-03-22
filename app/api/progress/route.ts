import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

// GET user progress for a course
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'No token provided' },
        { status: 401 }
      )
    }

    const token = authHeader.split(' ')[1]
    const payload = verifyToken(token)
    
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'Course ID required' },
        { status: 400 }
      )
    }

    const progress = await prisma.courseProgress.findMany({
      where: {
        userId: payload.userId,
        courseId,
      },
      include: {
        lesson: {
          select: {
            id: true,
            title: true,
            videoUrl: true,
            duration: true,
          },
        },
      },
    })

    return NextResponse.json(
      { success: true, data: progress },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get progress error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST update/create progress
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'No token provided' },
        { status: 401 }
      )
    }

    const token = authHeader.split(' ')[1]
    const payload = verifyToken(token)
    
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { courseId, lessonId, completed } = body

    const progress = await prisma.courseProgress.upsert({
      where: {
        userId_courseId_lessonId: {
          userId: payload.userId,
          courseId,
          lessonId,
        },
      },
      update: {
        completed,
        completedAt: completed ? new Date() : null,
      },
      create: {
        userId: payload.userId,
        courseId,
        lessonId,
        completed,
        completedAt: completed ? new Date() : null,
      },
    })

    // Update enrollment progress percentage
    const totalLessons = await prisma.lesson.count({
      where: {
        module: {
          course: { id: courseId },
        },
      },
    })

    const completedLessons = await prisma.courseProgress.count({
      where: {
        userId: payload.userId,
        courseId,
        completed: true,
      },
    })

    const progressPercentage = totalLessons > 0 
      ? (completedLessons / totalLessons) * 100 
      : 0

    await prisma.enrollment.updateMany({
      where: {
        userId: payload.userId,
        courseId,
      },
      data: {
        progress: progressPercentage,
      },
    })

    return NextResponse.json(
      { success: true, data: progress },
      { status: 200 }
    )
  } catch (error) {
    console.error('Update progress error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
