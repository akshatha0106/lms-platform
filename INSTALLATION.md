# 🚀 COMPLETE INSTALLATION GUIDE

## Step-by-Step Instructions to Get Your LMS Running

### Prerequisites
Make sure you have these installed:
- **Node.js 18+** - Download from https://nodejs.org/
- **npm** - Comes with Node.js
- **Git** - Download from https://git-scm.com/
- **MySQL** (optional) - Or use Aiven cloud database

---

## METHOD 1: Quick Local Setup (5 Minutes) ⚡

### Step 1: Navigate to Project
```bash
cd "lms-platform"
```

### Step 2: Install All Dependencies
```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Prisma ORM
- And all other required packages

Wait for installation to complete (~2-3 minutes).

### Step 3: Create Environment File
Create a file named `.env` in the root folder with this content:

```env
DATABASE_URL="mysql://root:password@localhost:3306/lms_db"
JWT_SECRET="super-secret-key-change-this-in-production-12345"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="test"
NEXT_PUBLIC_CLOUDINARY_API_KEY="test"
CLOUDINARY_API_SECRET="test"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Note:** If you don't have MySQL installed locally, skip to Method 2 below.

### Step 4: Setup Local Database (Optional)
If you have MySQL installed:

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE lms_db;

# Exit MySQL
exit;
```

Then push the schema:
```bash
npm run db:push
npx prisma generate
```

### Step 5: Seed Database with Test Data
```bash
npm run db:seed
```

This creates sample courses and test accounts.

### Step 6: Run Development Server
```bash
npm run dev
```

Your server will start on http://localhost:3000

🎉 **Done!** Open your browser and visit http://localhost:3000

---

## METHOD 2: Aiven Cloud Database (Production Setup) ☁️

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create Free Aiven Account
1. Go to https://aiven.io/
2. Click "Get Started Free"
3. Sign up with email or Google account
4. Verify your email

### Step 3: Create MySQL Database
1. Login to Aiven Console
2. Click "Create New Service"
3. Choose "MySQL"
4. Select "Free Plan" (DevWeb-1)
5. Choose cloud provider (closest to you)
6. Click "Create Service"
7. Wait 2-3 minutes for setup

### Step 4: Get Connection String
1. In your MySQL service dashboard
2. Find "Connection" section
3. Copy the URI (looks like: `mysql://avnadmin:PASSWORD@HOST:PORT/defaultdb?ssl=...`)

### Step 5: Update .env File
Create `.env` in project root:

```env
DATABASE_URL="YOUR_COPIED_URI_FROM_AIVEN"
JWT_SECRET="super-secret-key-change-this-in-production-12345"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="test"
NEXT_PUBLIC_CLOUDINARY_API_KEY="test"
CLOUDINARY_API_SECRET="test"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 6: Initialize Database
```bash
npm run db:push
npx prisma generate
```

### Step 7: Seed Database
```bash
npm run db:seed
```

### Step 8: Start Server
```bash
npm run dev
```

🎉 **Done!** Visit http://localhost:3000

---

## 📝 TEST ACCOUNTS

After seeding, login with these accounts:

**Student Account:**
- Email: `student@lms.com`
- Password: `password`

**Instructor Account:**
- Email: `instructor@lms.com`
- Password: `password`

**Admin Account:**
- Email: `admin@lms.com`
- Password: `password`

---

## 🔧 TROUBLESHOOTING

### Error: Cannot connect to database
**Solution:** 
- Check if MySQL is running
- Verify DATABASE_URL is correct
- For Aiven, make sure SSL certificate is included

### Error: Module not found
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: Port 3000 already in use
**Solution (Windows):**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Or change port:**
```bash
npm run dev -- -p 3001
```

### Error: Prisma Client not generated
**Solution:**
```bash
npx prisma generate
```

### Error: Database push fails
**Solution:**
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

---

## ✅ VERIFICATION CHECKLIST

After installation, verify everything works:

- [ ] Can access http://localhost:3000
- [ ] Landing page loads properly
- [ ] Can click "Login" button
- [ ] Can login with test credentials
- [ ] Student dashboard loads
- [ ] Can see sample courses
- [ ] Can navigate to courses page
- [ ] Can view course details

---

## 🎯 WHAT YOU CAN DO NOW

### As Student:
1. Browse courses
2. Enroll in courses
3. View progress
4. Watch video lessons

### As Instructor:
1. Create new courses
2. Add modules and lessons
3. Upload thumbnails
4. Manage enrollments

### As Admin:
1. View platform analytics
2. Manage users
3. Approve courses

---

## 🌐 DEPLOYMENT (Optional)

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables
5. Deploy!

### Environment Variables for Production:
```env
DATABASE_URL=mysql://...
JWT_SECRET=your-production-secret-key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## 📚 ADDITIONAL RESOURCES

- Full Documentation: README.md
- Quick Start: QUICKSTART.md
- API Documentation: See README.md API section
- Component Library: shadcn/ui components in `/components/ui`

---

## 💡 TIPS

1. **Development Mode**: Always run `npm run dev` for development
2. **Database Changes**: After schema changes, run `npm run db:push`
3. **Clean Install**: If issues arise, delete `node_modules` and reinstall
4. **Prisma Studio**: Use `npx prisma studio` to view/edit database visually
5. **Hot Reload**: Changes auto-reload in dev mode

---

## 🆘 NEED HELP?

- Check error messages carefully
- Review this guide step by step
- Consult README.md for detailed info
- Check Node.js version: `node --version` (should be 18+)
- Verify npm is working: `npm --version`

---

**Happy Coding! 🎉**
