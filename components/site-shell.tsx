import Link from "next/link";
import { Gem, Menu, Search } from "lucide-react";
import { SavedCount } from "@/components/reader-tools";
import { emailOctopusSignupUrl } from "@/components/newsletter-form";
import { collections } from "@/lib/aurora";

export function SiteHeader() {
  return <><div className="announcement"><b>THE AURORA EDIT</b><span>Wearable jewelry and nail guidance with practical detail.</span><a href={emailOctopusSignupUrl} target="_blank" rel="noopener noreferrer">Join the list →</a></div><header className="site-header"><Link className="brand" href="/"><Gem size={21}/><span>AURORA</span></Link><nav><Link href="/guides">All guides</Link>{collections.slice(0,3).map((collection)=><Link key={collection.slug} href={`/collection/${collection.slug}`}>{collection.name}</Link>)}<Link href="/saved" className="saved-nav">Saved <SavedCount/></Link></nav><div className="header-tools"><Link href="/guides" aria-label="Search guides"><Search size={19}/></Link><details><summary aria-label="Open menu"><Menu size={21}/></summary><div>{collections.map((collection)=><Link key={collection.slug} href={`/collection/${collection.slug}`}>{collection.name}</Link>)}<Link href="/guides">Search all guides</Link><Link href="/saved">Saved guides</Link><a href={emailOctopusSignupUrl} target="_blank" rel="noopener noreferrer">Join The Aurora Edit</a></div></details></div></header></>;
}

export function SiteFooter() {
  return <footer><div><Link className="brand" href="/"><Gem size={18}/><span>AURORA</span></Link><p>Jewelry and nail guidance for thoughtful styling, buying and care.</p></div><div className="footer-links"><span>Explore</span><Link href="/guides">Guide library</Link><Link href="/saved">Saved guides</Link>{collections.slice(0,3).map((collection)=><Link key={collection.slug} href={`/collection/${collection.slug}`}>{collection.name}</Link>)}</div><div className="footer-links"><span>About</span><Link href="/about">About Aurora</Link><Link href="/editorial-policy">Editorial policy</Link><Link href="/privacy">Privacy</Link></div><p>© 2026 Aurora<br/>Independent editorial guidance.</p></footer>;
}
