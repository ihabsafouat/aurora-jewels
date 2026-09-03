import type { Metadata } from "next";
import { SavedLibrary } from "@/components/saved-library";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { auroraGuides } from "@/lib/aurora";

export const metadata: Metadata={title:"Saved Aurora Guides",description:"Return to the jewelry and nail guides you saved on this device."};
export default function SavedPage(){return <main><SiteHeader/><section className="page-intro compact"><p className="eyebrow">Your Aurora library</p><h1>Saved guides</h1><p>Your reading list stays on this device. Remove a guide whenever it no longer belongs in your edit.</p></section><section className="library-shell"><SavedLibrary guides={auroraGuides}/></section><SiteFooter/></main>}
