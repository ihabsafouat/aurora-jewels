import {withLifestyleImages,replaceProductImages,watchPhotos} from "./lifestyle-images";
import {applyConfirmedCostStock} from "./catalogue-cost-stock";
export type ProductVariant = { id:string; metal:"Gold"|"Silver"; color:{en:string;fr:string;ar:string}; hex:string; swatchColors?:string[]; images:string[]; stock?:number };
export type Product = { id: string; name: string; category: string; price: number; discountPercent?: number; giftOnly?:boolean; cost: number; image: string; variants?: ProductVariant[]; gallery?: string[]; video?: string; tag?: string; description: string; stock: number; active: boolean };

export const seedProducts: Product[] = [
  { id: "AU-001", name: "Starfish Gold Studs", category: "Earrings", price: 390, cost: 145, image: "/products/product-01-1.webp", gallery: ["/products/product-01-2.webp"], tag: "New", description: "Sculptural starfish studs with a warm, sunlit gold finish.", stock: 12, active: true },
  { id: "AU-002", name: "Golden Hour Watch", category: "Watches", price: 490, cost: 190, image: "", video: "/products/product-02-preview.mp4", tag: "New", description: "A light-catching watch shown in motion in the original product video.", stock: 8, active: true },
  { id: "AU-003", name: "Papillon Butterfly Earrings", category: "Earrings", price: 420, cost: 160, image: "/products/product-03-1.webp", gallery: ["/products/product-03-2.webp"], description: "Delicate golden butterflies bring a playful touch to everyday dressing.", stock: 9, active: true },
  { id: "AU-004", name: "Golden Bloom Earrings", category: "Earrings", price: 450, cost: 175, image: "/products/product-04-1.webp", gallery: ["/products/product-04-2.webp"], tag: "Hand-finished", description: "Textured flower earrings with softly sculpted petals and a vintage feel.", stock: 6, active: true },
  { id: "AU-005", name: "Iridescent Petal Earrings", category: "Earrings", price: 520, cost: 205, image: "/products/product-05-1.webp", gallery: ["/products/product-05-2.webp", "/products/product-05-3.webp"], description: "A vivid flower silhouette with lustrous, colorful petals.", stock: 18, active: true },
  { id: "AU-006", name: "Plumeria Blossom Earrings", category: "Earrings", price: 420, cost: 160, image: "/products/product-06-1.webp", gallery: ["/products/product-06-2.webp"], description: "White plumeria blooms with a sunny center, inspired by warm garden days.", stock: 14, active: true },
  { id: "AU-007", name: "Chain Ring & Bracelet Set", category: "Ensembles", price: 590, cost: 230, image: "/products/product-07-1.webp", gallery: ["/products/product-07-2.webp", "/products/product-07-3.webp", "/products/product-07-4.webp"], tag: "Statement", description: "A matching gold-tone ring and bracelet set with interlocking-link motifs and small clear pavé details. Includes both pieces.", stock: 5, active: true },
  { id: "AU-008", name: "Blue Lagoon Flower Earrings", category: "Earrings", price: 490, cost: 190, image: "/products/product-08-1.webp", gallery: ["/products/product-08-2.webp"], description: "Layered blue, green, and cream petals make this pair a bright occasion piece.", stock: 7, active: true },
  { id: "AU-009", name: "Golden Hand Chain", category: "Bracelets", price: 650, cost: 250, image: "/products/product-09-1.webp", tag: "Statement", description: "A graceful hand harness linking a ring detail to a delicate wrist chain.", stock: 4, active: true },
  { id: "AU-010", name: "Garden Party Flower Earrings", category: "Earrings", price: 470, cost: 180, image: "/products/product-10-1.webp", gallery: ["/products/product-10-2.webp"], description: "Golden floral earrings presented in a keepsake-ready red gift box.", stock: 10, active: true },
  { id: "AU-011", name: "Twilight Shell Pendant Necklace", category: "Necklaces", price: 720, cost: 280, image: "/products/product-11-1.webp", gallery: ["/products/product-11-2.webp"], description: "A dark chain with three shell-like pendants in rich purple and bronze tones.", stock: 6, active: true },
  { id: "AU-012", name: "Golden Texture Bangle Set", category: "Bracelets", price: 690, cost: 265, image: "/products/product-12-1.webp", gallery: ["/products/product-12-2.webp"], description: "A set of three gold-tone bangles with distinct, tactile chain textures.", stock: 8, active: true },
  { id: "AU-013", name: "Heritage Hinged Bangle", category: "Bracelets", price: 780, cost: 300, image: "/products/product-13-1.webp", gallery: ["/products/product-13-2.webp", "/products/product-13-3.webp"], tag: "Limited", description: "An ornate gold-tone hinged bangle with detailed traditional-inspired openwork.", stock: 5, active: true },
  { id: "AU-014", name: "Mosaic Openwork Bangles", category: "Bracelets", price: 760, cost: 290, image: "/products/product-14-1.webp", gallery: ["/products/product-14-2.webp", "/products/product-14-3.webp"], description: "Openwork gold-tone bangles with intricate repeating motifs.", stock: 9, active: true },
{"id":"AU-015","name":"Swan Crystal Pendant Necklace","category":"Necklaces","price":0,"cost":0,"stock":0,"active":false,"image":"/products/swan-gold-purple.jpg","gallery":["/products/swan-gold-pink.jpg"],"tag":"New","description":"A swan-shaped pendant with a clear-stone curved neck and colored marquise-shaped stones. Choose purple or pink in a gold-tone finish. Chain styling varies between the pictured options.","variants":[{"id":"swan-gold-purple","metal":"Gold","color":{"en":"Purple","fr":"Violet","ar":"بنفسجي"},"hex":"#8351a6","images":["/products/swan-gold-purple.jpg"]},{"id":"swan-gold-pink","metal":"Gold","color":{"en":"Pink","fr":"Rose","ar":"وردي"},"hex":"#e7acc4","images":["/products/swan-gold-pink.jpg"]}]},
{"id":"AU-016","name":"Tulipe Bracelet","category":"Bracelets","price":0,"cost":0,"stock":0,"active":false,"image":"/products/tulipe-gold-multicolor.jpg","gallery":["/products/tulipe-silver-blue.jpg","/products/tulipe-gold-red-green.jpg","/products/tulipe-gold-aqua.jpg"],"tag":"New","description":"A delicate tulip-inspired bracelet combining oval stones and leaf-shaped colored accents. Available in gold-tone multicolor, gold-tone red and green, gold-tone aqua, or silver-tone blue. Only the pictured metal and color combinations are offered.","variants":[{"id":"tulipe-gold-multicolor","metal":"Gold","color":{"en":"Multicolor","fr":"Multicolore","ar":"متعدد الألوان"},"hex":"#a96b85","swatchColors":["#b51f36","#e7b888","#7f9943","#8d76b6"],"images":["/products/tulipe-gold-multicolor.jpg"]},{"id":"tulipe-gold-red-green","metal":"Gold","color":{"en":"Red & green","fr":"Rouge et vert","ar":"أحمر وأخضر"},"hex":"#b3214d","swatchColors":["#c51248","#1f754c"],"images":["/products/tulipe-gold-red-green.jpg"]},{"id":"tulipe-gold-aqua","metal":"Gold","color":{"en":"Aqua","fr":"Bleu aqua","ar":"أزرق مائي"},"hex":"#249eb1","images":["/products/tulipe-gold-aqua.jpg"]},{"id":"tulipe-silver-blue","metal":"Silver","color":{"en":"Blue","fr":"Bleu","ar":"أزرق"},"hex":"#153f94","images":["/products/tulipe-silver-blue.jpg"]}]},
{"id":"AU-017","name":"Tulipe Rose Four-Piece Set","category":"Ensembles","price":184,"cost":75,"stock":1,"active":true,"image":"/products/tulipe-rose-four-piece-set-v1.webp","gallery":[],"tag":"Rose color preview","description":"A rose-pink Tulipe set with a necklace, bracelet, pearl-accent ring and one pair of tulip earrings in a gold-tone finish. The image is a rose-color preview of the same design."},
  { id: "AU-018", name: "Ribbon Hand Chain", category: "Bracelets", price: 39, cost: 15, image: "/products/ribbon-hand-chain-1.webp", tag: "New", description: "A delicate hand chain linking a bow ring to a beaded wrist chain with dainty bow charms. Gold-tone stainless steel.", stock: 2, active: true }
].map(product=>withLifestyleImages(applyConfirmedCostStock(product as Product)));

export const productSlug = (name: string) => name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const migrateLegacyProduct = (product: Product): Product => product.id === "AU-002" && product.name === "Golden Hour Statement Earrings"
  ? { ...product, name: "Golden Hour Watch", category: "Watches", description: "A light-catching watch shown in motion in the original product video." }
  : product;

export const discountRate = (p: Product) => Math.min(90, Math.max(0, Number(p.discountPercent) || 0));
export function availableStock(product:Product,variantId?:string){const variant=product.variants?.find(option=>option.id===variantId);return variant?.stock??product.stock;}
export const salePrice = (p: Product) => Math.round(p.price * (1 - discountRate(p) / 100) * 100) / 100;


const studioImages: Record<string,string> = Object.fromEntries(Array.from({length:14},(_,index)=>{const number=String(index+1).padStart(2,"0");return ["AU-"+String(index+1).padStart(3,"0"),"/images/studio-product-"+number+".webp"]}));
studioImages["AU-004"]="/images/aurora-bloom-studio.webp";
studioImages["AU-002"]=watchPhotos[0];
studioImages["AU-007"]="/images/lifestyle/au-007-studio-v2.webp";
studioImages["AU-013"]="/images/aurora-bangle-styling.webp";
export const migrateProduct = (product: Product): Product => {
 const migrated=replaceProductImages(migrateLegacyProduct(product));const studio=studioImages[product.id];
 const category=product.id==="AU-012"&&product.category==="Bracelets"?"Ensembles":migrated.category;
 if(!studio)return migrated;
 const originalImage=migrated.image;const isOriginal=!originalImage||originalImage.startsWith("/products/product-")||originalImage===studio;
 return replaceProductImages({...migrated,category,image:isOriginal?studio:originalImage,gallery:[...new Set([...(isOriginal&&originalImage&&originalImage!==studio?[originalImage]:[]),...(migrated.gallery??[]),studio])].filter(image=>image!==(isOriginal?studio:originalImage))});
};

export function optionPhotos(product:Product,variantId?:string):string[]{const variant=product.variants?.find(option=>option.id===variantId)||product.variants?.[0];return variant?variant.images:[product.image,...(product.gallery??[])].filter(Boolean)}

// Import the new catalogue entries once, preserving existing product edits and later deletions.
export function loadProductCatalogue():Product[]{
 const key="aurora-catalogue-nov26-import-v1";
 const saved=localStorage.getItem("aurora-products-v2");
 let catalogue:Product[];try{catalogue=saved?JSON.parse(saved):seedProducts}catch{catalogue=seedProducts}
 if(!localStorage.getItem(key)){
  const additions=seedProducts.filter(product=>["AU-015","AU-016"].includes(product.id));
  catalogue=[...catalogue,...additions.filter(product=>!catalogue.some(existing=>existing.id===product.id))];
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem(key,"1");
 }
 if(!localStorage.getItem("aurora-lifestyle-gallery-v1")){
  catalogue=catalogue.map(withLifestyleImages);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-lifestyle-gallery-v1","1");
 }
 if(!localStorage.getItem("aurora-lifestyle-corrections-v2")){
  catalogue=catalogue.map(replaceProductImages);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-lifestyle-corrections-v2","1");
 }
 if(!localStorage.getItem("aurora-earring-scale-v3")){
  catalogue=catalogue.map(replaceProductImages);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-earring-scale-v3","1");
 }
 if(!localStorage.getItem("aurora-watch-real-photos-v1")){
  catalogue=catalogue.map(product=>product.id==="AU-002"?{...product,image:watchPhotos[0],gallery:watchPhotos.slice(1)}:product);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-watch-real-photos-v1","1");
 }
 if(!localStorage.getItem("aurora-ocs-applied-v3")){
  catalogue=[...catalogue,...seedProducts.filter(product=>product.id==="AU-017"&&!catalogue.some(existing=>existing.id===product.id))];
  catalogue=catalogue.map(applyConfirmedCostStock);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-ocs-applied-v3","1");
 }
 if(!localStorage.getItem("aurora-free-delivery-prices-20261127-v1")){
  catalogue=catalogue.map(product=>{const recommendation=seedProducts.find(seed=>seed.id===product.id);return recommendation?{...product,price:recommendation.price,discountPercent:0}:product;});
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-free-delivery-prices-20261127-v1","1");
 }
 if(!localStorage.getItem("aurora-affordable-gift-prices-20261127-v1")){
  catalogue=catalogue.map(product=>{const recommendation=seedProducts.find(seed=>seed.id===product.id);return recommendation?{...product,price:recommendation.price,giftOnly:recommendation.giftOnly,discountPercent:0}:product;});
  try{const cart=JSON.parse(localStorage.getItem("aurora-cart")||"[]");localStorage.setItem("aurora-cart",JSON.stringify(cart.filter((item:{id:string})=>!catalogue.find(product=>product.id===item.id)?.giftOnly)));}catch{}
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-affordable-gift-prices-20261127-v1","1");
 }
 if(!localStorage.getItem("aurora-separate-delivery-20261127-v1")){
  catalogue=catalogue.map(product=>{const recommendation=seedProducts.find(seed=>seed.id===product.id);return recommendation?{...product,price:recommendation.price,discountPercent:0}:product;});
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-separate-delivery-20261127-v1","1");
 }
 if(!localStorage.getItem("aurora-tulipe-rose-photo-20261129-v1")){
  catalogue=catalogue.map(product=>product.id==="AU-017"?{...product,image:"/products/tulipe-rose-four-piece-set-v1.webp",gallery:[],description:"A rose-pink Tulipe set with a necklace, bracelet, pearl-accent ring and one pair of tulip earrings in a gold-tone finish. The image is a rose-color preview of the same design.",tag:"Rose color preview",active:true}:product);
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-tulipe-rose-photo-20261129-v1","1");
 }
 if(!localStorage.getItem("aurora-hand-chains-20261205-v1")){
  catalogue=[...catalogue,...seedProducts.filter(product=>product.id==="AU-018"&&!catalogue.some(existing=>existing.id===product.id))];
  localStorage.setItem("aurora-products-v2",JSON.stringify(catalogue));localStorage.setItem("aurora-hand-chains-20261205-v1","1");
 }
 return catalogue.map(migrateProduct);
}
