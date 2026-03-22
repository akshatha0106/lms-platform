import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Hash password
  const hashedPassword = await bcrypt.hash('password', 10)

  // Create users
  console.log('Creating users...')
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@lms.com' },
    update: {},
    create: {
      email: 'admin@lms.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  const instructor1 = await prisma.user.upsert({
    where: { email: 'instructor@lms.com' },
    update: {},
    create: {
      email: 'instructor@lms.com',
      password: hashedPassword,
      name: 'John Instructor',
      role: 'INSTRUCTOR',
    },
  })

  const student1 = await prisma.user.upsert({
    where: { email: 'student@lms.com' },
    update: {},
    create: {
      email: 'student@lms.com',
      password: hashedPassword,
      name: 'Jane Student',
      role: 'STUDENT',
    },
  })

  console.log('✅ Users created')

  // Create courses
  console.log('Creating courses...')

  const course1 = await prisma.course.create({
    data: {
      title: 'Complete Web Development Bootcamp',
      description: 'Learn to become a full-stack web developer with this comprehensive course. Covers HTML, CSS, JavaScript, React, Node.js, and more.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      category: 'Development',
      level: 'BEGINNER',
      price: 99.99,
      isPublished: true,
      instructorId: instructor1.id,
      modules: {
        create: [
          {
            title: 'Introduction to Web Development',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'Welcome to the Course',
                  videoUrl: 'https://www.youtube.com/watch?v=kUMe1FH4CHE',
                  duration: 300,
                  order: 1,
                  isFree: true,
                },
                {
                  title: 'How the Web Works',
                  videoUrl: 'https://www.youtube.com/watch?v=RsRIE5B6zRc',
                  duration: 600,
                  order: 2,
                },
              ],
            },
          },
          {
            title: 'HTML Fundamentals',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'HTML Basics',
                  videoUrl: 'https://www.youtube.com/watch?v=qz0aGYrrlhU',
                  duration: 900,
                  order: 1,
                },
                {
                  title: 'Forms and Tables',
                  videoUrl: 'https://www.youtube.com/watch?v=3JluqToFOxE',
                  duration: 1200,
                  order: 2,
                },
              ],
            },
          },
          {
            title: 'CSS Essentials',
            order: 3,
            lessons: {
              create: [
                {
                  title: 'CSS Selectors and Properties',
                  videoUrl: 'https://www.youtube.com/watch?v=1PnVor36_40',
                  duration: 800,
                  order: 1,
                },
                {
                  title: 'Flexbox and Grid',
                  videoUrl: 'https://www.youtube.com/watch?v=fYq5PXgSsbE',
                  duration: 1500,
                  order: 2,
                },
              ],
            },
          },
        ],
      },
    },
  })

  const course2 = await prisma.course.create({
    data: {
      title: 'UI/UX Design Masterclass',
      description: 'Master the art of user interface and user experience design. Learn Figma, design principles, and create stunning designs.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      category: 'Design',
      level: 'INTERMEDIATE',
      price: 89.99,
      isPublished: true,
      instructorId: instructor1.id,
      modules: {
        create: [
          {
            title: 'Design Fundamentals',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'What is UI/UX Design?',
                  videoUrl: 'https://www.youtube.com/watch?v=xQw3WlgcHQM',
                  duration: 420,
                  order: 1,
                  isFree: true,
                },
                {
                  title: 'Design Principles',
                  videoUrl: 'https://www.youtube.com/watch?v=UjhVRCGpcjg',
                  duration: 720,
                  order: 2,
                },
              ],
            },
          },
          {
            title: 'Figma Basics',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'Getting Started with Figma',
                  videoUrl: 'https://www.youtube.com/watch?v=Cx2fdpCixrg',
                  duration: 900,
                  order: 1,
                },
              ],
            },
          },
        ],
      },
    },
  })

  const course3 = await prisma.course.create({
    data: {
      title: 'Data Science Fundamentals',
      description: 'Learn data science from scratch. Master Python, data analysis, visualization, and machine learning.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      category: 'Data Science',
      level: 'BEGINNER',
      price: 109.99,
      isPublished: true,
      instructorId: instructor1.id,
      modules: {
        create: [
          {
            title: 'Python for Data Science',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'Python Basics',
                  videoUrl: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
                  duration: 1200,
                  order: 1,
                  isFree: true,
                },
                {
                  title: 'NumPy and Pandas',
                  videoUrl: 'https://www.youtube.com/watch?v=QUT1VHiLmmI',
                  duration: 1500,
                  order: 2,
                },
              ],
            },
          },
        ],
      },
    },
  })

  console.log('✅ Courses created')

  // Create enrollments
  console.log('Creating enrollments...')

  const enrollment1 = await prisma.enrollment.create({
    data: {
      userId: student1.id,
      courseId: course1.id,
      progress: 25,
    },
  })

  const enrollment2 = await prisma.enrollment.create({
    data: {
      userId: student1.id,
      courseId: course2.id,
      progress: 10,
    },
  })

  console.log('✅ Enrollments created')

  // Create course progress
  console.log('Creating course progress...')

  const lessons = await prisma.lesson.findMany({
    where: { moduleId: { in: ['module1', 'module2'] } }, // This will be updated with actual IDs
  })

  if (lessons.length > 0) {
    await prisma.courseProgress.create({
      data: {
        userId: student1.id,
        courseId: course1.id,
        lessonId: lessons[0].id,
        completed: true,
        completedAt: new Date(),
      },
    })
  }

  console.log('✅ Course progress created')

  console.log('🎉 Database seeding completed successfully!')
  console.log('\nTest Credentials:')
  console.log('Student: student@lms.com / password')
  console.log('Instructor: instructor@lms.com / password')
  console.log('Admin: admin@lms.com / password')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
