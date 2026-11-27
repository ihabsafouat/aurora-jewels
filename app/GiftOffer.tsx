import type {Product} from "./products";
import {complimentaryGift,GIFT_THRESHOLD} from "./gift-offer";
import {translateText,type Language} from "./i18n";
import "./gift-offer.css";
export function GiftOfferBanner({products,language}:{products:Product[];language:Language}){
 if(!products.some(p=>p.active&&p.giftOnly&&p.stock>0))return null;
 const t=(value:string)=>translateText(value,language);
 return <div className="gift-offer-banner"><span aria-hidden="true">✧</span><div><strong>{t("A little gift, on us")}</strong><p>{t("One free pair of earrings on orders from 149 DH after discounts. While gift stock lasts.")}</p></div></div>;
}
export function GiftOrderNotice({products,total,language}:{products:Product[];total:number;language:Language}){
 const gift=complimentaryGift(products,total),t=(value:string)=>translateText(value,language);
 if(!products.some(p=>p.active&&p.giftOnly&&p.stock>0))return null;
 return <div className="gift-order-notice">{gift?<><img src={gift.image} width={64} height={64} alt={t(gift.name)}/><div><strong>{t("Your complimentary gift")}</strong><span>{t(gift.name)} · {t("Free")}</span><small>{t("One pair per order, while stock lasts.")}</small></div></>:<p>{t("Add")} {Math.max(0,GIFT_THRESHOLD-total).toFixed(0)} DH · {t("Unlock your free earring gift")}</p>}</div>;
}
