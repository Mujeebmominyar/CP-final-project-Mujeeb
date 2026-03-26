'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { UserRole } from '@/types/database';

const categories = ['fuel','maintenance','transport','equipment','site supplies','admin','wages','other'];

export function ExpensesManager({ role }: { role: UserRole }) {
  const canEdit = ['admin','accountant'].includes(role);
  const [rows,setRows]=useState<any[]>([]);
  const [q,setQ]=useState('');
  const [form,setForm]=useState({date:new Date().toISOString().slice(0,10),category:'fuel',amount:0,description:'',employee_id:'',receipt_url:''});

  const load = async()=>{const s=createClient();const {data}=await s.from('expenses').select('*').order('date',{ascending:false});setRows(data??[]);};
  useEffect(()=>{load();},[]);
  const save = async()=>{const s=createClient();await s.from('expenses').insert({...form,employee_id:form.employee_id||null,receipt_url:form.receipt_url||null});setForm({...form,amount:0,description:'',employee_id:'',receipt_url:''});load();};
  const del = async(id:string)=>{if(!confirm('Delete expense?')) return;const s=createClient();await s.from('expenses').delete().eq('id',id);load();};
  const upload = async (file: File) => {const s=createClient(); const path=`receipts/${Date.now()}-${file.name}`; await s.storage.from('receipts').upload(path,file); const {data}=s.storage.from('receipts').getPublicUrl(path); setForm((f)=>({...f,receipt_url:data.publicUrl}));};

  const filtered=rows.filter(r=>`${r.description} ${r.category}`.toLowerCase().includes(q.toLowerCase()));
  const total=filtered.reduce((a,b)=>a+b.amount,0);

  return <div className="space-y-4">{canEdit && <div className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-7">
    <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
    <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select>
    <input type="number" value={form.amount} onChange={e=>setForm({...form,amount:+e.target.value})} placeholder="Amount"/>
    <input value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description"/>
    <input value={form.employee_id} onChange={e=>setForm({...form,employee_id:e.target.value})} placeholder="Employee ID optional"/>
    <input type="file" onChange={e=>e.target.files?.[0] && upload(e.target.files[0])}/>
    <button onClick={save} className="bg-brand text-white">Add</button>
  </div>}
  <div className="flex gap-2"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search"/><p className="text-sm">Total: {total.toFixed(2)}</p></div>
  <table className="min-w-full overflow-auto rounded border bg-white text-sm"><thead><tr className="bg-slate-100"><th className="p-2">Date</th><th>Category</th><th>Amount</th><th>Description</th><th>Receipt</th>{canEdit&&<th/>}</tr></thead><tbody>{filtered.map(r=><tr key={r.id} className="border-t"><td className="p-2">{r.date}</td><td>{r.category}</td><td>{r.amount}</td><td>{r.description}</td><td>{r.receipt_url?<a className="text-brand" href={r.receipt_url} target="_blank">View</a>:'-'}</td>{canEdit&&<td><button className="text-red-600" onClick={()=>del(r.id)}>Delete</button></td>}</tr>)}</tbody></table>
  </div>;
}
