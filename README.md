# Mining Company Management MVP (Next.js + Supabase)

Production-oriented MVP for small mining companies to manage budgets, expenses, loans, employees, payroll, and reports with role-based access control.

## 1) File Tree Plan

```txt
app/
  (protected)/
    dashboard/
    budgets/
    expenses/
    loans/
    employees/
      [id]/
    salaries/
    reports/
    settings/
    users/
  api/users/
  auth/callback/
  login/
  forgot-password/
lib/
  supabase/
  auth.ts
  utils.ts
components/
  layout/
  forms/
  ui/
supabase/
  migrations/
  seed/
```

## 2) Features

- Supabase email/password auth, login/logout, password reset.
- Protected routes using middleware.
- Role-based app behavior (`admin`, `accountant`, `supervisor`, `viewer`).
- CRUD modules for budgets, expenses, loans + payments, employees, salaries.
- Dashboard KPIs + alerts + recent activity.
- Reports filters and CSV export.
- Receipt upload with Supabase Storage bucket `receipts`.
- Admin user management page (`/users`) backed by server-side API using service role key.
- SQL migration with schema, constraints, indexes, triggers, RLS policies.

## 3) Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env:
   ```bash
   cp .env.example .env.local
   ```
3. Create a Supabase project.
4. In Supabase SQL editor, run migration file:
   - `supabase/migrations/202603260001_init.sql`
5. Create first auth user from Supabase Auth dashboard.
6. Make first user admin:
   ```sql
   update public.profiles set role = 'admin' where email = 'your-admin-email@example.com';
   ```
7. Optional sample seed:
   - Run `supabase/seed/seed.sql`
8. Start app:
   ```bash
   npm run dev
   ```

## 4) Environment Variables

Required:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Optional (only required if you want in-app admin user creation in `/users`):
- `SUPABASE_SERVICE_ROLE_KEY`

> Never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.

## 5) Deployment (Free-first)

### Cloudflare Pages (recommended)
- Connect GitHub repository to Cloudflare Pages.
- Build command: `npm run build`
- Output directory: `.next`
- Add environment variables in Pages settings.
- Use Cloudflare Next.js support (`@cloudflare/next-on-pages`) if needed for your runtime constraints.

### Vercel (easy fallback)
- Import repo in Vercel.
- Set same env vars.
- Deploy.

## 6) Security Notes

- All core tables have RLS enabled.
- Salary data restricted to `admin` and `accountant`.
- User management restricted to `admin` both in UI and API.
- Service-role key used only in server route handlers.

## 7) Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## 8) MVP Simplifications

- Tables use compact inline forms for speed and maintainability.
- Basic toasts/alerts use browser defaults for now.
- Loan overdue status is manual in MVP (status field), but can be automated via cron/edge function later.
