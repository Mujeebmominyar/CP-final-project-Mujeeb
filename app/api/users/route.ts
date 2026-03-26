import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { createServerClient } from '@/lib/supabase/server';
import { UserRole } from '@/types/database';

async function ensureAdmin() {
  const supabase = await createServerClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return false;
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userData.user.id).single();
  return profile?.role === 'admin';
}

export async function GET() {
  if (!(await ensureAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const supabase = await createServerClient();
  const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  if (!(await ensureAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { email, password, fullName, role } = await req.json();
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: fullName } });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await admin.from('profiles').upsert({ id: data.user.id, email, full_name: fullName, role: role as UserRole });
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  if (!(await ensureAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { id, role } = await req.json();
  const admin = createAdminClient();
  const { error } = await admin.from('profiles').update({ role: role as UserRole }).eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
