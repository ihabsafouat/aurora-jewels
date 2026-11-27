import type {Product} from "./products";
export type InventoryItem={productId:string;qty:number;variantId?:string};
export const releasesStock=(status:string)=>status==="Cancelled"||status==="Returned";
export function adjustOrderStock(products:Product[],items:InventoryItem[],direction:"reserve"|"release"):Product[]{
 const quantities=new Map<string,number>(),options=new Map<string,number>();
 for(const item of items){
  if(!Number.isSafeInteger(item.qty)||item.qty<=0)throw new Error("Invalid stock quantity.");
  const product=products.find(p=>p.id===item.productId),tracked=product?.variants?.some(v=>v.stock!==undefined);
  if(tracked){const variant=product?.variants?.find(v=>v.id===item.variantId);if(!variant||variant.stock===undefined)throw new Error("Select the exact color to update its stock.");const key=JSON.stringify([item.productId,item.variantId]);options.set(key,(options.get(key)||0)+item.qty);}
  quantities.set(item.productId,(quantities.get(item.productId)||0)+item.qty);
 }
 for(const [id,qty] of quantities){const product=products.find(p=>p.id===id);if(direction==="reserve"&&(!product||!product.active||product.stock<qty))throw new Error("Not enough stock to complete this order.");}
 for(const [key,qty] of options){const [id,variantId]=JSON.parse(key);const variant=products.find(p=>p.id===id)?.variants?.find(v=>v.id===variantId);if(direction==="reserve"&&(variant?.stock??0)<qty)throw new Error("This color is out of stock.");}
 const sign=direction==="reserve"?-1:1;
 return products.map(product=>{const qty=quantities.get(product.id)||0;if(!qty)return product;const variants=product.variants?.map(variant=>{const change=options.get(JSON.stringify([product.id,variant.id]))||0;return change?{...variant,stock:(variant.stock??0)+sign*change}:variant;});return {...product,variants,stock:product.stock+sign*qty};});
}
export function transitionOrderStock(products:Product[],order:{status:string;items:InventoryItem[];stockReserved?:boolean},status:string){
 const reserved=order.stockReserved??!releasesStock(order.status);const nextReserved=!releasesStock(status);
 return {products:reserved===nextReserved?products:adjustOrderStock(products,order.items,nextReserved?"reserve":"release"),stockReserved:nextReserved};
}
