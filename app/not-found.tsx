import Link from "next/link";
import {SiteHeader,SiteFooter} from "./SiteChrome";
import {whatsappLink,WHATSAPP_DISPLAY} from "./contact-info";

export default function NotFound(){
 return <>
  <SiteHeader/>
  <main className="notfound">
   <span className="eyebrow">404</span>
   <h1>هذه الصفحة غير موجودة</h1>
   <p>الرابط قد يكون غير صحيح، أو القطعة لم تعد متوفرة. · Cette page n’existe pas.</p>
   <div className="notfound-actions">
    <Link className="button button-green" href="/">العودة إلى المتجر</Link>
    <a className="button button-outline" href={whatsappLink("Salam Aurora 🌸 ")} target="_blank" rel="noopener noreferrer">WhatsApp · <span dir="ltr">{WHATSAPP_DISPLAY}</span></a>
   </div>
  </main>
  <SiteFooter/>
 </>;
}
