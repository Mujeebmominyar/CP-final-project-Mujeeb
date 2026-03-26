import { createServerClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export default async function EmployeeDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerClient();
  const { data } = await supabase.from('employees').select('*').eq('id', id).single();
  if (!data) notFound();

  return (
    <div className="space-y-2 rounded-lg border bg-white p-6">
      <h2 className="text-xl font-bold">{data.full_name}</h2>
      <p>Position: {data.position}</p>
      <p>Department: {data.department}</p>
      <p>Base salary: {data.base_salary}</p>
      <p>Hire date: {data.hire_date}</p>
      <p>Phone: {data.phone ?? 'N/A'}</p>
      <p>Notes: {data.notes ?? 'N/A'}</p>
    </div>
  );
}
