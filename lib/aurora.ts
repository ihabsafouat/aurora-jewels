import { auroraArticles } from "./aurora-content.mjs";

export type GuideBlock = {
  id: string; type: string; text?: string; title?: string; body?: string; label?: string;
  level?: number; items?: Array<string | { question?: string; answer?: string; label?: string; publisher?: string; url?: string }>;
  headers?: string[]; rows?: string[][]; eyebrow?: string; anchor?: string; url?: string;
};
export type JewelryGuide = {
  slug: string; categoryPath: string; title: string; dek: string; readTime: string; seoTitle: string;
  seoDescription: string; image: string; imageAlt: string; primaryKeyword: string; secondaryKeywords: string[];
  blocks: GuideBlock[];
};

export const auroraGuides = auroraArticles as JewelryGuide[];
export const jewelryGuides = auroraGuides.filter((article) => article.categoryPath.startsWith("style/jewelry"));
export const nailGuides = auroraGuides.filter((article) => article.categoryPath.startsWith("style/nails"));
export function getGuide(slug: string) { return auroraGuides.find((guide) => guide.slug === slug); }

export const collections = [
  { slug: "necklaces", name: "Necklaces", mark: "01", description: "Layering, chain spacing and focal-point decisions for an intentional neckline.", guideSlugs: ["how-to-layer-necklaces"] },
  { slug: "rings", name: "Rings", mark: "02", description: "Stacking proportions, fit, balance and practical combinations for everyday hands.", guideSlugs: ["ring-stacking-guide"] },
  { slug: "nails", name: "Nails", mark: "03", description: "Wearable nail art, practical shape guidance, safer application and realistic maintenance.", guideSlugs: ["short-almond-nail-designs", "cat-eye-chrome-nails-guide", "lace-nails-design-guide", "press-on-nails-application-removal", "nail-shapes-guide"] },
  { slug: "materials", name: "Materials", mark: "04", description: "Plain-English metal labels, construction, sensitivity questions and care decisions.", guideSlugs: ["jewelry-metals-guide"] },
  { slug: "earrings", name: "Earrings", mark: "05", description: "Flexible proportion guidance using length, width, hairstyle and neckline.", guideSlugs: ["earrings-for-face-shape-guide"] },
  { slug: "gifting", name: "Gifting", mark: "06", description: "Birthstones, symbolism and material questions for jewelry that feels personal.", guideSlugs: ["birthstone-jewelry-guide"] },
] as const;

export function getCollection(slug: string) { return collections.find((collection) => collection.slug === slug); }
export function guidesForCollection(slug: string) {
  const collection = getCollection(slug);
  return collection ? collection.guideSlugs.map((guideSlug) => getGuide(guideSlug)).filter(Boolean) as JewelryGuide[] : [];
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://aurora-jewels.netlify.app").replace(/\/$/, "");
