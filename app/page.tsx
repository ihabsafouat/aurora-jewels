import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, ShieldCheck, Sparkles } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { collections, jewelryGuides, nailGuides, siteUrl } from "@/lib/aurora";

export default function Home() {
  const [featured, ...rest] = jewelryGuides;
  const schema=[{"@context":"https://schema.org","@type":"Organization","@id":`${siteUrl}/#organization`,name:"Aurora",url:siteUrl,description:"An independent editorial publication for jewelry styling and wearable nail guidance.",publishingPrinciples:`${siteUrl}/editorial-policy`},{"@context":"https://schema.org","@type":"WebSite","@id":`${siteUrl}/#website`,name:"Aurora",url:siteUrl,publisher:{"@id":`${siteUrl}/#organization`},potentialAction:{"@type":"SearchAction",target:`${siteUrl}/guides?q={search_term_string}`,"query-input":"required name=search_term_string"}}];
  return <main><StructuredData data={schema}/><SiteHeader/>
    <section className="advanced-hero">
      <div className="hero-heading"><p className="eyebrow"><i/> The thoughtful jewelry edit</p><h1>Wear it with<br/><em>intention.</em></h1></div>
      <div className="hero-promise"><p>Aurora turns visual inspiration into useful decisions—how to layer, what metal labels mean, which proportions work and how to give jewelry with a story.</p><div><Link className="button" href="/guides">Explore the library <ArrowRight size={17}/></Link><Link className="text-link" href="/saved">Open saved guides</Link></div></div>
    </section>

    <section className="editorial-feature">
      <Link className="feature-lead" href={`/guide/${featured.slug}`}><div><Image src={featured.image} alt={featured.imageAlt} width={1600} height={900} priority/><span>Editor&apos;s pick</span></div><small>{featured.primaryKeyword}</small><h2>{featured.title}</h2><p>{featured.dek}</p><b>Read {featured.readTime} <ArrowRight size={17}/></b></Link>
      <div className="feature-side">{rest.slice(0,2).map((guide)=><Link href={`/guide/${guide.slug}`} key={guide.slug}><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900}/><div><small>{guide.primaryKeyword}</small><h3>{guide.title}</h3><b>Read guide ↗</b></div></Link>)}</div>
    </section>

    <section className="promise-strip" aria-label="Aurora editorial principles">
      <div><Sparkles size={19}/><span><strong>Style with purpose</strong> Proportion before rules.</span></div>
      <div><ShieldCheck size={19}/><span><strong>Buy with clarity</strong> Materials before marketing.</span></div>
      <div><Gem size={19}/><span><strong>Keep with care</strong> Practical advice for real wear.</span></div>
    </section>

    <section className="section-shell department-section">
      <div className="section-heading"><div><p className="eyebrow">Explore your way</p><h2>Jewelry and nail departments</h2></div><p>A connected library organized around the piece, manicure or decision in front of you—not a stream of unrelated inspiration.</p></div>
      <div className="department-grid">{collections.map((collection)=><Link href={`/collection/${collection.slug}`} key={collection.slug}><span>{collection.mark}</span><Gem size={23}/><h3>{collection.name}</h3><p>{collection.description}</p><b>Browse department <ArrowRight size={16}/></b></Link>)}</div>
    </section>

    <section className="latest-section"><div className="section-shell"><div className="section-heading light"><div><p className="eyebrow">The nail edit</p><h2>Five nail guides, built for real wear</h2></div><Link href="/collection/nails">Browse all nail guides <ArrowRight size={17}/></Link></div><div className="latest-grid">{nailGuides.map((guide,index)=><Link href={`/guide/${guide.slug}`} key={guide.slug}><div><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900}/><span>0{index+1}</span></div><small>{guide.primaryKeyword}</small><h3>{guide.title}</h3><p>{guide.dek}</p><b>{guide.readTime} · Read guide →</b></Link>)}</div></div></section>

    <section className="manifesto"><p className="eyebrow">Our point of view</p><blockquote>“The best piece is not the one a rule chooses for you. It is the one whose material, proportion and meaning make sense in your life.”</blockquote><Link href="/editorial-policy">How Aurora researches a guide →</Link></section>

    <section className="faq-section"><div><p className="eyebrow">Good to know</p><h2>Answers, without the jewelry-store fog.</h2><p>How Aurora treats styling rules, material claims, care guidance and saved reading.</p><Link href="/about">About the publication →</Link></div><div>{[
      ["Does Aurora recommend one style for every face or body?","No. Proportion guidance is a flexible starting point. Comfort, personal taste, hairstyle, neckline and the complete outfit can matter more than a conventional rule."],
      ["Where do material definitions come from?","Relevant guides link to primary consumer, gemological and care sources so readers can inspect important definitions directly."],
      ["Where are my saved guides stored?","Saved guide identifiers stay in this browser on this device. They are not uploaded to Aurora."],
      ["How does Aurora approach nail content?","Nail guides combine wearable inspiration with shape, application, removal and safety context. Product directions and professional medical advice take priority when irritation or nail damage is involved."],
    ].map(([question,answer],index)=><details key={question} open={index===0}><summary><span>0{index+1}</span>{question}<b>+</b></summary><p>{answer}</p></details>)}</div></section>

    <section className="newsletter-section" id="newsletter"><div><p className="eyebrow">A better kind of inbox</p><h2>The Aurora Edit</h2><p>Considered jewelry and nail guidance, wearable ideas and practical care notes. No daily noise.</p></div><div><NewsletterForm source="homepage"/><small>You’ll continue to Aurora’s EmailOctopus signup page. Every email includes an unsubscribe option.</small></div></section>
    <SiteFooter/>
  </main>;
}
