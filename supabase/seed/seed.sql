-- Run after creating at least one auth user.
insert into public.employees (full_name, position, department, base_salary, hire_date, active, phone)
values
('John Kato','Site Engineer','Operations',3200,'2024-01-10',true,'+1-555-0001'),
('Amina Noor','Accountant','Finance',2800,'2023-05-12',true,'+1-555-0002')
on conflict do nothing;

insert into public.budgets (month, year, category, planned_amount, actual_amount, notes)
values
(3, 2026, 'fuel', 12000, 13400, 'High usage due to transport'),
(3, 2026, 'maintenance', 8000, 7000, 'Within limit')
on conflict do nothing;

insert into public.loans (lender_name, principal_amount, interest_rate, start_date, end_date, monthly_payment, remaining_balance, status, notes)
values
('First Industrial Bank', 150000, 8.5, '2025-01-01', '2029-12-01', 3500, 122000, 'active', 'Equipment expansion')
on conflict do nothing;
