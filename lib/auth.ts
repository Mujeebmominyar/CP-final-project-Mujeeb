import { createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { UserRole } from '@/types/database';

export async function getCurrentUserProfile() {
  const supabase = await createServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  return { user, profile };
}

export async function requireRole(allowed: UserRole[]) {
  const { profile } = await getCurrentUserProfile();
  if (!profile || !allowed.includes(profile.role)) redirect('/dashboard');
  return profile;
}
