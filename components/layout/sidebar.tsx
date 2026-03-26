'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types/database';

const nav = [
  { href: '/dashboard', label: 'Dashboard', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/budgets', label: 'Budgets', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/expenses', label: 'Expenses', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/loans', label: 'Loans', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/employees', label: 'Employees', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/salaries', label: 'Salaries', roles: ['admin', 'accountant'] },
  { href: '/reports', label: 'Reports', roles: ['admin', 'accountant', 'supervisor', 'viewer'] },
  { href: '/settings', label: 'Settings', roles: ['admin'] },
  { href: '/users', label: 'Users', roles: ['admin'] }
] as const;

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  return (
    <aside className="w-64 border-r bg-white p-4">
      <h1 className="mb-6 text-xl font-bold text-brand">MineOps</h1>
      <nav className="space-y-1">
        {nav.filter((n) => n.roles.includes(role)).map((item) => (
          <Link key={item.href} href={item.href} className={cn('block rounded px-3 py-2 text-sm', pathname.startsWith(item.href) ? 'bg-brand text-white' : 'hover:bg-slate-100')}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
