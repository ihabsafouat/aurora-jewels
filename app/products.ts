export type Product = { id: string; name: string; category: string; price: number; discountPercent?: number; cost: number; image: string; gallery?: string[]; video?: string; tag?: string; description: string; stock: number; active: boolean };

export const seedProducts: Product[] = [
  { id: "AU-001", name: "Starfish Gold Studs", category: "Earrings", price: 390, cost: 145, image: "/products/product-01-1.webp", gallery: ["/products/product-01-2.webp"], tag: "New", description: "Sculptural starfish studs with a warm, sunlit gold finish.", stock: 12, active: true },
  { id: "AU-002", name: "Golden Hour Watch", category: "Watches", price: 490, cost: 190, image: "", video: "/products/product-02-preview.mp4", tag: "New", description: "A light-catching watch shown in motion in the original product video.", stock: 8, active: true },
  { id: "AU-003", name: "Papillon Butterfly Earrings", category: "Earrings", price: 420, cost: 160, image: "/products/product-03-1.webp", gallery: ["/products/product-03-2.webp"], description: "Delicate golden butterflies bring a playful touch to everyday dressing.", stock: 9, active: true },
  { id: "AU-004", name: "Golden Bloom Earrings", category: "Earrings", price: 450, cost: 175, image: "/products/product-04-1.webp", gallery: ["/products/product-04-2.webp"], tag: "Hand-finished", description: "Textured flower earrings with softly sculpted petals and a vintage feel.", stock: 6, active: true },
  { id: "AU-005", name: "Iridescent Petal Earrings", category: "Earrings", price: 520, cost: 205, image: "/products/product-05-1.webp", gallery: ["/products/product-05-2.webp", "/products/product-05-3.webp"], description: "A vivid flower silhouette with lustrous, colorful petals.", stock: 18, active: true },
  { id: "AU-006", name: "Plumeria Blossom Earrings", category: "Earrings", price: 420, cost: 160, image: "/products/product-06-1.webp", gallery: ["/products/product-06-2.webp"], description: "White plumeria blooms with a sunny center, inspired by warm garden days.", stock: 14, active: true },
  { id: "AU-007", name: "Amber Garden Ring", category: "Rings", price: 590, cost: 230, image: "/products/product-07-1.webp", gallery: ["/products/product-07-2.webp", "/products/product-07-3.webp", "/products/product-07-4.webp"], tag: "Statement", description: "A bold gold-tone ring centered with a warm amber-colored stone.", stock: 5, active: true },
  { id: "AU-008", name: "Blue Lagoon Flower Earrings", category: "Earrings", price: 490, cost: 190, image: "/products/product-08-1.webp", gallery: ["/products/product-08-2.webp"], description: "Layered blue, green, and cream petals make this pair a bright occasion piece.", stock: 7, active: true },
  { id: "AU-009", name: "Golden Hand Chain", category: "Bracelets", price: 650, cost: 250, image: "/products/product-09-1.webp", tag: "Statement", description: "A graceful hand harness linking a ring detail to a delicate wrist chain.", stock: 4, active: true },
  { id: "AU-010", name: "Garden Party Flower Earrings", category: "Earrings", price: 470, cost: 180, image: "/products/product-10-1.webp", gallery: ["/products/product-10-2.webp"], description: "Golden floral earrings presented in a keepsake-ready red gift box.", stock: 10, active: true },
  { id: "AU-011", name: "Twilight Shell Pendant Necklace", category: "Necklaces", price: 720, cost: 280, image: "/products/product-11-1.webp", gallery: ["/products/product-11-2.webp"], description: "A dark chain with three shell-like pendants in rich purple and bronze tones.", stock: 6, active: true },
  { id: "AU-012", name: "Golden Texture Bangle Set", category: "Bracelets", price: 690, cost: 265, image: "/products/product-12-1.webp", gallery: ["/products/product-12-2.webp"], description: "A set of three gold-tone bangles with distinct, tactile chain textures.", stock: 8, active: true },
  { id: "AU-013", name: "Heritage Hinged Bangle", category: "Bracelets", price: 780, cost: 300, image: "/products/product-13-1.webp", gallery: ["/products/product-13-2.webp", "/products/product-13-3.webp"], tag: "Limited", description: "An ornate gold-tone hinged bangle with detailed traditional-inspired openwork.", stock: 5, active: true },
  { id: "AU-014", name: "Mosaic Openwork Bangles", category: "Bracelets", price: 760, cost: 290, image: "/products/product-14-1.webp", gallery: ["/products/product-14-2.webp", "/products/product-14-3.webp"], description: "Openwork gold-tone bangles with intricate repeating motifs.", stock: 9, active: true },
];

export const productSlug = (name: string) => name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const migrateLegacyProduct = (product: Product): Product => product.id === "AU-002" && product.name === "Golden Hour Statement Earrings"
  ? { ...product, name: "Golden Hour Watch", category: "Watches", description: "A light-catching watch shown in motion in the original product video." }
  : product;

export const discountRate = (p: Product) => Math.min(90, Math.max(0, Number(p.discountPercent) || 0));
export const salePrice = (p: Product) => Math.round(p.price * (1 - discountRate(p) / 100) * 100) / 100;


const studioImages: Record<string,string> = Object.fromEntries(Array.from({length:14},(_,index)=>{const number=String(index+1).padStart(2,"0");return ["AU-"+String(index+1).padStart(3,"0"),"/images/studio-product-"+number+".webp"]}));
studioImages["AU-004"]="/images/aurora-bloom-studio.webp";
studioImages["AU-007"]="/images/aurora-ring-studio.webp";
studioImages["AU-013"]="/images/aurora-bangle-styling.webp";
export const migrateProduct = (product: Product): Product => {
 const migrated=migrateLegacyProduct(product);const studio=studioImages[product.id];
 const category=product.id==="AU-012"&&product.category==="Bracelets"?"Ensembles":migrated.category;
 if(!studio)return migrated;
 const originalImage=migrated.image;const isOriginal=!originalImage||originalImage.startsWith("/products/product-")||originalImage===studio;
 return {...migrated,category,image:isOriginal?studio:originalImage,gallery:[...new Set([...(isOriginal&&originalImage&&originalImage!==studio?[originalImage]:[]),...(migrated.gallery??[]),studio])].filter(image=>image!==(isOriginal?studio:originalImage))};
};
