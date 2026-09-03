import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Bookmark, Check, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { NewsletterForm } from "@/components/newsletter-form";
import { ReaderTools } from "@/components/reader-tools";
import { StructuredData } from "@/components/structured-data";
import { auroraGuides, getGuide, siteUrl, type GuideBlock } from "@/lib/aurora";

export function generateStaticParams() { return auroraGuides.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return { title: guide.seoTitle, description: guide.seoDescription, alternates:{canonical:`/guide/${guide.slug}`}, openGraph: { title: guide.seoTitle, description: guide.seoDescription, url:`/guide/${guide.slug}`, type:"article", images: [{url:guide.image,alt:guide.imageAlt}] }, twitter:{card:"summary_large_image",title:guide.seoTitle,description:guide.seoDescription,images:[guide.image]} };
}

function RenderBlock({ block }: { block: GuideBlock }) {
  if (block.type === "heading") return <h2 id={block.id}>{block.text}</h2>;
  if (block.type === "paragraph") return <p className="article-paragraph">{block.text}</p>;
  if (block.type === "table") return <div className="table-wrap"><h3>{block.title}</h3><table><thead><tr>{block.headers?.map((header)=><th key={header}>{header}</th>)}</tr></thead><tbody>{block.rows?.map((row,index)=><tr key={index}>{row.map((cell)=><td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>;
  if (block.type === "bullets" || block.type === "checklist") return <div className={block.type === "checklist" ? "checklist" : "bullets"}><h3>{block.title}</h3><ul>{block.items?.map((item,index)=><li key={index}>{block.type === "checklist" && <Check size={17}/>}<span>{typeof item === "string" ? item : ""}</span></li>)}</ul></div>;
  if (block.type === "tip") return <aside className="tip"><span>{block.label}</span><h3>{block.title}</h3><p>{block.body}</p></aside>;
  if (block.type === "internal_link") return <Link className="related-link" href={(block.url || "").replace("/article/","/guide/")}><span>{block.eyebrow}</span><strong>{block.title}</strong><p>{block.body}</p><b>{block.anchor} <ArrowRight size={15}/></b></Link>;
  if (block.type === "source_list") return <div className="sources"><h3>{block.title}</h3>{block.items?.map((item,index)=>typeof item !== "string" && <a key={index} href={item.url} target="_blank" rel="noreferrer"><span>{item.label}</span><small>{item.publisher}</small><ExternalLink size={14}/></a>)}</div>;
  if (block.type === "faq") return <div className="faq"><h2>{block.title}</h2>{block.items?.map((item,index)=>typeof item !== "string" && <details key={index}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
  if (block.type === "pinterest_asset") return <aside className="save-note"><Bookmark size={20}/><div><strong>{block.title}</strong><p>Save this guide now and return when you are comparing pieces.</p></div></aside>;
  return null;
}

export default async function GuidePage({ params }: { params: Promise<{slug:string}> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const url=`${siteUrl}/guide/${guide.slug}`;
  const headings=guide.blocks.filter((block)=>block.type==="heading");
  const isNailGuide=guide.categoryPath.startsWith("style/nails");
  const related=auroraGuides.filter((item)=>item.slug!==guide.slug && item.categoryPath.startsWith(isNailGuide?"style/nails":"style/jewelry")).slice(0,2);
  const schema=[{"@context":"https://schema.org","@type":"Article",headline:guide.title,description:guide.seoDescription,image:`${siteUrl}${guide.image}`,mainEntityOfPage:url,datePublished:"2026-09-02",dateModified:"2026-09-03",author:{"@type":"Organization",name:"Aurora Editorial"},publisher:{"@type":"Organization",name:"Aurora",url:siteUrl}},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Aurora",item:siteUrl},{"@type":"ListItem",position:2,name:"Guide library",item:`${siteUrl}/guides`},{"@type":"ListItem",position:3,name:guide.title,item:url}]}];
  return <main><StructuredData data={schema}/><SiteHeader/><article className="article-shell">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Aurora</Link><span>/</span><Link href="/guides">Guides</Link><span>/</span><span>{guide.primaryKeyword}</span></nav>
    <Link className="back-link" href="/guides"><ArrowLeft size={16}/> All guides</Link>
    <header className="article-hero"><div><p className="eyebrow">Aurora field guide · {guide.primaryKeyword}</p><h1>{guide.title}</h1><p>{guide.dek}</p><div className="article-meta"><span>{guide.readTime}</span><span>Source-backed</span><span>Updated September 2026</span></div></div><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900} priority/></header>
    <ReaderTools slug={guide.slug} title={guide.title} url={url} image={guide.image}/>
    <div className="article-layout"><aside className="article-aside"><span>Inside this guide</span>{headings.map((heading,index)=><a href={`#${heading.id}`} key={heading.id}><b>0{index+1}</b>{heading.text}</a>)}</aside><div className="article-content">{guide.blocks.map((block)=><RenderBlock block={block} key={block.id}/>)}</div></div>
    <section className="article-newsletter"><div><p className="eyebrow">Save the next decision</p><h2>Get The Aurora Edit</h2><p>One considered guide, one styling idea and one material note—delivered without daily noise.</p></div><NewsletterForm source={`article-${guide.slug}`}/></section>
    <section className="related-guides"><div><p className="eyebrow">Continue the edit</p><h2>Related {isNailGuide?"nail":"jewelry"} guides</h2></div><div>{related.map((item)=><Link href={`/guide/${item.slug}`} key={item.slug}><Image src={item.image} alt={item.imageAlt} width={1600} height={900}/><small>{item.primaryKeyword}</small><h3>{item.title}</h3><b>Read guide <ArrowRight size={16}/></b></Link>)}</div></section>
  </article><SiteFooter/></main>;
}
