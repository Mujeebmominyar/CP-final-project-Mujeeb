'use client';

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { UserRole } from '@/types/database';
import { toCSV } from '@/lib/utils';

type Budget = { id: string; month: number; year: number; category: string; planned_amount: number; actual_amount: number; notes: string | null };

export function BudgetsManager({ role }: { role: UserRole }) {
  const canEdit = ['admin', 'accountant'].includes(role);
  const [rows, setRows] = useState<Budget[]>([]);
  const [form, setForm] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear(), category: 'fuel', planned_amount: 0, actual_amount: 0, notes: '' });

  const load = async () => {
    const supabase = createClient();
    const { data } = await supabase.from('budgets').select('*').order('year', { ascending: false });
    setRows((data as Budget[]) ?? []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    const supabase = createClient();
    await supabase.from('budgets').insert(form);
    setForm({ ...form, planned_amount: 0, actual_amount: 0, notes: '' });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete budget record?')) return;
    const supabase = createClient();
    await supabase.from('budgets').delete().eq('id', id);
    load();
  };

  const download = () => {
    const csv = toCSV(rows);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'budgets.csv'; a.click(); URL.revokeObjectURL(url);
  };

  const varianceTotal = useMemo(() => rows.reduce((sum, r) => sum + (r.planned_amount - r.actual_amount), 0), [rows]);

  return <div className="space-y-4">
    {canEdit && <div className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-6">
      <input type="number" value={form.month} onChange={(e) => setForm({ ...form, month: +e.target.value })} placeholder="Month" />
      <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: +e.target.value })} placeholder="Year" />
      <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" />
      <input type="number" value={form.planned_amount} onChange={(e) => setForm({ ...form, planned_amount: +e.target.value })} placeholder="Planned" />
      <input type="number" value={form.actual_amount} onChange={(e) => setForm({ ...form, actual_amount: +e.target.value })} placeholder="Actual" />
      <button onClick={save} className="bg-brand text-white">Add</button>
    </div>}
    <div className="flex justify-between"><p className="text-sm">Total variance: {varianceTotal.toFixed(2)}</p><button onClick={download} className="border">Export CSV</button></div>
    <div className="overflow-auto rounded-lg border bg-white">
      <table className="min-w-full text-sm"><thead className="bg-slate-100"><tr><th className="p-2">Period</th><th>Category</th><th>Planned</th><th>Actual</th><th>Variance</th>{canEdit && <th/>}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className="border-t"><td className="p-2">{r.month}/{r.year}</td><td>{r.category}</td><td>{r.planned_amount}</td><td>{r.actual_amount}</td><td className={r.actual_amount > r.planned_amount ? 'text-red-600' : ''}>{(r.planned_amount-r.actual_amount).toFixed(2)}</td>{canEdit && <td><button onClick={() => remove(r.id)} className="text-red-600">Delete</button></td>}</tr>)}</tbody></table>
    </div>
  </div>;
}
