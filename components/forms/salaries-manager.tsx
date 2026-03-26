'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { UserRole } from '@/types/database';

export function SalariesManager({ role }: { role: UserRole }) {
  const canEdit = ['admin','accountant'].includes(role);
  const [rows,setRows]=useState<any[]>([]); const [employees,setEmployees]=useState<any[]>([]);
  const [month,setMonth]=useState(new Date().getMonth()+1); const [year,setYear]=useState(new Date().getFullYear());
  const [f,setF]=useState({employee_id:'',pay_month:new Date().getMonth()+1,pay_year:new Date().getFullYear(),basic_salary:0,overtime:0,bonus:0,deductions:0,paid_date:'',status:'unpaid',notes:''});
  const load = async()=>{const s=createClient(); const [{data:r},{data:e}] = await Promise.all([s.from('salary_payments').select('*').order('created_at',{ascending:false}),s.from('employees').select('id,full_name').eq('active',true)]); setRows(r??[]); setEmployees(e??[]);};
  useEffect(()=>{load();},[]);
  const net = f.basic_salary+f.overtime+f.bonus-f.deductions;
  const save = async()=>{const s=createClient(); await s.from('salary_payments').insert({...f,net_salary:net,paid_date:f.paid_date||null,notes:f.notes||null}); load();};
  const mark = async(id:string,status:'paid'|'unpaid')=>{const s=createClient();await s.from('salary_payments').update({status,paid_date:status==='paid'?new Date().toISOString().slice(0,10):null}).eq('id',id);load();};
  const filtered = rows.filter(r=>r.pay_month===month && r.pay_year===year);
  const total = filtered.reduce((a,b)=>a+b.net_salary,0);
  return <div className='space-y-4'>{canEdit && <div className='grid gap-2 rounded border bg-white p-4 md:grid-cols-5'><select value={f.employee_id} onChange={e=>setF({...f,employee_id:e.target.value})}><option value=''>Employee</option>{employees.map(e=><option value={e.id} key={e.id}>{e.full_name}</option>)}</select><input type='number' value={f.pay_month} onChange={e=>setF({...f,pay_month:+e.target.value})} placeholder='Month'/><input type='number' value={f.pay_year} onChange={e=>setF({...f,pay_year:+e.target.value})} placeholder='Year'/><input type='number' value={f.basic_salary} onChange={e=>setF({...f,basic_salary:+e.target.value})} placeholder='Basic'/><input type='number' value={f.overtime} onChange={e=>setF({...f,overtime:+e.target.value})} placeholder='Overtime'/><input type='number' value={f.bonus} onChange={e=>setF({...f,bonus:+e.target.value})} placeholder='Bonus'/><input type='number' value={f.deductions} onChange={e=>setF({...f,deductions:+e.target.value})} placeholder='Deductions'/><select value={f.status} onChange={e=>setF({...f,status:e.target.value})}><option>unpaid</option><option>paid</option></select><div className='text-sm self-center'>Net: {net.toFixed(2)}</div><button onClick={save} className='bg-brand text-white'>Add</button></div>}
  <div className='flex gap-2'><input type='number' value={month} onChange={e=>setMonth(+e.target.value)}/><input type='number' value={year} onChange={e=>setYear(+e.target.value)}/><p className='text-sm'>Total payroll: {total.toFixed(2)}</p></div>
  <table className='min-w-full rounded border bg-white text-sm'><thead><tr className='bg-slate-100'><th className='p-2'>Employee</th><th>Period</th><th>Net</th><th>Status</th>{canEdit && <th/>}</tr></thead><tbody>{filtered.map(r=><tr key={r.id} className='border-t'><td className='p-2'>{r.employee_id}</td><td>{r.pay_month}/{r.pay_year}</td><td>{r.net_salary}</td><td>{r.status}</td>{canEdit && <td><button onClick={()=>mark(r.id,r.status==='paid'?'unpaid':'paid')} className='text-brand'>Toggle paid</button></td>}</tr>)}</tbody></table></div>;
}
