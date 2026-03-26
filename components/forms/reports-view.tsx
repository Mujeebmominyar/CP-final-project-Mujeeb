'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toCSV } from '@/lib/utils';

export function ReportsView() {
  const [from,setFrom]=useState(''); const [to,setTo]=useState(''); const [rows,setRows]=useState<any[]>([]);
  const run = async(type:string)=>{const s=createClient(); if(type==='expenses'){let q=s.from('expenses').select('*'); if(from) q=q.gte('date',from); if(to) q=q.lte('date',to); const {data}=await q; setRows(data??[]);} if(type==='budgets'){const {data}=await s.from('budgets').select('*');setRows(data??[]);} if(type==='loans'){const {data}=await s.from('loans').select('*');setRows(data??[]);} if(type==='salaries'){const {data}=await s.from('salary_payments').select('*');setRows(data??[]);} };
  const exportCsv=()=>{const csv=toCSV(rows);const blob=new Blob([csv],{type:'text/csv'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='report.csv';a.click();URL.revokeObjectURL(url);};
  return <div className='space-y-4'><div className='flex flex-wrap gap-2 rounded border bg-white p-4'><input type='date' value={from} onChange={e=>setFrom(e.target.value)}/><input type='date' value={to} onChange={e=>setTo(e.target.value)}/><button className='border' onClick={()=>run('budgets')}>Budget vs Actual</button><button className='border' onClick={()=>run('expenses')}>Expense Summary</button><button className='border' onClick={()=>run('loans')}>Loan Summary</button><button className='border' onClick={()=>run('salaries')}>Salary Summary</button><button className='bg-brand text-white' onClick={exportCsv}>Export CSV</button></div>
  <div className='rounded border bg-white p-4 text-sm'><p>{rows.length} rows</p><pre className='overflow-auto text-xs'>{JSON.stringify(rows.slice(0,20),null,2)}</pre></div></div>;
}
