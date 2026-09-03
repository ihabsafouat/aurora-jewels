"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { JewelryGuide } from "@/lib/aurora";

type CardGuide = Pick<JewelryGuide,"slug"|"title"|"dek"|"image"|"imageAlt"|"readTime"|"primaryKeyword"|"secondaryKeywords"|"categoryPath">;
export function GuideLibrary({ guides }: { guides:CardGuide[] }) {
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("all");
  const filters=["all","nail","necklace","ring","metal","earring","birthstone"];
  const results=useMemo(()=>guides.filter((guide)=>{
    const haystack=[guide.title,guide.dek,guide.primaryKeyword,...guide.secondaryKeywords].join(" ").toLowerCase();
    return haystack.includes(query.toLowerCase().trim()) && (filter === "all" || haystack.includes(filter));
  }),[guides,query,filter]);
  return <div className="library-tool">
    <div className="library-controls"><label><Search size={19}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search nails, metals, rings, birthstones…"/><span>{query && <button aria-label="Clear search" onClick={()=>setQuery("")}><X size={16}/></button>}</span></label><div className="filter-row">{filters.map((item)=><button className={filter===item?"active":""} onClick={()=>setFilter(item)} key={item}>{item === "all" ? "All guides" : item === "nail" ? "Nails" : item}</button>)}</div></div>
    <p className="result-count">{results.length} {results.length === 1 ? "guide" : "guides"}</p>
    {results.length ? <div className="library-grid">{results.map((guide)=><Link href={`/guide/${guide.slug}`} className="library-card" key={guide.slug}><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900}/><div><small>{guide.primaryKeyword}</small><h2>{guide.title}</h2><p>{guide.dek}</p><b>{guide.readTime} · Read guide →</b></div></Link>)}</div> : <div className="empty-state"><Search size={28}/><h2>No guide matches that search yet.</h2><p>Try nails, a material, a jewelry type or a broader style term.</p><button onClick={()=>{setQuery("");setFilter("all");}}>Reset search</button></div>}
  </div>;
}
