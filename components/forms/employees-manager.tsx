'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { UserRole } from '@/types/database';
import Link from 'next/link';

export function EmployeesManager({ role }: { role: UserRole }) {
  const canEdit = ['admin','accountant'].includes(role);
  const [rows,setRows]=useState<any[]>([]);
  const [form,setForm]=useState({full_name:'',position:'',department:'',base_salary:0,hire_date:new Date().toISOString().slice(0,10),active:true,phone:'',notes:''});
  const [showInactive,setShowInactive]=useState(false);
  const load = async()=>{const s=createClient();const {data}=await s.from('employees').select('*').order('created_at',{ascending:false});setRows(data??[]);};
  useEffect(()=>{load();},[]);
  const save=async()=>{const s=createClient();await s.from('employees').insert({...form,phone:form.phone||null,notes:form.notes||null});load();};
  const list=rows.filter(r=>showInactive?!r.active:r.active);
  return <div className="space-y-4">{canEdit && <div className="grid gap-2 rounded border bg-white p-4 md:grid-cols-4"><input placeholder="Name" value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/><input placeholder="Position" value={form.position} onChange={e=>setForm({...form,position:e.target.value})}/><input placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})}/><input type="number" placeholder="Base salary" value={form.base_salary} onChange={e=>setForm({...form,base_salary:+e.target.value})}/><input type="date" value={form.hire_date} onChange={e=>setForm({...form,hire_date:e.target.value})}/><input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><select value={String(form.active)} onChange={e=>setForm({...form,active:e.target.value==='true'})}><option value="true">Active</option><option value="false">Inactive</option></select><button onClick={save} className="bg-brand text-white">Add employee</button></div>}
  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showInactive} onChange={e=>setShowInactive(e.target.checked)}/>Show inactive only</label>
  <table className="min-w-full rounded border bg-white text-sm"><thead><tr className="bg-slate-100"><th className="p-2">Name</th><th>Position</th><th>Department</th><th>Salary</th><th>Status</th><th></th></tr></thead><tbody>{list.map(r=><tr key={r.id} className="border-t"><td className="p-2">{r.full_name}</td><td>{r.position}</td><td>{r.department}</td><td>{r.base_salary}</td><td>{r.active?'Active':'Inactive'}</td><td><Link href={`/employees/${r.id}`} className="text-brand">View</Link></td></tr>)}</tbody></table></div>;
}
