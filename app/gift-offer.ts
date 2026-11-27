import type {Product} from "./products";
export const GIFT_THRESHOLD=149;
export function complimentaryGift(products:Product[],orderTotal:number){
 if(orderTotal<GIFT_THRESHOLD)return undefined;
 return products.filter(product=>product.active&&product.giftOnly&&product.stock>0).sort((a,b)=>a.id.localeCompare(b.id))[0];
}
