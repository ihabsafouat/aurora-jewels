"use client";

import Link from "next/link";
import {Heart,Plus} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import "./product-card.css";
import "./product-previews.css";
import {type Product,productSlug,salePrice,discountRate} from "./products";

export default function StoreProductCard({product,onAdd}:{product:Product;onAdd:(product:Product)=>void}){
 const price=(value:number)=>`${value.toLocaleString("fr-MA")} DH`;
 return <Card role="article" className="product-card aurora-product-card"><div className="product-media-card">
  <Link className="product-image" href={`/products/${productSlug(product.name)}`} aria-label={`View ${product.name}`}>
   {product.video&&!product.image?<video src={product.video} muted autoPlay loop playsInline preload="none" aria-label={product.name}/>:<><img className="card-primary" src={product.image} alt={product.name} loading="lazy" decoding="async" width={600} height={740}/>{product.gallery?.[0]&&<img className="card-secondary" src={product.gallery[0]} alt="" loading="lazy" decoding="async" width={600} height={740}/>}</>}
  </Link>
  {discountRate(product)>0?<span className="product-tag sale-badge">{discountRate(product)}% OFF</span>:product.tag&&<span className="product-tag">{product.tag}</span>}
  <Heart size={18} className="heart-icon" aria-hidden="true"/>
  <Button type="button" className="hover-quick-add" disabled={product.stock<1} onClick={()=>onAdd(product)}><Plus size={15}/>{product.stock>0?(product.variants?.length?"Choose options":"Quick add"):"Out of stock"}</Button>
 </div><div className="product-info"><div><span className="product-category">{product.category}</span><Link className="product-name" href={`/products/${productSlug(product.name)}`}>{product.name}</Link></div><span className="product-price">{price(salePrice(product))}{discountRate(product)>0&&<del>{price(product.price)}</del>}</span></div><span className="product-metal">Acier inoxydable · ne noircit pas</span></Card>;
}
