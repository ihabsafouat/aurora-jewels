"use client";
import {useEffect,useState} from "react";
import {type Product} from "./products";
import {translateText,type Language} from "./i18n";
import {marwaTulipe,marwaBangle} from "./review-photos";
type Review={id:string;productId:string;author:string;rating:number;body:string;date:string;photo?:string};
// Downscale + re-encode an uploaded photo to a small webp data URI. Re-encoding through
// canvas strips all EXIF/GPS metadata; the small size keeps the original detail from ever leaving.
async function shrinkImage(file:File,max=360,quality=0.7):Promise<string>{try{const bitmap=await createImageBitmap(file);const scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));const w=Math.round(bitmap.width*scale),h=Math.round(bitmap.height*scale);const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;const ctx=canvas.getContext("2d");if(!ctx)return "";ctx.drawImage(bitmap,0,0,w,h);return canvas.toDataURL("image/webp",quality);}catch{return "";}}
const key="aurora-product-reviews-v1";
// Real customer reviews shared with Aurora, seeded so they show for every visitor.
// The owner can still edit or remove them from the admin Reviews tab.
const seedReviews:Review[]=[
 {id:"seed-marwa-au016",productId:"AU-016",author:"Marwa",rating:5,body:"3jbuni bzf u 3jbni Lpack chukraan bzf a 7biba bon courage",date:"2026-12-03T10:00:00.000Z",photo:marwaTulipe},
 {id:"seed-marwa-au012",productId:"AU-012",author:"Marwa",rating:5,body:"3jbuni bzf u 3jbni Lpack chukraan bzf a 7biba bon courage",date:"2026-12-03T10:00:00.000Z",photo:marwaBangle},
];
const seededFlag="aurora-reviews-seeded-v1";
function readReviews():Review[]{try{
 const stored:Review[]=JSON.parse(localStorage.getItem(key)||"[]");
 if(!localStorage.getItem(seededFlag)){
  const ids=new Set(stored.map(r=>r.id));
  const merged=[...seedReviews.filter(r=>!ids.has(r.id)),...stored];
  localStorage.setItem(key,JSON.stringify(merged));localStorage.setItem(seededFlag,"1");
  return merged;
 }
 return stored;
}catch{return []}}
export default function ProductReviews({productId,products=[],admin=false,language="ar"}:{productId?:string;products?:Product[];admin?:boolean;language?:Language}){
 const [reviews,setReviews]=useState<Review[]>([]);const [selected,setSelected]=useState(productId||products[0]?.id||"");const [author,setAuthor]=useState("");const [rating,setRating]=useState("5");const [body,setBody]=useState("");const [notice,setNotice]=useState("");const [photo,setPhoto]=useState("");
 const t=(text:string)=>translateText(text,language);
 useEffect(()=>{const sync=()=>setReviews(readReviews());sync();window.addEventListener("storage",sync);window.addEventListener("aurora-reviews-updated",sync);return()=>{window.removeEventListener("storage",sync);window.removeEventListener("aurora-reviews-updated",sync)}},[]);
 const persist=(next:Review[])=>{localStorage.setItem(key,JSON.stringify(next));setReviews(next);window.dispatchEvent(new Event("aurora-reviews-updated"))};
 const shown=reviews.filter(review=>review.productId===(productId||selected));const average=shown.length?shown.reduce((sum,item)=>sum+item.rating,0)/shown.length:0;
 return <section className={`product-reviews ${admin?"admin-panel reviews-admin":""}`} id="reviews"><div className="reviews-heading"><div><span className="eyebrow">AURORA COMMUNITY</span><h2>{t(admin?"Manage reviews":"Customer reviews")}</h2></div>{shown.length>0&&<div className="review-average"><b>{average.toFixed(1)} / 5</b><span aria-label={`${average.toFixed(1)} / 5`}>{"★".repeat(Math.round(average))}</span><small>{shown.length} {t("reviews")}</small></div>}</div>{admin&&<><p>{t("Add reviews shared by your customers, with their permission.")}</p><label>{t("Product")}<select value={selected} onChange={e=>setSelected(e.target.value)}>{products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><form className="review-form" onSubmit={e=>{e.preventDefault();if(!selected||!author.trim()||!body.trim())return;persist([{id:crypto.randomUUID(),productId:selected,author:author.trim(),rating:Number(rating),body:body.trim(),date:new Date().toISOString(),photo:photo||undefined},...readReviews()]);setAuthor("");setBody("");setPhoto("");setNotice(t("Review added"))}}><div className="field-grid"><label>{t("Reviewer name")}<input required maxLength={80} value={author} onChange={e=>setAuthor(e.target.value)}/></label><label>{t("Rating")}<select value={rating} onChange={e=>setRating(e.target.value)}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} / 5</option>)}</select></label></div><label>{t("Review")}<textarea required maxLength={2000} rows={4} value={body} onChange={e=>setBody(e.target.value)}/></label><label>{t("Photo (optional)")}<input type="file" accept="image/*" onChange={async e=>{const f=e.target.files?.[0];if(f)setPhoto(await shrinkImage(f));}}/></label>{photo&&<img src={photo} alt="" style={{display:"block",maxHeight:80,borderRadius:8,marginTop:6}}/>}<button className="button button-green" disabled={!selected}>{t("Add review")}</button><span role="status">{notice}</span></form></>}{shown.length===0?<p className="reviews-empty">{t("No reviews yet for this piece.")}</p>:<div className="reviews-grid">{shown.map(review=><article key={review.id} className="review-card"><div className="review-card-top"><b>{review.author}</b><time dateTime={review.date}>{new Date(review.date).toLocaleDateString(language==="ar"?"ar-MA":language==="fr"?"fr-MA":"en-GB")}</time></div><span className="review-stars" aria-label={`${review.rating} / 5`}>{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</span><p>{review.body}</p>{review.photo&&<img className="review-photo" src={review.photo} alt="" loading="lazy" draggable={false} onContextMenu={e=>e.preventDefault()} style={{display:"block",maxHeight:96,maxWidth:96,objectFit:"cover",borderRadius:10,marginTop:8,userSelect:"none",WebkitUserSelect:"none",pointerEvents:"none"}}/>}{admin&&<button className="review-delete" onClick={()=>{persist(readReviews().filter(item=>item.id!==review.id));setNotice(t("Review deleted"))}}>{t("Delete review")}</button>}</article>)}</div>}</section>
}
