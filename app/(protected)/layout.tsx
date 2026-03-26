import { getCurrentUserProfile } from '@/lib/auth';
import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getCurrentUserProfile();

  return (
    <div className="flex min-h-screen">
      <Sidebar role={profile?.role ?? 'viewer'} />
      <div className="flex-1">
        <Topbar name={profile?.full_name ?? 'User'} role={profile?.role ?? 'viewer'} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
