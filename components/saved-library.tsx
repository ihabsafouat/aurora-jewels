"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Trash2 } from "lucide-react";
import type { JewelryGuide } from "@/lib/aurora";
import { useSavedSlugs } from "@/components/reader-tools";

const storageKey="aurora-saved-guides";
type SavedGuide=Pick<JewelryGuide,"slug"|"title"|"dek"|"image"|"imageAlt"|"readTime"|"primaryKeyword">;
export function SavedLibrary({guides}:{guides:SavedGuide[]}){
  const saved=useSavedSlugs();
  const items=guides.filter((guide)=>saved.includes(guide.slug));
  function remove(slug:string){const next=saved.filter((item)=>item!==slug);localStorage.setItem(storageKey,JSON.stringify(next));window.dispatchEvent(new Event("aurora-saves-change"));}
  if(!items.length)return <div className="empty-state saved-empty"><Bookmark size={32}/><h2>Your saved library is empty.</h2><p>Save any guide while reading and it will appear here on this device.</p><Link href="/guides">Browse the guide library</Link></div>;
  return <div className="saved-grid">{items.map((guide)=><article key={guide.slug}><Link href={`/guide/${guide.slug}`}><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900}/><small>{guide.primaryKeyword}</small><h2>{guide.title}</h2><p>{guide.dek}</p><b>{guide.readTime} · Continue reading →</b></Link><button onClick={()=>remove(guide.slug)}><Trash2 size={16}/> Remove</button></article>)}</div>;
}
