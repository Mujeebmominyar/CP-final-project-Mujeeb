'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function SettingsManager() {
  const [data,setData]=useState({id:1,company_name:'',currency:'USD',fiscal_year_start:1});
  const load = async()=>{const s=createClient();const {data}=await s.from('company_settings').select('*').limit(1).single(); if(data) setData(data);};
  useEffect(()=>{load();},[]);
  const save = async()=>{const s=createClient();await s.from('company_settings').upsert(data); alert('Saved');};
  return <div className='max-w-xl space-y-3 rounded border bg-white p-4'><input value={data.company_name} onChange={e=>setData({...data,company_name:e.target.value})} placeholder='Company name' className='w-full'/><input value={data.currency} onChange={e=>setData({...data,currency:e.target.value})} placeholder='Currency code' className='w-full'/><input type='number' value={data.fiscal_year_start} onChange={e=>setData({...data,fiscal_year_start:+e.target.value})} placeholder='Fiscal year start month' className='w-full'/><button onClick={save} className='bg-brand text-white'>Save settings</button></div>;
}
