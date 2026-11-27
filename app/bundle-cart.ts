import {type Product} from "./products";
import {adjustOrderStock} from "./inventory";
export type CartLine={id:string;qty:number;variantId?:string};
// Validate the full basket without consuming inventory until checkout.
export function mergeBundleIntoCart(products:Product[],cart:CartLine[],items:CartLine[]):CartLine[]{
 if(!items.length||items.some(item=>{const p=products.find(p=>p.id===item.id);return !p||!p.active||p.giftOnly||(p.variants?.length&&!p.variants.some(v=>v.id===item.variantId));}))throw new Error("Unavailable bundle.");
 const next=cart.map(item=>({...item}));
 for(const item of items){const existing=next.find(line=>line.id===item.id&&line.variantId===item.variantId);if(existing)existing.qty+=item.qty;else next.push({...item});}
 adjustOrderStock(products,next.map(item=>({productId:item.id,variantId:item.variantId,qty:item.qty})),"reserve");
 return next;
}
