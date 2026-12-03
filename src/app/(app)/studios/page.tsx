'use client';
import { useEffect,useState } from 'react';
import Link from 'next/link';
import { api,errorMessage,type PageMeta } from '@/lib/api';
import type { StudioInvitation } from '@/lib/studios';
import { RequirePermission } from '@/components/guard';
import { Card,Notice,Spinner,inputClass,primaryButton,secondaryButton } from '@/components/ui';

export default function StudiosPage() {
  const [items,setItems]=useState<StudioInvitation[]>([]);
  const [plan,setPlan]=useState('');const [search,setSearch]=useState('');const [query,setQuery]=useState('');
  const [page,setPage]=useState(1);const [meta,setMeta]=useState<PageMeta|null>(null);
  const [loading,setLoading]=useState(true);const [error,setError]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>{setQuery(search);setPage(1);},300);return()=>clearTimeout(timer);},[search]);
  useEffect(()=>{let active=true;setLoading(true);setError('');api<StudioInvitation[]>('/admin/studios',{query:{plan,search:query,page,limit:20}}).then(result=>{if(active){setItems(result.data);setMeta(result.meta??null);}}).catch(reason=>active&&setError(errorMessage(reason))).finally(()=>active&&setLoading(false));return()=>{active=false;};},[plan,query,page]);
  return <RequirePermission permission="invitations.view"><div className="space-y-6 pt-12 md:pt-0"><div><h1 className="font-playfair text-3xl font-bold">Invitation Studios</h1><p className="mt-2 text-sm text-gray-500">Free, Basic, Standard and Premium invitations, customers and guest replies.</p></div>
    <div className="flex flex-wrap gap-3"><input aria-label="Search studio invitations" placeholder="Search couple, customer or venue" value={search} onChange={e=>setSearch(e.target.value)} className={`${inputClass} max-w-md`}/><select aria-label="Invitation plan" value={plan} onChange={e=>{setPlan(e.target.value);setPage(1);}} className={`${inputClass} max-w-48`}><option value="">All plans</option>{['free','basic','standard','premium'].map(p=><option key={p} value={p}>{p[0].toUpperCase()+p.slice(1)}</option>)}</select></div>
    {error&&<Notice tone="error">{error}</Notice>}{loading?<Spinner/>:<Card><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr>{['Invitation','Plan','Customer','Status','Guests',''].map((s,i)=><th key={i} className="p-4">{s}</th>)}</tr></thead><tbody>{items.map(item=><tr className="border-t" key={`${item.plan}:${item.id}`}><td className="p-4"><Link className="font-semibold text-[#8a672f]" href={`/studios/${item.plan}/${item.id}`}>{item.brideName||'Draft'} &amp; {item.groomName||'Invitation'}</Link><p className="mt-1 text-xs text-gray-500">{item.weddingDate||'Date not set'} · {item.venueName||'Venue not set'}</p></td><td className="p-4 capitalize">{item.plan}</td><td className="p-4"><Link className="underline" href={`/customers/${item.customerId}`}>{item.customerName.trim()||item.email}</Link><p className="mt-1 text-xs text-gray-500">{item.email}</p></td><td className="p-4">{item.blocked?'Blocked':item.published?'Published':'Draft'}{item.published&&item.hasChanges&&<p className="text-xs text-amber-700">Unpublished changes</p>}</td><td className="p-4">{item.guestCount}<p className="text-xs text-gray-500">{item.attendingCount} attending parties</p></td><td className="p-4"><Link className={primaryButton} href={`/studios/${item.plan}/${item.id}`}>Manage</Link></td></tr>)}{!items.length&&<tr><td colSpan={6} className="p-10 text-center text-gray-500">No studio invitations found.</td></tr>}</tbody></table></div></Card>}
    {meta&&meta.totalPages>1&&<div className="flex items-center gap-4"><button className={secondaryButton} disabled={page===1} onClick={()=>setPage(page-1)}>Previous</button><span>{page} / {meta.totalPages}</span><button className={secondaryButton} disabled={page>=meta.totalPages} onClick={()=>setPage(page+1)}>Next</button></div>}
  </div></RequirePermission>;
}
