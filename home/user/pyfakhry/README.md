# PyFakhry 🎯

**منصة تعلم تحليل البيانات التفاعلية - Next-generation Interactive Data Analytics Learning Platform**

PyFakhry is a production-grade platform built by Yehia Khalaf to transform users into REAL data analysts through interactive learning, real-world data thinking, business intelligence mindset, storytelling with data, and project-based learning.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16 (App Router), TypeScript, TailwindCSS |
| **UI** | Shadcn UI, Framer Motion, Lucide React |
| **State** | Zustand, React Query (TanStack) |
| **Content** | MDX, next-mdx-remote |
| **Backend** | Supabase (Auth, PostgreSQL, Storage) |
| **Language** | Arabic with English technical terms, Full RTL |

## 📂 Project Structure

```
pyfakhry/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Root layout
│   │   ├── auth/              # Login / Signup / Callback
│   │   ├── dashboard/         # Admin & Student dashboards
│   │   ├── courses/           # Course listing & detail
│   │   ├── projects/          # Project listing
│   │   ├── about/             # About the platform & founder
│   │   └── contact/           # Contact page
│   ├── components/
│   │   ├── ui/                # Reusable UI (GlassCard, Button, Input, etc.)
│   │   ├── layout/            # Navbar, Footer, Sidebar, Providers
│   │   └── features/          # Feature-specific components
│   ├── content/               # Course MDX content
│   ├── lib/                   # Utilities (supabase client, helpers)
│   ├── hooks/                 # Custom React hooks
│   ├── services/              # API service layer
│   ├── store/                 # Zustand stores (auth, ui, courses)
│   ├── types/                 # TypeScript type definitions
│   └── styles/                # Global CSS (glassmorphism, animations)
├── supabase-schema.sql        # Full PostgreSQL schema
└── .env.example               # Environment variables template
```

## 🎯 Core Features

### 🔐 Authentication & RBAC
- Email/password authentication via Supabase
- Role-based access: `admin` | `student`
- Automatic profile creation on signup
- Session management with middleware

### 👑 Super Admin (Yehia Khalaf)
- Full control over courses, lessons, users, projects
- Analytics dashboard
- CMS system for content management

### 🎓 Student System
- Personalized dashboard with progress tracking
- Learning path with courses → chapters → lessons
- Project submissions and achievements
- XP points and badges

### 📚 Course Structure
```
Course → Chapters → Lessons (MDX-based)
```
Each lesson includes:
- Title & Objective
- Arabic explanation with English technical terms
- Real-world examples (Netflix, Amazon, Uber, Starbucks, Airbnb)
- Code examples (Python / SQL)
- Data visualization insights
- Business insights
- Interactive exercises
- Comprehensive summaries

### 📊 Content - 8 Courses, 17 Lessons

| # | Course | Lessons |
|---|--------|---------|
| 1 | مقدمة في تحليل البيانات (Intro to Data Analysis) | 2 |
| 2 | عقلية المحلل (Analyst Mindset) | 2 |
| 3 | تنظيف البيانات (Data Cleaning) | 3 |
| 4 | أساسيات Pandas (Pandas Basics) | 2 |
| 5 | GroupBy | 2 |
| 6 | تصور البيانات (Data Visualization) | 2 |
| 7 | لوحات البيانات (Dashboards) | 2 |
| 8 | سرد القصص بالبيانات (Storytelling with Data) | 2 |

## 🎨 UI/UX Design

- **Futuristic cinematic** glassmorphism design
- Smooth Framer Motion animations
- RTL (Right-to-Left) full support
- Gradient accents (Indigo → Purple)
- Particle backgrounds and glow effects
- Dark theme optimized for learning

## 🗄️ Database Schema (PostgreSQL)

Complete schema with 11 tables:
- `users` - Extended auth profiles
- `courses` - Course metadata
- `chapters` - Course chapters
- `lessons` - Individual lessons
- `lesson_progress` - Student progress tracking
- `projects` - Real-world projects
- `project_submissions` - Student submissions
- `achievements` - Badge definitions
- `user_achievements` - Earned badges
- `analytics_events` - Usage tracking

Includes Row Level Security (RLS), triggers, indexes, and seed data.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Supabase project

### Installation

```bash
# Clone
git clone <repo-url>
cd pyfakhry

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Apply database schema
# Run supabase-schema.sql in your Supabase SQL editor

# Start development
npm run dev
```

### Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 👤 Founder

**Yehia Khalaf** - Full-Cycle Junior Data Analyst / BI Specialist

- Computer Science & AI Student
- Power BI, Tableau, SQL, Excel, Python expert
- Passionate about transforming raw data into business insights
- [LinkedIn](https://www.linkedin.com/in/yehia-khalaf-5b98443a2)
- [GitHub](https://github.com/yehia209)
- Email: yhyykhlf460@gmail.com

## 📄 License

© 2025 PyFakhry. All rights reserved.
