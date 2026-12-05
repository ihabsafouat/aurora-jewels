"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {bundleDeals,bundleIsViable} from "./bundle-deals";
import {type Product,availableStock,salePrice,productSlug} from "./products";
import {translateText,type Language} from "./i18n";
import "./bundle-offers.css";
export type BundleSelection={id:string;qty:number;variantId?:string};
export default function BundleOffers({products,language,onAdd,productId,variantId}:{products:Product[];language:Language;onAdd:(items:BundleSelection[])=>void;productId?:string;variantId?:string}){
 const [selected,setSelected]=useState<Record<string,string>>({});const t=(value:string)=>translateText(value,language);
 useEffect(()=>{if(productId&&variantId)setSelected(current=>({...current,[productId]:variantId}));},[productId,variantId]);
 const offers=bundleDeals.filter(deal=>productId?deal.ids.some(id=>id===productId):deal.featured).flatMap(deal=>{
  const items=deal.ids.map(id=>products.find(p=>p.id===id));if(items.some(p=>!p?.active||p.giftOnly))return [];
  const pieces=items as Product[],standalone=pieces.reduce((n,p)=>n+salePrice(p),0),cost=pieces.reduce((n,p)=>n+p.cost,0);
  return bundleIsViable(deal.price,cost,standalone)?[{deal,pieces,standalone}]:[];
 });
 if(!offers.length)return null;
 const current=products.find(p=>p.id===productId);
 return <section className={`bundle-offers${productId?" product-bundle-offers":""}`} aria-labelledby="bundle-heading"><div className="bundle-heading"><span className="eyebrow">AURORA · DUOS & SETS</span><h2 id="bundle-heading">{t(productId?"Pair it beautifully, save together":"More sparkle, better value")}</h2><p>{t("Bundle savings applied automatically. Delivery calculated at checkout.")}</p>{current&&<div className="bundle-alone"><span>{t("This piece on its own")}</span><strong>{salePrice(current)} DH</strong><span>{t("Or compare the bundles below")}</span></div>}</div><div className="bundle-offer-grid">{offers.map(({deal,pieces,standalone})=>{
 const choices=pieces.map(p=>({id:p.id,qty:1,variantId:selected[p.id]||p.variants?.find(v=>(v.stock??p.stock)>0)?.id||p.variants?.[0]?.id}));
 const available=choices.every(item=>{const p=products.find(p=>p.id===item.id)!;return p.stock>0&&availableStock(p,item.variantId)>0;});
 return <article className="bundle-offer" key={deal.id}><div className="bundle-pictures">{pieces.map((p,index)=>{const option=p.variants?.find(v=>v.id===choices[index].variantId);return <Link key={p.id} href={`/products/${productSlug(p.name)}`} aria-label={t(p.name)}><img src={option?.images[0]||p.image} alt={t(p.name)} loading="lazy" decoding="async" width={250} height={250}/></Link>;})}<span>{t("Save")} {Math.round((standalone-deal.price)*100)/100} DH</span></div><h3>{t(deal.title)}</h3><div className="bundle-price"><strong>{deal.price} DH</strong><span>{t("Separately")}: <del>{standalone} DH</del></span></div><p className="bundle-free">{t("Delivery calculated at checkout")}</p><ul>{pieces.map(p=><li key={p.id}><Link href={`/products/${productSlug(p.name)}`}>{t(p.name)}</Link><b>{salePrice(p)} DH</b></li>)}</ul>{pieces.filter(p=>p.variants?.length).map(p=><label key={p.id}>{t(p.name)}<select aria-label={t(p.name)} value={choices.find(c=>c.id===p.id)?.variantId} onChange={event=>setSelected(current=>({...current,[p.id]:event.target.value}))}>{p.variants!.map(v=><option key={v.id} value={v.id} disabled={(v.stock??p.stock)<1}>{t(v.metal)} · {v.color[language]}{(v.stock??p.stock)<1?' · '+t("Sold out"):''}</option>)}</select></label>)}<Button type="button" className="bundle-add" disabled={!available} onClick={()=>onAdd(choices)}>{t(available?"Add bundle":"Sold out")}</Button></article>;
 })}</div></section>;
}
