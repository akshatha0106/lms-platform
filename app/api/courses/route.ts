import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

// GET all published courses (or instructor's courses when ?mine=1)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const level = searchParams.get('level')
    const search = searchParams.get('search')
    const mine = searchParams.get('mine') === '1'

    const where: any = {}

    // Instructor's own courses (all, including unpublished)
    if (mine) {
      const authHeader = request.headers.get('authorization')
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
      }
      const payload = verifyToken(authHeader.split(' ')[1])
      if (!payload || (payload.role !== 'INSTRUCTOR' && payload.role !== 'ADMIN')) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 })
      }
      where.instructorId = payload.userId
    } else {
      where.isPublished = true
    }

    if (category) where.category = category
    if (level) where.level = level
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ]
    }

    const courses = await prisma.course.findMany({
      where,
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        modules: {
          include: {
            lessons: true,
          },
          orderBy: { order: 'asc' },
        },
        enrollments: {
          select: {
            id: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(
      {
        success: true,
        data: courses.map((course: any) => ({
          ...course,
          enrollmentCount: course.enrollments.length,
        })),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get courses error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST create new course (instructors only)
export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'No token provided' },
        { status: 401 }
      )
    }

    const token = authHeader.split(' ')[1]
    const payload = verifyToken(token)
    
    if (!payload || payload.role === 'STUDENT') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { title, description, thumbnailUrl, category, level, price } = body

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnailUrl,
        category,
        level,
        price,
        instructorId: payload.userId,
        isPublished: false,
      },
    })

    return NextResponse.json(
      { success: true, data: course },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create course error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
