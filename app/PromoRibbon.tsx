"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {promo} from "./promo";
import {type Language} from "./i18n";

function remain(end:string){
 const diff=new Date(end).getTime()-Date.now();
 if(!(diff>0))return null;
 const totalM=Math.floor(diff/60000);
 return {d:Math.floor(totalM/1440),h:Math.floor(totalM/60)%24,m:totalM%60,s:Math.floor(diff/1000)%60};
}

export default function PromoRibbon({language="ar"}:{language?:Language}){
 const [left,setLeft]=useState<ReturnType<typeof remain>>(null);
 const [mounted,setMounted]=useState(false);
 useEffect(()=>{
  setMounted(true);
  if(!promo.endsAt)return;
  const tick=()=>setLeft(remain(promo.endsAt));
  tick();
  const id=setInterval(tick,1000);
  return ()=>clearInterval(id);
 },[]);
 const head=promo.headline[language]||promo.headline.fr;
 const show=mounted&&promo.endsAt&&left;
 return <Link className="promo-ribbon" href={promo.href}>
  <span className="promo-head">{head}</span>
  {show?<span className="promo-countdown" dir="ltr">{left.d>0?`${left.d}j `:""}{String(left.h).padStart(2,"0")}:{String(left.m).padStart(2,"0")}:{String(left.s).padStart(2,"0")}</span>:null}
 </Link>;
}
