# 🧩 Job Application Tracking System (ATS) — Full Build Prompt

---

## 🤖 AGENT INSTRUCTIONS — READ THIS FIRST

> **These files and folders are ALREADY created and configured. Do NOT create new files or folders. Do NOT scaffold the project. Your ONLY job is to write code into the existing empty files listed below.**

### ✅ Already Done — DO NOT touch these:

| File | Status |
|------|--------|
| `src/lib/supabase/client.ts` | ✅ Configured — Browser Supabase client |
| `src/lib/supabase/server.ts` | ✅ Configured — Server Supabase client |
| `src/proxy.ts` | ✅ Configured — Route protection + session refresh |
| `.env.local` | ✅ Configured — Supabase URL and anon key set |
| All folders in `src/` | ✅ Created — see folder structure below |
| All `.tsx` and `.ts` files | ✅ Created but EMPTY — fill with code only |

### 📋 Your Task:
- Write the full implementation code for each file listed in the folder structure
- Follow the design system, page specs, and component rules exactly
- Do not ask to create files — they already exist
- Do not run terminal commands — just output code
- Go file by file, starting from `src/lib/utils.ts` then `src/lib/constants.ts`, then UI components, then pages

---

## 📌 Project Overview

Build a **full-stack Job Application Tracking System (ATS)** using **Next.js 16 (App Router)**, **Tailwind CSS**, and **Supabase**. The app allows users to track job applications through various stages of their job search pipeline. The design is **minimal, modern, and strictly blue & white** — clean whitespace, sharp typography, and blue as the primary action color.

---

## 🎯 Goals & Features

### Core Features

1. **Authentication**
   - Email/password sign-up and login via Supabase Auth
   - Protected routes using Next.js proxy (src/proxy.ts)
   - Persistent sessions with Supabase SSR helpers

2. **Dashboard**
   - Summary cards: Total Applications, Interviews Scheduled, Offers Received, Rejected
   - Recent activity feed
   - Application status breakdown (donut or bar chart using Recharts)
   - Quick-add button to log a new application

3. **Job Applications Table/Board**
   - Dual view: **Kanban board** and **sortable table view** (toggle)
   - Kanban columns: `Saved → Applied → Phone Screen → Interview → Offer → Rejected`
   - Drag-and-drop between columns (using `@dnd-kit/core`)
   - Table columns: Company, Role, Status, Date Applied, Salary, Location, Actions
   - Filter by status, date range, location type (Remote/Hybrid/On-site)
   - Search by company or role

4. **Application Detail Modal / Page**
   - Full CRUD: Create, Read, Update, Delete
   - Fields:
     - Company Name (required)
     - Job Title (required)
     - Status (dropdown: Saved, Applied, Phone Screen, Interview, Offer, Rejected)
     - Date Applied
     - Job URL
     - Salary Range (min/max)
     - Location
     - Location Type (Remote / Hybrid / On-site)
     - Contact Name & Email
     - Notes (rich textarea)
     - Resume version used (text)
     - Priority (Low / Medium / High)
   - Timeline section showing status history with timestamps
   - Documents section (optional file upload via Supabase Storage)

5. **Interview Tracker**
   - Sub-section under each application
   - Log interview rounds: date, type (Phone / Video / On-site / Technical), interviewer, notes, outcome
   - Upcoming interviews listed on the dashboard

6. **Reminders / Follow-ups**
   - Set a follow-up date per application
   - Visual indicator on table/kanban when follow-up is overdue

7. **Settings Page**
   - Update profile: name, email
   - Change password
   - Export all applications as CSV

---

## 🎨 Design System

### Color Palette

| Token          | Hex       | Usage                          |
|----------------|-----------|--------------------------------|
| `primary-600`  | `#2563EB` | Buttons, links, active states  |
| `primary-500`  | `#3B82F6` | Hover states, highlights       |
| `primary-100`  | `#DBEAFE` | Badge backgrounds, chip fills  |
| `primary-50`   | `#EFF6FF` | Card hover, subtle backgrounds |
| `white`        | `#FFFFFF` | Page background, card base     |
| `gray-900`     | `#111827` | Primary text                   |
| `gray-600`     | `#4B5563` | Secondary/muted text           |
| `gray-200`     | `#E5E7EB` | Borders, dividers              |
| `gray-50`      | `#F9FAFB` | Sidebar, table row alt         |

> **Rule:** No other colors. Status badges use blue shades only — differentiate by opacity and weight, not hue.

### Typography

- **Font:** `Inter` (Google Fonts) — loaded via `next/font/google`
- **Scale:**
  - `text-xs` — labels, meta info
  - `text-sm` — table data, secondary text
  - `text-base` — body content, form inputs
  - `text-lg / text-xl` — section headings
  - `text-2xl / text-3xl` — page titles, dashboard stats
- **Weight:** 400 (body), 500 (labels), 600 (headings), 700 (page titles, stat numbers)

### Spacing & Layout

- Page max-width: `1280px`, centered
- Sidebar width: `240px` (fixed, collapsible on mobile)
- Content area padding: `px-6 py-8`
- Card border radius: `rounded-xl`
- Buttons: `rounded-lg`, height `h-10`
- Shadows: `shadow-sm` (cards), `shadow-md` (modals)

### Component Style Rules

- **Buttons:** Blue fill (`bg-blue-600 hover:bg-blue-700`) for primary; white with blue border for secondary; no ghost buttons
- **Inputs:** `border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg`
- **Cards:** `bg-white border border-gray-200 rounded-xl shadow-sm`
- **Badges:** Blue tinted (`bg-blue-100 text-blue-700 rounded-full text-xs px-2 py-0.5`)
- **Table:** Zebra rows using `bg-gray-50`, header in `text-gray-500 text-xs uppercase tracking-wide`
- **Sidebar nav items:** Active state uses `bg-blue-50 text-blue-600 font-medium`

---

## 🗂️ Folder Structure (ALL FILES ALREADY EXIST — WRITE CODE ONLY)

```
ats-app/
├── .env.local                        ✅ DONE
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
│
├── public/
│   └── logo.svg
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                ← WRITE CODE (root layout, Inter font, providers)
│   │   ├── page.tsx                  ← WRITE CODE (redirect to /dashboard or /login)
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx          ← WRITE CODE
│   │   │   └── register/
│   │   │       └── page.tsx          ← WRITE CODE
│   │   │
│   │   └── (app)/
│   │       ├── layout.tsx            ← WRITE CODE (Sidebar + TopBar shell)
│   │       ├── dashboard/
│   │       │   └── page.tsx          ← WRITE CODE
│   │       ├── applications/
│   │       │   ├── page.tsx          ← WRITE CODE
│   │       │   ├── new/
│   │       │   │   └── page.tsx      ← WRITE CODE
│   │       │   └── [id]/
│   │       │       ├── page.tsx      ← WRITE CODE
│   │       │       └── edit/
│   │       │           └── page.tsx  ← WRITE CODE
│   │       ├── interviews/
│   │       │   └── page.tsx          ← WRITE CODE
│   │       └── settings/
│   │           └── page.tsx          ← WRITE CODE
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx            ← WRITE CODE
│   │   │   ├── Input.tsx             ← WRITE CODE
│   │   │   ├── Select.tsx            ← WRITE CODE
│   │   │   ├── Textarea.tsx          ← WRITE CODE
│   │   │   ├── Badge.tsx             ← WRITE CODE
│   │   │   ├── Card.tsx              ← WRITE CODE
│   │   │   ├── Modal.tsx             ← WRITE CODE
│   │   │   ├── Table.tsx             ← WRITE CODE
│   │   │   ├── Spinner.tsx           ← WRITE CODE
│   │   │   ├── Toast.tsx             ← WRITE CODE
│   │   │   └── EmptyState.tsx        ← WRITE CODE
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx           ← WRITE CODE
│   │   │   ├── TopBar.tsx            ← WRITE CODE
│   │   │   └── MobileSidebarDrawer.tsx ← WRITE CODE
│   │   │
│   │   ├── dashboard/
│   │   │   ├── StatCard.tsx          ← WRITE CODE
│   │   │   ├── StatusChart.tsx       ← WRITE CODE
│   │   │   └── RecentActivity.tsx    ← WRITE CODE
│   │   │
│   │   ├── applications/
│   │   │   ├── ApplicationTable.tsx  ← WRITE CODE
│   │   │   ├── ApplicationKanban.tsx ← WRITE CODE
│   │   │   ├── KanbanColumn.tsx      ← WRITE CODE
│   │   │   ├── KanbanCard.tsx        ← WRITE CODE
│   │   │   ├── ApplicationForm.tsx   ← WRITE CODE
│   │   │   ├── ApplicationFilters.tsx← WRITE CODE
│   │   │   ├── StatusTimeline.tsx    ← WRITE CODE
│   │   │   └── ViewToggle.tsx        ← WRITE CODE
│   │   │
│   │   └── interviews/
│   │       ├── InterviewList.tsx     ← WRITE CODE
│   │       └── InterviewForm.tsx     ← WRITE CODE
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts             ✅ DONE — DO NOT MODIFY
│   │   │   └── server.ts             ✅ DONE — DO NOT MODIFY
│   │   ├── utils.ts                  ← WRITE CODE (cn, formatDate, formatSalary)
│   │   └── constants.ts              ← WRITE CODE (STATUS_OPTIONS, LOCATION_TYPES, PRIORITY_OPTIONS)
│   │
│   ├── hooks/
│   │   ├── useApplications.ts        ← WRITE CODE
│   │   ├── useInterviews.ts          ← WRITE CODE
│   │   ├── useAuth.ts                ← WRITE CODE
│   │   └── useDashboardStats.ts      ← WRITE CODE
│   │
│   ├── types/
│   │   ├── application.ts            ← WRITE CODE
│   │   ├── interview.ts              ← WRITE CODE
│   │   └── user.ts                   ← WRITE CODE
│   │
│   └── proxy.ts                      ✅ DONE — DO NOT MODIFY
│
└── supabase/
    └── migrations/
        ├── 001_create_applications.sql  ← WRITE SQL
        ├── 002_create_interviews.sql    ← WRITE SQL
        ├── 003_create_status_history.sql← WRITE SQL
        └── 004_rls_policies.sql         ← WRITE SQL
```

---

## 🗄️ Supabase Database Schema

### `applications` table
```sql
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  company_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Saved'
    CHECK (status IN ('Saved','Applied','Phone Screen','Interview','Offer','Rejected')),
  date_applied DATE,
  job_url TEXT,
  salary_min INTEGER,
  salary_max INTEGER,
  location TEXT,
  location_type TEXT CHECK (location_type IN ('Remote','Hybrid','On-site')),
  contact_name TEXT,
  contact_email TEXT,
  notes TEXT,
  resume_version TEXT,
  priority TEXT DEFAULT 'Medium' CHECK (priority IN ('Low','Medium','High')),
  follow_up_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `interviews` table
```sql
CREATE TABLE interviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES applications(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  interview_date TIMESTAMPTZ NOT NULL,
  type TEXT CHECK (type IN ('Phone','Video','On-site','Technical','Panel')),
  interviewer_name TEXT,
  notes TEXT,
  outcome TEXT CHECK (outcome IN ('Pending','Passed','Failed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `status_history` table
```sql
CREATE TABLE status_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES applications(id) ON DELETE CASCADE NOT NULL,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security (RLS)
```sql
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own applications"
  ON applications FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users manage own interviews"
  ON interviews FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users view own status history"
  ON status_history FOR SELECT
  USING (
    application_id IN (
      SELECT id FROM applications WHERE user_id = auth.uid()
    )
  );
```

---

## 📦 Tech Stack & Installed Dependencies

> All packages below are already installed. Do NOT run npm install.

```json
{
  "dependencies": {
    "next": "^16.2.9",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@supabase/supabase-js": "^2.43.0",
    "@supabase/ssr": "^0.4.0",
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "recharts": "^2.12.0",
    "react-hook-form": "^7.51.0",
    "zod": "^3.23.0",
    "@hookform/resolvers": "^3.4.0",
    "date-fns": "^3.6.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.378.0"
  }
}
```

---

## ⚙️ Already Configured Supabase Files

### `src/lib/supabase/client.ts` ✅
```ts
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

### `src/lib/supabase/server.ts` ✅
```ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {}
        },
      },
    }
  )
}
```

### `src/proxy.ts` ✅
```ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const protectedPaths = ['/dashboard', '/applications', '/interviews', '/settings']
  const isProtected = protectedPaths.some(p => request.nextUrl.pathname.startsWith(p))
  const isAuthPage = ['/login', '/register'].includes(request.nextUrl.pathname)

  if (!user && isProtected)
    return NextResponse.redirect(new URL('/login', request.url))

  if (user && isAuthPage)
    return NextResponse.redirect(new URL('/dashboard', request.url))

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
```

---

## 🔐 Auth Flow

1. User visits `/` → proxy checks session → redirects to `/dashboard` if logged in, else `/login`
2. Login/Register pages are clean centered cards (no sidebar)
3. On successful auth → redirect to `/dashboard`
4. Logout clears Supabase session and redirects to `/login`
5. Proxy runs on all `/(app)/*` routes to refresh session and protect pages

---

## 📐 Page-by-Page Spec

### `/login` & `/register`
- Centered card, `max-w-md`, logo at top
- Email + password fields
- Primary blue submit button full-width
- Link to switch between login/register
- Error messages shown inline below fields

### `/dashboard`
- Greeting: "Good morning, [Name]"
- 4 stat cards in a grid: Total, Applied, Interviews, Offers
- Status distribution chart (donut using Recharts)
- Upcoming interviews list (next 7 days)
- Recent applications list (last 5)

### `/applications`
- Top bar: search input + filter dropdowns + view toggle (Table/Kanban) + "Add Application" button
- **Table view:** sortable columns, pagination (20/page), row click → detail
- **Kanban view:** 6 columns, cards show company + role + date + priority badge, drag to move status

### `/applications/[id]`
- Two-column layout: left = all fields, right = interviews + timeline
- "Edit" and "Delete" buttons in top-right
- Status badge prominent at top
- Timeline shows all status changes with timestamps

### `/interviews`
- Table of all upcoming interviews across all applications
- Columns: Application, Company, Interview Type, Date, Interviewer, Outcome
- Filter by upcoming/past

### `/settings`
- Two sections: Profile (name, email) and Security (change password)
- Export CSV button for all applications

---

## ✅ Implementation Notes

- Use **React Server Components** for data fetching where possible; client components for interactivity
- Use **`react-hook-form` + `zod`** for all form validation
- Use **`cn()`** utility (clsx + tailwind-merge) for conditional class names
- On status change in Kanban → insert a row into `status_history` automatically
- All dates formatted with `date-fns` in `MMM d, yyyy` format
- Mobile responsive: sidebar collapses to a drawer on `< md` breakpoints
- Skeleton loaders for all data-fetching states
- Toast notifications for all CRUD success/error actions

---

## 📝 Coding Order (follow this sequence)

1. `src/types/application.ts`
2. `src/types/interview.ts`
3. `src/types/user.ts`
4. `src/lib/utils.ts`
5. `src/lib/constants.ts`
6. `src/components/ui/` — all UI primitives
7. `src/components/layout/` — Sidebar, TopBar, MobileDrawer
8. `src/hooks/` — all hooks
9. `src/components/dashboard/` — StatCard, StatusChart, RecentActivity
10. `src/components/applications/` — all application components
11. `src/components/interviews/` — InterviewList, InterviewForm
12. `src/app/layout.tsx` — root layout
13. `src/app/page.tsx` — redirect logic
14. `src/app/(auth)/` — login and register pages
15. `src/app/(app)/layout.tsx` — app shell
16. `src/app/(app)/dashboard/page.tsx`
17. `src/app/(app)/applications/` — all application pages
18. `src/app/(app)/interviews/page.tsx`
19. `src/app/(app)/settings/page.tsx`
20. `supabase/migrations/` — all SQL files

---

*Hand this file to your AI agent. All setup is done — agent writes code only.*