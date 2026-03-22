'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Users, Award, ArrowRight, PlayCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Navbar */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">LMS Platform</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <button className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">
                Login
              </button>
            </Link>
            <Link href="/signup">
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Learn New Skills with Our{' '}
            <span className="text-indigo-600">Modern Learning Platform</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Access high-quality courses from expert instructors. Learn at your own pace,
            track your progress, and achieve your career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-all font-semibold text-lg flex items-center justify-center shadow-lg hover:shadow-xl">
                Explore Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
            <Link href="/signup">
              <button className="bg-white text-indigo-600 px-8 py-4 rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transition-all font-semibold text-lg">
                Start Learning Free
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-white rounded-3xl shadow-xl my-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose LMS Platform?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard
              icon={<PlayCircle className="h-12 w-12 text-indigo-600" />}
              title="High-Quality Courses"
              description="Learn from industry experts with our curated collection of premium courses"
            />
            <FeatureCard
              icon={<Users className="h-12 w-12 text-teal-600" />}
              title="Expert Instructors"
              description="Get guidance from experienced professionals who are passionate about teaching"
            />
            <FeatureCard
              icon={<Award className="h-12 w-12 text-purple-600" />}
              title="Earn Certificates"
              description="Receive recognized certificates upon course completion to boost your career"
            />
          </div>
        </motion.div>
      </section>

      {/* Popular Courses Preview */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Popular Courses
          </h2>
          <p className="text-gray-600 text-center mb-12 text-lg">
            Discover trending courses across various categories
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <CoursePreviewCard
              title="Web Development Bootcamp"
              instructor="John Doe"
              category="Development"
              students={1234}
            />
            <CoursePreviewCard
              title="UI/UX Design Masterclass"
              instructor="Jane Smith"
              category="Design"
              students={987}
            />
            <CoursePreviewCard
              title="Data Science Fundamentals"
              instructor="Mike Johnson"
              category="Data Science"
              students={756}
            />
          </div>
          
          <div className="text-center mt-12">
            <Link href="/courses">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-all font-semibold text-lg">
                View All Courses
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-indigo-600 to-teal-600 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 text-indigo-100">
            Join thousands of students already learning on LMS Platform
          </p>
          <Link href="/signup">
            <button className="bg-white text-indigo-600 px-10 py-4 rounded-lg hover:bg-gray-100 transition-all font-semibold text-lg shadow-lg">
              Sign Up Now - It's Free!
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-6 w-6 text-indigo-400" />
                <span className="text-xl font-bold text-white">LMS Platform</span>
              </div>
              <p className="text-gray-400">
                Modern learning platform for students and instructors worldwide.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Platform</h3>
              <ul className="space-y-2">
                <li><Link href="/courses" className="hover:text-white transition-colors">Browse Courses</Link></li>
                <li><Link href="/instructor" className="hover:text-white transition-colors">Become an Instructor</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2026 LMS Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-all"
    >
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  )
}

function CoursePreviewCard({ title, instructor, category, students }: {
  title: string
  instructor: string
  category: string
  students: number
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all cursor-pointer"
    >
      <div className="h-48 bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center">
        <BookOpen className="h-20 w-20 text-white/50" />
      </div>
      <div className="p-6">
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
          {category}
        </span>
        <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{instructor}</p>
        <div className="flex items-center text-gray-500 text-sm">
          <Users className="h-4 w-4 mr-2" />
          <span>{students.toLocaleString()} students</span>
        </div>
      </div>
    </motion.div>
  )
}
