# Quick Start Guide 🚀

Get your LMS platform running in under 5 minutes!

## Option 1: Quick Local Setup (Recommended for Testing)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create `.env` in the root:
```env
DATABASE_URL="mysql://root:password@localhost:3306/lms_db"
JWT_SECRET="test-secret-key-change-in-production"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="test"
NEXT_PUBLIC_CLOUDINARY_API_KEY="test"
CLOUDINARY_API_SECRET="test"
```

### 3. Setup Database
If you have local MySQL:
```bash
# Create database first
mysql -u root -p -e "CREATE DATABASE lms_db;"

# Then push schema
npm run db:push
npx prisma generate
```

### 4. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

---

## Option 2: Aiven Cloud Database (Production-Ready)

### 1. Create Free Aiven Account
1. Go to https://aiven.io/
2. Sign up for free account
3. Create new MySQL database

### 2. Get Connection String
Copy the connection URI from Aiven console

### 3. Update .env File
```env
DATABASE_URL="mysql://avnadmin:PASSWORD@HOST:PORT/defaultdb?ssl={\"rejectUnauthorized\":true}"
```

### 4. Initialize Database
```bash
npm install
npm run db:push
npx prisma generate
npm run dev
```

---

## Test Login Credentials

After running `npm run db:seed`, use these accounts:

**Student:**
- Email: `student@lms.com`
- Password: `password`

**Instructor:**
- Email: `instructor@lms.com`
- Password: `password`

**Admin:**
- Email: `admin@lms.com`
- Password: `password`

---

## Common Issues & Solutions

### Issue: Cannot connect to database
**Solution:** Check your DATABASE_URL is correct and MySQL is running

### Issue: Module not found errors
**Solution:** Run `npm install` again

### Issue: Prisma Client not generated
**Solution:** Run `npx prisma generate`

### Issue: Port 3000 already in use
**Solution:** 
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port
npm run dev -- -p 3001
```

---

## Next Steps

1. ✅ Explore the landing page at http://localhost:3000
2. ✅ Login with test credentials
3. ✅ Visit student dashboard
4. ✅ Browse courses
5. ✅ Try creating a course as instructor

---

## Need Help?

Check the full README.md for detailed documentation or open an issue.
