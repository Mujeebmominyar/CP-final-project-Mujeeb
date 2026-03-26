create extension if not exists pgcrypto;

create type public.app_role as enum ('admin','accountant','supervisor','viewer');
create type public.loan_status as enum ('active','closed','overdue');
create type public.payment_status as enum ('paid','unpaid');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.app_role not null default 'viewer',
  created_at timestamptz not null default now()
);

create table public.company_settings (
  id bigint primary key generated always as identity,
  company_name text not null,
  currency text not null default 'USD',
  fiscal_year_start int not null default 1 check (fiscal_year_start between 1 and 12),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.employees (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  position text not null,
  department text not null,
  base_salary numeric(14,2) not null check (base_salary >= 0),
  hire_date date not null,
  active boolean not null default true,
  phone text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.budgets (
  id uuid primary key default gen_random_uuid(),
  month int not null check (month between 1 and 12),
  year int not null check (year between 2000 and 2100),
  category text not null,
  planned_amount numeric(14,2) not null check (planned_amount >= 0),
  actual_amount numeric(14,2) not null default 0,
  notes text,
  created_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  category text not null,
  amount numeric(14,2) not null check (amount >= 0),
  description text not null,
  employee_id uuid references public.employees(id) on delete set null,
  receipt_url text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.loans (
  id uuid primary key default gen_random_uuid(),
  lender_name text not null,
  principal_amount numeric(14,2) not null,
  interest_rate numeric(6,3) not null,
  start_date date not null,
  end_date date not null,
  monthly_payment numeric(14,2) not null,
  remaining_balance numeric(14,2) not null,
  status public.loan_status not null default 'active',
  notes text,
  created_at timestamptz not null default now()
);

create table public.loan_payments (
  id uuid primary key default gen_random_uuid(),
  loan_id uuid not null references public.loans(id) on delete cascade,
  payment_date date not null,
  amount numeric(14,2) not null,
  notes text,
  created_at timestamptz not null default now()
);

create table public.salary_payments (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  pay_month int not null check (pay_month between 1 and 12),
  pay_year int not null,
  basic_salary numeric(14,2) not null,
  overtime numeric(14,2) not null default 0,
  bonus numeric(14,2) not null default 0,
  deductions numeric(14,2) not null default 0,
  net_salary numeric(14,2) generated always as (basic_salary + overtime + bonus - deductions) stored,
  paid_date date,
  status public.payment_status not null default 'unpaid',
  notes text,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create index idx_budgets_month_year on public.budgets(year, month);
create index idx_expenses_date on public.expenses(date);
create index idx_salary_period on public.salary_payments(pay_year, pay_month);

create or replace function public.current_role() returns public.app_role language sql stable as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.set_created_by() returns trigger language plpgsql as $$
begin
  if new.created_by is null then new.created_by := auth.uid(); end if;
  return new;
end;
$$;

create trigger trg_expenses_created_by before insert on public.expenses for each row execute function public.set_created_by();
create trigger trg_activity_created_by before insert on public.activity_logs for each row execute function public.set_created_by();

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), 'viewer')
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.company_settings enable row level security;
alter table public.employees enable row level security;
alter table public.budgets enable row level security;
alter table public.expenses enable row level security;
alter table public.loans enable row level security;
alter table public.loan_payments enable row level security;
alter table public.salary_payments enable row level security;
alter table public.activity_logs enable row level security;

create policy "all auth can read own profile" on public.profiles for select to authenticated using (true);
create policy "admin can manage profiles" on public.profiles for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

create policy "settings read" on public.company_settings for select to authenticated using (true);
create policy "settings admin write" on public.company_settings for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

create policy "employees read" on public.employees for select to authenticated using (true);
create policy "employees write" on public.employees for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "budgets read" on public.budgets for select to authenticated using (true);
create policy "budgets write" on public.budgets for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "expenses read" on public.expenses for select to authenticated using (true);
create policy "expenses write" on public.expenses for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "loans read" on public.loans for select to authenticated using (true);
create policy "loans write" on public.loans for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "loan payments read" on public.loan_payments for select to authenticated using (true);
create policy "loan payments write" on public.loan_payments for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "salary read restricted" on public.salary_payments for select to authenticated using (public.current_role() in ('admin','accountant'));
create policy "salary write restricted" on public.salary_payments for all to authenticated using (public.current_role() in ('admin','accountant')) with check (public.current_role() in ('admin','accountant'));

create policy "activity read" on public.activity_logs for select to authenticated using (true);
create policy "activity write" on public.activity_logs for insert to authenticated with check (true);

insert into public.company_settings (company_name, currency, fiscal_year_start) values ('Acme Mining Ltd', 'USD', 1);

insert into storage.buckets (id, name, public) values ('receipts', 'receipts', true) on conflict (id) do nothing;
create policy "authenticated upload receipts" on storage.objects for insert to authenticated with check (bucket_id = 'receipts');
create policy "authenticated view receipts" on storage.objects for select to authenticated using (bucket_id = 'receipts');
