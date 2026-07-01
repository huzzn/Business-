# Compliance Tracker

Internal web app for a 2-person business that helps Massachusetts daycares stay current on every license, certification, background check, and inspection they're legally required to maintain.

This is an **internal tool** — only the two owners log in. There is no client-facing portal, no signup, no payments. You land on the Dashboard after login.

## Tech Stack

- **Next.js 14+** (App Router) with TypeScript
- **Tailwind CSS**
- **Supabase** (Postgres + Auth) via `@supabase/supabase-js` and `@supabase/ssr`
- **lucide-react** icons, **Inter** font

## Setup

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com), create a new project, and grab your credentials from **Project Settings → API**.

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and paste your keys:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

### 3. Run the database migration

In the Supabase dashboard, open the **SQL Editor**, paste the contents of
[`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), and run it.
This creates the `clients`, `employees`, and `obligations` tables, all enums, indexes,
and Row Level Security policies (any authenticated user has full CRUD; both owners share all data).

### 4. (Optional) Load sample data

To populate the app with a few clients, employees, and obligations for testing, paste
[`supabase/seed.sql`](supabase/seed.sql) into the SQL Editor and run it **after** the migration.
The sample obligations are dated relative to today so you'll see a realistic mix of
Overdue / Due Soon / Active / Renewed statuses.

### 5. Create the two users

There is no signup flow. Create both owner accounts manually in Supabase:

1. Go to **Authentication → Users → Add user**.
2. Enter an email and password for owner #1, and check **Auto Confirm User**.
3. Repeat for owner #2.

Both users see and edit the same shared data.

### 6. Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to `/login`.
Sign in with one of the accounts you created and you'll land on the Dashboard.

## How status is computed

Obligation status is **computed live in the app**, never stored — except a manual
"Renewed" override. The rule (`src/lib/status.ts`):

1. If `status_override === 'Renewed'` → **Renewed** (grey)
2. Else if `expiration_date` is in the past → **Overdue** (red)
3. Else if `expiration_date` is within 60 days → **Due Soon** (amber)
4. Else → **Active** (green)

This keeps the dashboard accurate without a cron job or stale rows. Use the renew
toggle (the check icon) on any obligation row to mark/unmark it Renewed.

## Pages

- **Dashboard** — stat cards + a dense "Action Needed" board of every Overdue / Due Soon obligation across all clients.
- **Clients** — table of all clients; click a row for the detail page.
- **Client Detail** — inline-editable header, a Compliance Map grouped by category, and an expandable Employees section. The most important screen.
- **Obligations** — global table with filters (status, category, client, days-until-expiration range) and sortable columns.
- **Employees** — global roster with client, role, obligation count, and next expiration.
- **Settings** — email/password management and a reference list of obligation categories.

## Deployment

Compatible with Vercel. Add the two `NEXT_PUBLIC_SUPABASE_*` environment variables in the
Vercel project settings, then deploy.
