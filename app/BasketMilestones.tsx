"use client";
import {basketBenefits,FREE_DELIVERY_THRESHOLD,COUPON_THRESHOLD} from "./commerce";
import {translateText,type Language} from "./i18n";
export default function BasketMilestones({subtotal,language="ar",bundleDiscount=0}:{subtotal:number;language?:Language;bundleDiscount?:number}){
 const t=(s:string)=>translateText(s,language);
 const benefits=basketBenefits(subtotal,bundleDiscount);
 const pct=Math.min(100,subtotal/COUPON_THRESHOLD*100);
 const freePos=FREE_DELIVERY_THRESHOLD/COUPON_THRESHOLD*100;
 const message=benefits.code==="AURORA_BUNDLE"
  ? t("Bundle deal applied. The best offer is used; discounts do not stack.")
  : benefits.discount
  ? t("AURORA10 applied automatically — 10% off your order.")
  : benefits.freeDelivery
  ? t("Free delivery unlocked. Pass 1,000 DH for 10% off.")
  : t("Add more to unlock free delivery.");
 return <div className="basket-milestones">
  <div className="milestone-labels">
   <span className={benefits.freeDelivery?"achieved":""}>{FREE_DELIVERY_THRESHOLD} DH<br/>{t("Free delivery")}</span>
   <span className={subtotal>COUPON_THRESHOLD?"achieved":""}>1,000 DH<br/>{t("10% off")}</span>
  </div>
  <div className="milestone-rail" role="progressbar" aria-label={t("Basket rewards")} aria-valuemin={0} aria-valuemax={COUPON_THRESHOLD} aria-valuenow={Math.min(subtotal,COUPON_THRESHOLD)}>
   <i style={{width:`${pct}%`}}/>
   <b className={benefits.freeDelivery?"reached":""} style={{left:`${freePos}%`}}/>
   <b className={subtotal>COUPON_THRESHOLD?"reached":""} style={{left:"100%"}}/>
  </div>
  <p>{message}</p>
 </div>;
}
