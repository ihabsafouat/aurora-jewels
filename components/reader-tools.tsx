"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Bookmark, Check, Copy, Share2 } from "lucide-react";

const storageKey = "aurora-saved-guides";
function getSaved() { try { return JSON.parse(localStorage.getItem(storageKey) || "[]") as string[]; } catch { return []; } }
function subscribeSaved(callback:()=>void){window.addEventListener("aurora-saves-change",callback);window.addEventListener("storage",callback);return()=>{window.removeEventListener("aurora-saves-change",callback);window.removeEventListener("storage",callback);};}
function getSavedSnapshot(){return localStorage.getItem(storageKey)||"[]";}
export function useSavedSlugs(){const raw=useSyncExternalStore(subscribeSaved,getSavedSnapshot,()=>"[]");return useMemo(()=>{try{return JSON.parse(raw) as string[];}catch{return[];}},[raw]);}

export function ReaderTools({ slug, title, url, image }: { slug:string; title:string; url:string; image:string }) {
  const savedSlugs = useSavedSlugs();
  const saved = savedSlugs.includes(slug);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const available = root.scrollHeight - root.clientHeight;
      setProgress(available > 0 ? Math.min(100, Math.round((root.scrollTop / available) * 100)) : 0);
    };
    update(); window.addEventListener("scroll", update, { passive:true });
    return () => window.removeEventListener("scroll", update);
  }, [slug]);
  function toggleSave() {
    const current = new Set(getSaved());
    if (current.has(slug)) current.delete(slug); else current.add(slug);
    localStorage.setItem(storageKey, JSON.stringify([...current]));
    window.dispatchEvent(new Event("aurora-saves-change"));
  }
  async function share() {
    if (navigator.share) await navigator.share({ title, url }).catch(() => undefined);
    else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }
  }
  async function copy() { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }
  const pin = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(new URL(image, url).toString())}&description=${encodeURIComponent(title)}`;
  return <><div className="reading-progress" style={{"--progress":`${progress}%`} as React.CSSProperties}/><div className="reader-tools" aria-label="Reader tools">
    <button onClick={toggleSave} className={saved ? "active" : ""}>{saved ? <Check size={17}/> : <Bookmark size={17}/>} {saved ? "Saved" : "Save"}</button>
    <button onClick={share}><Share2 size={17}/> Share</button>
    <button onClick={copy}>{copied ? <Check size={17}/> : <Copy size={17}/>} {copied ? "Copied" : "Copy link"}</button>
    <a href={pin} target="_blank" rel="noreferrer">Pinterest</a>
  </div></>;
}

export function SavedCount() {
  const savedSlugs=useSavedSlugs();
  return <span className="saved-count" aria-label={`${savedSlugs.length} saved guides`}>{savedSlugs.length}</span>;
}
