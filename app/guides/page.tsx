import type { Metadata } from "next";
import { GuideLibrary } from "@/components/guide-library";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { auroraGuides } from "@/lib/aurora";

export const metadata: Metadata={title:"Jewelry & Nail Guide Library",description:"Search Aurora's jewelry styling, materials, nail art, nail shapes and practical care guides."};
export default function GuidesPage(){return <main><SiteHeader/><section className="page-intro"><p className="eyebrow">The Aurora library</p><h1>Find the answer behind the inspiration.</h1><p>Search jewelry, nail art, materials, shapes or styling decisions. Every guide includes clear comparisons, practical methods and source-backed care notes.</p></section><section className="library-shell"><GuideLibrary guides={auroraGuides}/></section><SiteFooter/></main>}
