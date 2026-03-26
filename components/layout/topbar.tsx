'use client';

import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function Topbar({ name, role }: { name: string; role: string }) {
  const router = useRouter();
  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace('/login');
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3">
      <div>
        <p className="text-sm text-slate-500">Welcome back</p>
        <p className="font-semibold">{name}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded bg-slate-100 px-2 py-1 text-xs uppercase">{role}</span>
        <button onClick={logout} className="bg-slate-900 text-white">Logout</button>
      </div>
    </header>
  );
}
