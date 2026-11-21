export const FREE_DELIVERY_THRESHOLD=500;
export const COUPON_THRESHOLD=1000;
export const AUTO_COUPON="AURORA10";
export function basketBenefits(subtotal:number){const discount=subtotal>COUPON_THRESHOLD?Math.round(subtotal*0.1*100)/100:0;return {freeDelivery:subtotal>=FREE_DELIVERY_THRESHOLD,discount,total:Math.round((subtotal-discount)*100)/100,code:discount?AUTO_COUPON:null}}
