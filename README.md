# JobTrackr - Job Application Tracker

A modern, responsive Job Application Tracker built with React for tracking and managing job applications efficiently.

## Project Description

JobTrackr is a frontend-only application that allows users to manage their job search effectively. Users can log in, add job applications, view them in a sortable/filterable table, and see summary statistics on a dashboard.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Smooth animations
- **Lucide React** - Beautiful icons
- **Sonner** - Toast notifications

## Features Implemented

### Authentication
- ✅ Fake authentication system using Context API
- ✅ Login with email and password validation
- ✅ Role-based access (manager vs user)
- ✅ Protected routes with redirect to login
- ✅ Persistent login state (localStorage)

### Routes
- ✅ `/` - Landing/Home Page
- ✅ `/login` - Login Page
- ✅ `/dashboard` - Summary Dashboard (Protected)
- ✅ `/add-application` - Add Job Application Form (Protected)
- ✅ `/applications` - Job Applications Table (Protected)
- ✅ `*` - 404 Page Not Found

### Navigation
- ✅ Responsive navbar with hamburger menu for mobile
- ✅ Dark/Light mode toggle with smooth transition
- ✅ Active route highlighting
- ✅ Conditional links based on auth state

### Job Application Form
- ✅ Company Name input
- ✅ Job Title input
- ✅ Job Type dropdown (Full-time, Part-time, Internship, Contract)
- ✅ Status dropdown (Applied, Interview Scheduled, Rejected, Selected)
- ✅ Location input
- ✅ Applied Date picker
- ✅ Notes textarea
- ✅ Form validation with error messages

### Applications Table
- ✅ Display all applications
- ✅ Search by company name or job title
- ✅ Filter by job type
- ✅ Filter by status
- ✅ Sort by date or company name
- ✅ Pagination (5 items per page)
- ✅ Edit functionality (inline editing)
- ✅ Delete functionality

### Dashboard
- ✅ Total Applications count
- ✅ Applied count
- ✅ Interview Scheduled count
- ✅ Selected count
- ✅ Recent applications list
- ✅ Animated stat cards

### UI/UX Features
- ✅ GSAP animations throughout
- ✅ Dark/Light mode with smooth transitions
- ✅ Responsive design (mobile-first)
- ✅ Glassmorphism effects
- ✅ Status color coding
- ✅ Loading states
- ✅ Toast notifications

## Demo Credentials

- **Manager Role**: Email: `hrmanager@gmail.com` | Password: Any 6+ characters
- **User Role**: Any other email | Password: Any 6+ characters

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Screenshots

1. **Login Page** - Modern glassmorphism login form with validation
2. **Dashboard** - Summary statistics with animated cards
3. **Applications Table** - Filterable, sortable table with pagination

## Author

Built as part of Full Stack Development Week 6 Assignment
