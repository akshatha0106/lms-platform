# Modern Learning Management System (LMS) Platform

A complete, production-ready Learning Management System built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui components, Prisma ORM, MySQL (Aiven), and JWT authentication.

![LMS Platform](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-5-2d3748?logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479a1?logo=mysql&logoColor=white)

## 🚀 Features

### For Students
- ✅ Browse and search courses
- ✅ Enroll in courses
- ✅ Track learning progress
- ✅ Video player with YouTube integration
- ✅ Course completion certificates
- ✅ Responsive dashboard

### For Instructors
- ✅ Create and manage courses
- ✅ Upload course thumbnails
- ✅ Add modules and lessons
- ✅ Embed YouTube videos
- ✅ View student enrollments
- ✅ Analytics dashboard

### For Admins
- ✅ User management
- ✅ Course approval system
- ✅ Platform analytics
- ✅ Revenue tracking

### Technical Features
- 🔐 JWT-based authentication
- 🎨 Beautiful UI with Tailwind CSS
- 📱 Fully responsive design
- ⚡ Fast page loads with Next.js
- 🎯 Type-safe with TypeScript
- 🗄️ MySQL database with Prisma ORM
- 🌊 Smooth animations with Framer Motion
- ☁️ Cloudinary image uploads
- ▶️ YouTube video integration

## 🛠️ Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Framer Motion
- Lucide React icons

**Backend:**
- Next.js API Routes
- Prisma ORM
- MySQL (Aiven)
- JWT authentication
- bcryptjs for password hashing
- Zod validation

**Services:**
- Database: MySQL on Aiven
- File Storage: Cloudinary
- Video Hosting: YouTube

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ and npm
- MySQL database (local or Aiven)
- Git

## 🚦 Getting Started

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd lms-platform
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Database (Get this from Aiven or your local MySQL)
DATABASE_URL="mysql://user:password@host:port/database"

# JWT Secret (generate a random string)
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 4: Set Up MySQL Database on Aiven (Optional)

1. Go to [Aiven](https://aiven.io/) and create a free account
2. Create a new MySQL database
3. Copy the connection URI
4. Update `DATABASE_URL` in your `.env` file

Example:
```
DATABASE_URL="mysql://avnadmin:password@mysql-12345.aivencloud.com:1234/defaultdb?ssl={\"rejectUnauthorized\":true}"
```

### Step 5: Initialize the Database

Push the Prisma schema to your database:

```bash
npm run db:push
```

Generate Prisma Client:

```bash
npx prisma generate
```

### Step 6: Seed the Database (Optional)

Add sample data for testing:

```bash
npm run db:seed
```

This creates:
- Admin user: `admin@lms.com` / `password`
- Instructor user: `instructor@lms.com` / `password`
- Student user: `student@lms.com` / `password`

### Step 7: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
lms-platform/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # Dashboard pages
│   │   ├── student/
│   │   ├── instructor/
│   │   └── admin/
│   ├── api/                 # API routes
│   │   ├── auth/
│   │   ├── courses/
│   │   ├── enrollments/
│   │   └── progress/
│   ├── courses/             # Course pages
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                  # Base UI components
│   ├── layout/              # Layout components
│   └── course/              # Course components
├── contexts/                # React contexts
├── hooks/                   # Custom hooks
├── lib/                     # Utilities
│   ├── prisma.ts
│   ├── auth.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── services/                # API services
├── types/                   # TypeScript types
└── ...
```

## 🔑 Test Credentials

After seeding the database, use these credentials:

**Student Account:**
- Email: `student@lms.com`
- Password: `password`

**Instructor Account:**
- Email: `instructor@lms.com`
- Password: `password`

**Admin Account:**
- Email: `admin@lms.com`
- Password: `password`

## 🌐 Available Pages

- **Landing Page**: `/` - Hero section, features, popular courses
- **Login**: `/login` - User authentication
- **Signup**: `/signup` - User registration
- **Student Dashboard**: `/student/dashboard` - Enrolled courses, progress
- **Instructor Dashboard**: `/instructor/dashboard` - Course management
- **Admin Panel**: `/admin/dashboard` - Platform management
- **Course Listing**: `/courses` - Browse all courses
- **Course Details**: `/courses/[id]` - Individual course page
- **Video Player**: `/courses/[courseId]/learn/[lessonId]` - Lesson viewer

## 🎨 Customization

### Change Color Theme

Edit `app/globals.css`:

```css
:root {
  --primary: 232 85% 60%;    /* Change primary color */
  --secondary: 174 72% 56%;  /* Change secondary color */
}
```

### Modify Branding

Update `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: "Your LMS Title",
  description: "Your description",
}
```

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

### Database Migration on Production

```bash
npx prisma migrate deploy
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (instructors only)
- `GET /api/courses/:id` - Get single course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/courses/:id/enroll` - Enroll in course

### Enrollments
- `GET /api/enrollments` - Get user enrollments

### Progress
- `GET /api/progress?courseId=xxx` - Get course progress
- `POST /api/progress` - Update progress

## 🧪 Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Database commands
npm run db:push      # Push schema to database
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@lmsplatform.com or open an issue in the repository.

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Prisma](https://www.prisma.io/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

Made with ❤️ by Your Team
