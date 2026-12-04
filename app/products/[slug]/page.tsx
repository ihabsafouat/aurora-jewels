"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {VariantSwatches} from "../../ProductVariants";
import {SiteHeader,SiteFooter} from "../../SiteChrome";
import BundleOffers,{type BundleSelection} from "../../BundleOffers";
import {mergeBundleIntoCart} from "../../bundle-cart";
import ProductReviews from "../../ProductReviews";
import WatchVideos from "../../WatchVideos";
import "../../product-previews.css";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Gift, Gem, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { translateText, type Language } from "../../i18n";
import { seedProducts, type Product, productSlug, migrateProduct, loadProductCatalogue, salePrice, discountRate, optionPhotos, availableStock } from "../../products";

const formatMad = (value: number) => `${value.toLocaleString("fr-MA")} DH`;

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const [product, setProduct] = useState<Product | null>(null);
  const [catalog, setCatalog] = useState<Product[]>(seedProducts.map(migrateProduct));
  const [language, setLanguage] = useState<Language>("ar");
  const [selectedImage, setSelectedImage] = useState("");
  const [showVideo,setShowVideo]=useState(false);
  const [zoomOpen,setZoomOpen] = useState(false);
  const [variantId,setVariantId]=useState("");
  const [bundleError,setBundleError]=useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("aurora-language");
    if (savedLanguage === "en" || savedLanguage === "fr" || savedLanguage === "ar") setLanguage(savedLanguage);

    const seed = seedProducts.find(item => productSlug(item.name) === slug)
      ?? (slug === "amber-garden-ring" ? seedProducts.find(item=>item.id==="AU-007") : undefined)
      ?? (slug === "golden-hour-statement-earrings" ? seedProducts.find(item => item.id === "AU-002") : undefined);
    const savedProducts = localStorage.getItem("aurora-products-v2");
    const products = loadProductCatalogue();
    setCatalog(products);
    const match = products.find(item => seed ? item.id === seed.id : productSlug(item.name) === slug) || (!savedProducts ? seed : undefined);
    setProduct(match ?? null);
    setVariantId(match?.variants?.[0]?.id||"");
    setSelectedImage(match?.image ?? "");
    setQuantity(1);setShowVideo(false);
  }, [slug]);

  useEffect(() => {
    localStorage.setItem("aurora-language", language);
    document.documentElement.lang = language === "fr" ? "fr-MA" : language === "ar" ? "ar-MA" : "en-MA";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = product ? `${translateText(product.name, language)} — Aurora` : "Aurora — Jewelry";
  }, [language, product]);

  useEffect(()=>{const sync=()=>{try{const saved=localStorage.getItem("aurora-products-v2");if(!saved)return;const next=(JSON.parse(saved) as Product[]).map(migrateProduct);setCatalog(next);setProduct(current=>next.find(item=>item.id===current?.id)||null)}catch{}};window.addEventListener("storage",sync);window.addEventListener("aurora-inventory",sync);return()=>{window.removeEventListener("storage",sync);window.removeEventListener("aurora-inventory",sync)}},[]);
  const t = (value: string) => language === "en" ? value : translateText(value, language);
  const selectedVariant=product?.variants?.find(v=>v.id===variantId)||product?.variants?.[0];
  const selectedStock=product?availableStock(product,variantId):0;
  const purchasable=!!product?.active&&!product.giftOnly&&selectedStock>0;
  const showWatchCarousel=slug==="golden-hour-watch"&&product?.id==="AU-002";
  const photos = product ? optionPhotos(product,variantId) : [];
  const shownImage = photos.includes(selectedImage) ? selectedImage : photos[0];
  const relatedProducts = product ? catalog.filter(item => item.active && !item.giftOnly && item.id !== product.id).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4) : [];
  const addBundle=(items:BundleSelection[])=>{
    try{const latest=loadProductCatalogue();const cart=JSON.parse(localStorage.getItem("aurora-cart")||"[]");const next=mergeBundleIntoCart(latest,cart,items);localStorage.setItem("aurora-cart",JSON.stringify(next));window.dispatchEvent(new Event("aurora-cart"));window.location.assign("/?panel=cart");}
    catch{setCatalog(loadProductCatalogue());setBundleError(t("Not enough stock to complete this order."));}
  };
  const movePhoto = (direction: number) => {
    if (photos.length < 2) return;
    const currentIndex = Math.max(0, photos.indexOf(shownImage));
    setSelectedImage(photos[(currentIndex + direction + photos.length) % photos.length]);
  };
  if (!product) return <main className="standalone-product-page"><SiteHeader language={language} onLanguage={setLanguage}/><div className="standalone-product-inner"><Link href="/collection" className="standalone-back"><ArrowLeft size={16}/>{t("Back to collection")}</Link><h1>{t("Product not found")}</h1><p>{t("This piece may no longer be available.")}</p></div><SiteFooter language={language}/></main>;

  return <main className="standalone-product-page" dir={language === "ar" ? "rtl" : "ltr"}>
    <SiteHeader language={language} onLanguage={setLanguage}/>
    <div className="standalone-product-inner">
      {!product.active&&<p className="product-draft-note">{t("Draft preview — not available for purchase yet.")}</p>}
      <nav className="product-breadcrumb"><Link href="/collection">{t("Collection")}</Link><span>/</span><span>{t(product.category)}</span><span>/</span><b>{t(product.name)}</b></nav>
      <section className="standalone-product-layout">
        <div className="standalone-media-column">
          <div className="standalone-product-media">
            {product.video && showVideo ? <video src={product.video} controls playsInline muted autoPlay aria-label={t(product.name)}/> : <button className="gallery-zoom" onClick={()=>setZoomOpen(true)} aria-label={t("Enlarge image")}><img src={shownImage || product.image} alt={t(product.name)}/><span>{t("Click to enlarge")}</span></button>}
            {product.tag && <span className="standalone-media-tag">{t(product.tag)}</span>}
            {!showVideo && photos.length > 1 && <div className="standalone-gallery-arrows"><button type="button" onClick={() => movePhoto(-1)} aria-label={t("Previous image")}><ChevronLeft size={22}/></button><button type="button" onClick={() => movePhoto(1)} aria-label={t("Next image")}><ChevronRight size={22}/></button></div>}
          </div>
          {photos.length > 1 && <div className="standalone-thumbnails">{photos.map((photo, index) => <button key={photo} className={photo === shownImage ? "active" : ""} onClick={() => {setSelectedImage(photo);setShowVideo(false)}} aria-label={`${t("View product photo")} ${index + 1}`}><img src={photo} alt=""/></button>)}</div>}
          {showWatchCarousel&&<a className="text-link watch-video-jump" href="#watch-videos">{t("View all 9 videos")} <ArrowRight size={15}/></a>}
          <div className="standalone-editorial-note"><span>✳</span><p>{t("A considered detail, chosen to make the everyday feel special.")}</p></div>
        </div>
        <article className="standalone-product-copy">
          <div className="standalone-product-kicker"><span className="eyebrow">Acier inoxydable · ne noircit pas</span><span className="standalone-product-code">{t("STYLE")} {product.id}</span></div>
          <span className="standalone-category-label">{t(product.category)}</span>
          <h1>{t(product.name)}</h1>
          <div className="standalone-rating-line"><span className="standalone-stars">✳</span><span>{t("Selected by Aurora")}</span></div>
          <div className="sale-price-line"><span className="standalone-product-price">{!product.active&&product.price===0?t("Price to be confirmed"):product.giftOnly?t("Complimentary gift — not sold separately"):formatMad(salePrice(product))}</span>{discountRate(product)>0&&<><del>{formatMad(product.price)}</del><span className="sale-pill">{discountRate(product)}% OFF</span></>}</div>
          <p className="standalone-description">{t(product.description)}</p>
          {product.variants?.length? <VariantSwatches variants={product.variants} selected={selectedVariant} language={language} onChange={variant=>{setVariantId(variant.id);setQuantity(1);setSelectedImage(variant.images[0]||"");setShowVideo(false);setZoomOpen(false)}}/>:null}
          <div className="standalone-buy-card">
            <span className={purchasable ? "standalone-stock in-stock" : "standalone-stock out-stock"}><i/>{purchasable ? t("Available to order") : t("Currently unavailable")}</span>
            <div className="standalone-purchase-row"><div className="standalone-quantity" aria-label={t("Quantity")}><button type="button" disabled={quantity <= 1} onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label={t("Decrease quantity")}><Minus size={14}/></button><span>{quantity}</span><button type="button" disabled={quantity >= Math.max(1, selectedStock)} onClick={() => setQuantity(value => Math.min(Math.max(1, selectedStock), value + 1))} aria-label={t("Increase quantity")}><Plus size={14}/></button></div><Link aria-disabled={!purchasable} className={`button button-black standalone-add${!purchasable ? " disabled" : ""}`} href={purchasable ? `/?add=${encodeURIComponent(product.id)}&qty=${quantity}${selectedVariant?`&variant=${encodeURIComponent(selectedVariant.id)}`:""}#collection` : "#availability"}>{purchasable ? t("Add to bag") : t("Sold out")} <span>{formatMad(salePrice(product) * quantity)}</span><ArrowRight size={15}/></Link></div>
            <Link className={`button button-green buy-now-button${!purchasable?" disabled":""}`} aria-disabled={!purchasable} href={purchasable?`/?add=${encodeURIComponent(product.id)}&qty=${quantity}${selectedVariant?`&variant=${encodeURIComponent(selectedVariant.id)}`:""}&buy=1`:"#availability"}>{t("Buy now")}</Link><div className="standalone-checkout-note"><ShieldCheck size={15}/>{t("Secure checkout · Cash on delivery")}</div>
          </div>
          <div className="standalone-benefit-row"><span><Gift size={16}/>{t("Gift wrapped with care, at no extra cost")}</span><span><Truck size={16}/>{t("Delivery calculated at checkout")}</span></div>
          <div className="standalone-details-list">
            <details open><summary>{t("The piece")}</summary><p>{t(product.description)}</p><dl><div><dt>{t("Category")}</dt><dd>{t(product.category)}</dd></div><div><dt>{t("Product code")}</dt><dd>{product.id}</dd></div><div><dt>{t("Collection")}</dt><dd>Aurora Atelier</dd></div></dl></details>
            <details><summary>{t("Care & keeping")}</summary><p>{t("Keep your piece away from water, perfume, and lotions. Store it in a soft pouch and polish gently with a clean, dry cloth.")}</p></details>
            <details><summary>{t("Delivery & support")}</summary><p>{t("Casablanca: 20 DH. Other major cities: 35 DH. Rural areas: 45 DH. Delivery is added at checkout.")}</p></details>
          </div>
        </article>
      </section>
      {product.active&&!product.giftOnly&&<><BundleOffers products={catalog} language={language} productId={product.id} variantId={variantId} onAdd={addBundle}/>{bundleError&&<p role="alert" className="bundle-error">{bundleError}</p>}</>}
      {showWatchCarousel&&<WatchVideos language={language}/>}
      <section className="product-editorial"><div><span className="eyebrow">Acier inoxydable · ne noircit pas</span><h2>{t("Details to fall for")}</h2><p>{t(product.description)}</p><Link className="button button-outline" href="/contact">{t("Ask about this piece")}</Link></div><img src={selectedVariant?.images[1]||selectedVariant?.images[0]||product.gallery?.[0]||product.image||"/images/aurora-muse-editorial.webp"} alt={t(product.name)} loading="lazy"/></section><section className="product-service-cards"><article><Truck/><h3>{t("Delivery across Morocco")}</h3><p>{t("Delivery calculated at checkout")}</p></article><article><ShieldCheck/><h3>{t("Cash on delivery")}</h3><p>{t("Pay when your order arrives.")}</p></article><article><Gift/><h3>{t("Here to help")}</h3><p><Link href="/contact">{t("Ask about this piece")}</Link></p></article></section><details className="product-return-details"><summary>{t("Returns & exchanges")}</summary><p>{t("Contact Aurora before sending an item back so the team can confirm the return or exchange steps for your order.")}</p><Link href="/contact">{t("Contact")}</Link></details><div className="mobile-buy-bar"><span>{t(product.name)}<b>{formatMad(salePrice(product))}</b></span><Link className="button button-black" aria-disabled={!purchasable} href={purchasable?`/?add=${encodeURIComponent(product.id)}&qty=${quantity}${selectedVariant?`&variant=${encodeURIComponent(selectedVariant.id)}`:""}`:"#availability"}>{t("Add to bag")}</Link><Link className="button button-green buy-now-button" aria-disabled={!purchasable} href={purchasable?`/?add=${encodeURIComponent(product.id)}&qty=${quantity}${selectedVariant?`&variant=${encodeURIComponent(selectedVariant.id)}`:""}&buy=1`:"#availability"}>{t("Buy now")}</Link></div>{zoomOpen&&<div className="image-lightbox" role="dialog" aria-modal="true" aria-label={t("Product image")} onClick={()=>setZoomOpen(false)}><button autoFocus className="lightbox-close" onClick={()=>setZoomOpen(false)} onKeyDown={e=>{if(e.key==="Escape")setZoomOpen(false)}} aria-label={t("Close")}>×</button><img src={shownImage} alt={t(product.name)} onClick={e=>e.stopPropagation()}/></div>}
      <ProductReviews productId={product.id} language={language}/>
      {relatedProducts.length > 0 && <section className="standalone-related"><div className="standalone-related-heading"><div><span className="eyebrow">{t("AURORA, CURATED FOR YOU")}</span><h2>{t("You may also love")}</h2><p>{t("A few more pieces to explore from the Aurora collection.")}</p></div></div><div className="standalone-related-window" role="region" aria-label={t("Related products carousel")}><div className="standalone-related-grid" dir="ltr">{[0,1].map(group=><div className="standalone-related-group" key={group} aria-hidden={group===1}>{relatedProducts.map((item,index)=><Link href={`/products/${productSlug(item.name)}`} className="standalone-related-card" key={`${group}-${item.id}`} dir={language === "ar" ? "rtl" : "ltr"} tabIndex={group===0?0:-1} role={group===0?"group":undefined} aria-roledescription={group===0?t("slide"):undefined} aria-label={group===0?`${index+1} / ${relatedProducts.length}`:undefined}><div className="standalone-related-image">{item.video&&!item.image?<video src={item.video} muted autoPlay loop playsInline aria-label={t(item.name)}/>:<><img className="card-primary" src={item.image} alt={t(item.name)} loading="lazy" decoding="async"/>{item.gallery?.[0]&&<img className="card-secondary" src={item.gallery[0]} alt="" loading="lazy"/>}</>}</div><span className="standalone-related-category">{t(item.category)}</span><span className="standalone-related-name">{t(item.name)}</span><span className="standalone-related-price">{formatMad(salePrice(item))}</span></Link>)}</div>)}</div></div></section>}
    </div>
    <SiteFooter language={language}/>
  </main>;
}
