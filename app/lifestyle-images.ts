import type {Product} from "./products";
const keys=new Set(["au-001","au-002","au-003","au-004","au-005","au-006","au-007","au-008","au-009","au-010","au-011","au-012","au-013","au-014","swan-gold-purple","swan-gold-pink","tulipe-gold-multicolor","tulipe-gold-red-green","tulipe-gold-aqua","tulipe-silver-blue"]);
const revised=new Set(["au-001","au-002","au-003","au-004","au-005","au-006","au-007","au-008","au-010","swan-gold-purple","swan-gold-pink"]);
const resizedEarrings=new Set(["au-001","au-003","au-004","au-005","au-006","au-010"]);
function photoPath(key:string,shot:string){const revision=["au-003","au-005"].includes(key)&&shot!=="box"?"-v4":(resizedEarrings.has(key)||key==="au-007")&&shot!=="box"?"-v3":revised.has(key)&&(shot!=="box"||key==="au-007")?"-v2":"";return `/images/lifestyle/${key}-${shot}${revision}.webp`}
export const watchPhotos=[3,4,5,2,1].map(index=>`/products/golden-hour-watch-photo-${index}.webp`);
const oldWatchPhoto=(path:string)=>path==="/images/studio-product-02.webp"||path.startsWith("/images/lifestyle/au-002-");
export function lifestylePhotos(key:string):string[]{return key!=="au-002"&&keys.has(key)?["closeup","mirror","box"].map(shot=>photoPath(key,shot)):[]}
export function correctedPhoto(path:string):string{
 if(path==="/images/aurora-ring-studio.webp")return "/images/lifestyle/au-007-studio-v2.webp";
 const match=path.match(/^\/images\/lifestyle\/(.+)-(closeup|mirror|box)(?:-v[234])?\.webp$/);
 return match&&keys.has(match[1])?photoPath(match[1],match[2]):path;
}
export function replaceProductImages(product:Product):Product{
 if(product.id==="AU-002"){
  const useNewPhotos=!product.image||oldWatchPhoto(product.image);
  const image=useNewPhotos?watchPhotos[0]:product.image;
  const gallery=[...new Set([...(useNewPhotos?watchPhotos.slice(1):[]),...(product.gallery??[]).filter(path=>!oldWatchPhoto(path))])].filter(path=>path!==image);
  return {...product,image,gallery,video:product.video?"/products/watch-films/film-1.mp4":undefined};
 }
 const isLegacySet=product.id==="AU-007"&&product.name==="Amber Garden Ring";
 const gallery=product.gallery&&[...new Set(product.gallery.map(correctedPhoto))];
 const priority=(path:string)=>path.startsWith("/images/lifestyle/")?(path.includes("-closeup")?0:path.includes("-mirror")?1:path.includes("-box")?2:3):3;
 gallery?.sort((a,b)=>priority(a)-priority(b));
 return {...product,...(isLegacySet?{name:"Chain Ring & Bracelet Set",category:"Ensembles",description:"A matching gold-tone ring and bracelet set with interlocking-link motifs and small clear pavé details. Includes both pieces."}:{}),image:correctedPhoto(product.image),gallery,variants:product.variants?.map(variant=>({...variant,images:[...new Set(variant.images.map(correctedPhoto))]}))};
}
export function withLifestyleImages(original:Product):Product{
 const product=replaceProductImages(original);
 if(product.variants?.length)return {...product,variants:product.variants.map(variant=>({...variant,images:[...new Set([...variant.images,...lifestylePhotos(variant.id)])]}))};
 return replaceProductImages({...product,gallery:[...new Set([...(product.gallery??[]),...lifestylePhotos(product.id.toLowerCase())])]});
}
