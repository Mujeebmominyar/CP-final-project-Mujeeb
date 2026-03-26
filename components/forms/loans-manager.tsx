'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { UserRole } from '@/types/database';

export function LoansManager({ role }: { role: UserRole }) {
  const canEdit = ['admin','accountant'].includes(role);
  const [rows,setRows]=useState<any[]>([]); const [payments,setPayments]=useState<any[]>([]);
  const [form,setForm]=useState({lender_name:'',principal_amount:0,interest_rate:0,start_date:'',end_date:'',monthly_payment:0,remaining_balance:0,status:'active',notes:''});
  const [pay,setPay]=useState({loan_id:'',payment_date:new Date().toISOString().slice(0,10),amount:0,notes:''});
  const load = async()=>{const s=createClient(); const [{data:l},{data:p}] = await Promise.all([s.from('loans').select('*').order('created_at',{ascending:false}),s.from('loan_payments').select('*').order('payment_date',{ascending:false})]); setRows(l??[]); setPayments(p??[]);};
  useEffect(()=>{load();},[]);
  const save = async()=>{const s=createClient(); await s.from('loans').insert(form); load();};
  const addPayment = async()=>{const s=createClient(); await s.from('loan_payments').insert(pay); load();};
  return <div className="space-y-4">
    {canEdit && <div className="grid gap-2 rounded border bg-white p-4 md:grid-cols-5"><input placeholder="Lender" value={form.lender_name} onChange={e=>setForm({...form,lender_name:e.target.value})}/><input type="number" placeholder="Principal" value={form.principal_amount} onChange={e=>setForm({...form,principal_amount:+e.target.value})}/><input type="number" placeholder="Interest %" value={form.interest_rate} onChange={e=>setForm({...form,interest_rate:+e.target.value})}/><input type="date" value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})}/><input type="date" value={form.end_date} onChange={e=>setForm({...form,end_date:e.target.value})}/><input type="number" placeholder="Monthly" value={form.monthly_payment} onChange={e=>setForm({...form,monthly_payment:+e.target.value})}/><input type="number" placeholder="Remaining" value={form.remaining_balance} onChange={e=>setForm({...form,remaining_balance:+e.target.value})}/><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>active</option><option>closed</option><option>overdue</option></select><input className="md:col-span-2" placeholder="Notes" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/><button onClick={save} className="bg-brand text-white">Add loan</button></div>}
    <table className="min-w-full rounded border bg-white text-sm"><thead><tr className="bg-slate-100"><th className="p-2">Lender</th><th>Principal</th><th>Remaining</th><th>Status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-t"><td className="p-2">{r.lender_name}</td><td>{r.principal_amount}</td><td>{r.remaining_balance}</td><td className={r.status==='overdue'?'text-red-600 font-semibold':''}>{r.status}</td></tr>)}</tbody></table>
    {canEdit && <div className="grid gap-2 rounded border bg-white p-4 md:grid-cols-4"><select value={pay.loan_id} onChange={e=>setPay({...pay,loan_id:e.target.value})}><option value="">Loan</option>{rows.map(r=><option key={r.id} value={r.id}>{r.lender_name}</option>)}</select><input type="date" value={pay.payment_date} onChange={e=>setPay({...pay,payment_date:e.target.value})}/><input type="number" value={pay.amount} onChange={e=>setPay({...pay,amount:+e.target.value})} placeholder="Amount"/><button onClick={addPayment} className="bg-slate-800 text-white">Add payment</button></div>}
    <table className="min-w-full rounded border bg-white text-sm"><thead><tr className="bg-slate-100"><th className="p-2">Date</th><th>Loan ID</th><th>Amount</th><th>Notes</th></tr></thead><tbody>{payments.map(p=><tr key={p.id} className="border-t"><td className="p-2">{p.payment_date}</td><td>{p.loan_id}</td><td>{p.amount}</td><td>{p.notes}</td></tr>)}</tbody></table>
  </div>;
}
