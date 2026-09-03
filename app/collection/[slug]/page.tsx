import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { collections, getCollection, guidesForCollection } from "@/lib/aurora";

export function generateStaticParams(){return collections.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const collection=getCollection((await params).slug);return collection?{title:`${collection.name} Guides`,description:collection.description}:{};}
export default async function CollectionPage({params}:{params:Promise<{slug:string}>}){const collection=getCollection((await params).slug);if(!collection)notFound();const guides=guidesForCollection(collection.slug);return <main><SiteHeader/><section className="collection-hero"><span>{collection.mark}</span><div><p className="eyebrow">Aurora department</p><h1>{collection.name}</h1><p>{collection.description}</p></div></section><section className="library-shell"><div className="collection-grid">{guides.map((guide)=><Link href={`/guide/${guide.slug}`} key={guide.slug}><Image src={guide.image} alt={guide.imageAlt} width={1600} height={900}/><div><small>{guide.primaryKeyword}</small><h2>{guide.title}</h2><p>{guide.dek}</p><b>Read {guide.readTime} <ArrowRight size={16}/></b></div></Link>)}</div><div className="next-collection"><p>One decision usually leads to another.</p><Link href="/guides">Search the complete guide library →</Link></div></section><SiteFooter/></main>}
