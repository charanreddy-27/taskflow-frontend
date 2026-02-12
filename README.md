# TaskFlow — Frontend

A modern task management application built with **Next.js**, **Redux Toolkit**, **Tailwind CSS**, and **Supabase Auth**.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Authentication:** Supabase Auth (via `@supabase/ssr`)
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## Prerequisites

- Node.js v18 or higher
- A Supabase project ([supabase.com](https://supabase.com))
- The backend server running (see [Backend Repository](https://github.com/<your-username>/taskmanager-backend))

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/taskmanager-frontend.git
cd taskmanager-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example env file and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Set up Supabase database

Go to your Supabase Dashboard → **SQL Editor** and run the following SQL to create the required tables, triggers, and RLS policies:

```sql
-- ============================================
-- PROFILES TABLE
-- ============================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Auto-create profile on sign-up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- CATEGORIES TABLE
-- ============================================
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  color TEXT DEFAULT '#6B7280',
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- TASKS TABLE
-- ============================================
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'todo'
    CHECK (status IN ('todo', 'in_progress', 'done')),
  priority TEXT NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  due_date TIMESTAMPTZ,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_tasks_user_id ON tasks USING btree (user_id);
CREATE INDEX idx_tasks_status ON tasks USING btree (status);
CREATE INDEX idx_tasks_due_date ON tasks USING btree (due_date);
CREATE INDEX idx_categories_user_id ON categories USING btree (user_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

-- Tasks
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "Users can create own tasks"
  ON tasks FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- Categories
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own categories"
  ON categories FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
```

### 5. Start the development server

```bash
npm run dev
```

The app will start at [http://localhost:3000](http://localhost:3000).

> **Important:** Make sure the backend server is also running on `http://localhost:5000`.

## Pages

| Route | Description | Access |
|-------|-------------|--------|
| `/` | Landing page with features overview | Public |
| `/login` | Sign in form | Public |
| `/register` | Sign up form | Public |
| `/dashboard` | Task list with stats, filters, and search | Protected |
| `/tasks/new` | Create a new task | Protected |
| `/tasks/[id]` | Edit an existing task | Protected |

## Features

- **Authentication:** Sign up / Sign in with email & password via Supabase Auth
- **Protected Routes:** Server-side auth check in layout — unauthenticated users are redirected to `/login`
- **Task CRUD:** Create, read, update, and delete tasks
- **Status Management:** Toggle between To Do → In Progress → Done
- **Priority Levels:** Low, Medium, High, Urgent with color-coded badges
- **Categories:** Organize tasks into custom categories
- **Filters & Search:** Filter tasks by status, priority, or search by title
- **Dashboard Stats:** Visual summary cards showing task counts by status
- **Responsive Design:** Mobile-friendly layout with Tailwind CSS

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx                 # Root layout (StoreProvider, Navbar, Toaster)
│   ├── page.tsx                   # Landing page
│   ├── (auth)/
│   │   ├── login/page.tsx         # Sign in
│   │   └── register/page.tsx      # Sign up
│   ├── (protected)/
│   │   ├── layout.tsx             # Auth guard (redirect to /login if unauthenticated)
│   │   ├── dashboard/page.tsx     # Task list + stats
│   │   └── tasks/
│   │       ├── new/page.tsx       # Create task
│   │       └── [id]/page.tsx      # Edit task
│   └── globals.css
├── components/
│   ├── StoreProvider.tsx          # Redux Provider wrapper
│   ├── AuthListener.tsx           # Auth state change listener
│   ├── Navbar.tsx                 # Navigation bar
│   ├── TaskCard.tsx               # Task card component
│   ├── TaskForm.tsx               # Task creation/edit form
│   ├── TaskFilters.tsx            # Filter controls
│   └── StatsCards.tsx             # Dashboard statistics
├── lib/
│   ├── store.ts                   # Redux store (makeStore pattern)
│   ├── hooks.ts                   # Typed Redux hooks
│   ├── api.ts                     # API client for Express backend
│   ├── types.ts                   # TypeScript interfaces
│   ├── features/
│   │   ├── auth/authSlice.ts      # Auth state & thunks
│   │   ├── tasks/tasksSlice.ts    # Tasks state & thunks
│   │   └── categories/categoriesSlice.ts
│   └── supabase/
│       ├── client.ts              # Browser Supabase client
│       ├── server.ts              # Server Supabase client
│       └── middleware.ts          # Session refresh logic
├── middleware.ts                   # Next.js middleware (session refresh)
├── .env.local.example
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## Architecture

```
┌─────────────────┐     Supabase Auth     ┌──────────────┐
│   Next.js App   │◄────────────────────►│   Supabase   │
│   (Frontend)    │   signUp/signIn       │   Auth + DB  │
│                 │                        └──────────────┘
│   Redux Store   │                              ▲
│   - authSlice   │                              │ RLS
│   - tasksSlice  │     Bearer JWT          ┌────┴─────────┐
│   - catSlice    │──────────────────────►│  Express.js  │
└─────────────────┘   GET/POST/PUT/DEL     │  (Backend)   │
                                           └──────────────┘
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

ISC
