
export const COUPON_THRESHOLD=1000;
export const FREE_DELIVERY_THRESHOLD=299;
export const AUTO_COUPON="AURORA10";
export const PACKAGING_COST_PER_ORDER=8;
export function basketBenefits(subtotal:number,bundleDiscount=0){const coupon=subtotal>COUPON_THRESHOLD?Math.round(subtotal*0.1*100)/100:0;const discount=Math.min(subtotal,Math.max(coupon,bundleDiscount));return {freeDelivery:subtotal>=FREE_DELIVERY_THRESHOLD,discount,total:Math.round((subtotal-discount)*100)/100,code:discount?(bundleDiscount>coupon?"AURORA_BUNDLE":AUTO_COUPON):null};}
