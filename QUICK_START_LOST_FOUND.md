# 🚀 Lost & Found Portal - Quick Setup Guide

## ⚡ Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
bun install
```

### Step 2: Setup Database
```bash
bun run db:push
bun run db:generate
```

### Step 3: Start Development Server
```bash
bun run dev
```

### Step 4: Access the Application
Open your browser and go to: **http://localhost:3000**

## 🌐 Application Pages

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | http://localhost:3000 | Landing page with overview |
| **Report Lost** | http://localhost:3000/report-lost | Report a lost item |
| **Report Found** | http://localhost:3000/report-found | Report a found item |
| **Browse Items** | http://localhost:3000/view-items | Search and filter items |

## 🎯 Quick Test Guide

### 1. Test Home Page
- ✅ Open http://localhost:3000
- ✅ Check responsive design (resize browser)
- ✅ Click navigation buttons

### 2. Report a Lost Item
- ✅ Go to http://localhost:3000/report-lost
- ✅ Fill out the form:
  - Title: "Blue iPhone 13"
  - Category: "Electronics"
  - Location: "Library"
  - Date: Today's date
  - Name: "Test Student"
  - Email: "test@school.edu"
- ✅ Click "Report Lost Item"
- ✅ Should redirect to browse page

### 3. Report a Found Item
- ✅ Go to http://localhost:3000/report-found
- ✅ Fill out the form:
  - Title: "Black Wallet"
  - Description: "Leather wallet with ID cards"
  - Category: "Personal Items"
  - Location: "Cafeteria"
  - Specific Location: "Near vending machines"
  - Date: Today's date
  - Name: "Test Finder"
  - Email: "finder@school.edu"
  - Phone: "(555) 123-4567"
- ✅ Click "Report Found Item"
- ✅ Should show success message

### 4. Browse and Search Items
- ✅ Go to http://localhost:3000/view-items
- ✅ Try searching for "iPhone"
- ✅ Filter by "Electronics" category
- ✅ Filter by "Library" location
- ✅ Switch between "All Items", "Lost Items", "Found Items" tabs

## 🛠️ Development Commands

```bash
# Start development server
bun run dev

# Check code quality
bun run lint

# Database operations
bun run db:push      # Push schema to database
bun run db:generate  # Generate Prisma client
bun run db:migrate   # Run migrations
bun run db:reset     # Reset database
```

## 📱 Mobile Testing

1. **Open Chrome DevTools** (F12)
2. **Toggle Device Toolbar** (Ctrl+Shift+M or Cmd+Shift+M)
3. **Test different devices**: iPhone, Android, Tablet
4. **Check responsive behavior**

## 🔧 Common Issues & Solutions

### Issue: "Failed to fetch items"
**Solution**: The database might not be set up correctly.
```bash
bun run db:push
bun run db:generate
# Restart the server
```

### Issue: Form validation errors
**Solution**: Make sure all required fields are filled:
- Title, Category, Location are required
- Email must be valid format (contains @)
- Date must be selected

### Issue: Page not loading
**Solution**: Check if the development server is running:
```bash
bun run dev
# Should show "Ready in Xms" and "Local: http://localhost:3000"
```

### Issue: Styling problems
**Solution**: Clear browser cache and refresh:
- Press Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- Or open in incognito/private mode

## 🎨 Features to Explore

### Search & Filter System
- **Keyword Search**: Search by title, description, or category
- **Category Filter**: Filter by 9 predefined categories
- **Location Filter**: Filter by 12 campus locations
- **Type Filter**: Show only Lost or Found items
- **Status Filter**: Show Active, Claimed, or Resolved items

### Form Validation
- **Real-time validation**: Errors appear as you type
- **Email validation**: Checks for @ symbol and format
- **Required fields**: Clear indication of mandatory fields
- **Date validation**: Prevents future dates for lost items

### Responsive Design
- **Mobile-first**: Works perfectly on phones
- **Tablet optimized**: Great on iPad and similar devices
- **Desktop ready**: Full functionality on computers
- **Touch-friendly**: Large buttons and touch targets

## 📚 Project Structure (Key Files)

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── report-lost/page.tsx   # Report lost item form
│   ├── report-found/page.tsx  # Report found item form
│   ├── view-items/page.tsx    # Browse and search items
│   └── api/
│       ├── items/route.ts     # Items API (GET, POST)
│       └── items/[id]/route.ts # Individual item API
├── components/ui/             # Reusable UI components
└── lib/db.ts                  # Database connection
```

## 🎓 Learning Points

This project demonstrates:
- **Full-stack development**: Frontend + Backend + Database
- **Modern React**: Next.js 15 with App Router
- **Database Design**: SQLite with Prisma ORM
- **Form Handling**: Validation and submission
- **API Development**: RESTful endpoints
- **Responsive Design**: Mobile-first approach
- **TypeScript**: Type-safe development
- **Modern UI**: Tailwind CSS + shadcn/ui

## 🆘 Need Help?

1. **Check the browser console** for error messages (F12 → Console tab)
2. **Check the terminal** where you ran `bun run dev` for server errors
3. **Verify all steps** in the setup guide were completed
4. **Try refreshing** the browser or restarting the server

## 🎉 Success!

If you can:
- ✅ See the home page at http://localhost:3000
- ✅ Report a lost item successfully
- ✅ Report a found item successfully  
- ✅ Browse and search for items
- ✅ Use the mobile responsive design

Then your Lost & Found Portal is working perfectly! 🚀

---

**Built with ❤️ for educational communities**