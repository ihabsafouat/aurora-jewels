// Aurora bundle offers. Each "deal" is a set of product ids sold together at `price`.
// Pairs are enumerated so the saving applies automatically whichever pieces the customer
// picks (bundleSavings, in the cart). `featured` deals show on the home page; product
// pages show every deal that contains the current product.
export type BundleDeal={id:string;title:string;ids:string[];price:number;featured?:boolean};
export const bundleDeals:BundleDeal[]=[
 // Gold-tone bracelet / bangle duos — any 2 of the 89 DH pieces for 149 DH (ad-grade margin).
 {id:"sets-12-13",title:"2 bracelets dorés — 149 DH",ids:["AU-012","AU-013"],price:149},
 {id:"sets-13-14",title:"2 bracelets dorés — 149 DH",ids:["AU-013","AU-014"],price:149,featured:true},
 {id:"sets-12-14",title:"2 bracelets dorés — 149 DH",ids:["AU-012","AU-014"],price:149},
 {id:"sets-07-12",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-012"],price:149},
 {id:"sets-07-13",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-013"],price:149},
 {id:"sets-07-14",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-014"],price:149},
 // Tulipe bracelet + Swan necklace parure.
 {id:"tulipe-swan",title:"Tulipe + Swan — 69 DH",ids:["AU-016","AU-015"],price:69,featured:true},
 // Hand-chain looks (hand chain + a complementary piece to stack).
 {id:"main-tulipe",title:"Main dorée + Tulipe — 69 DH",ids:["AU-009","AU-016"],price:69},
 {id:"main-swan",title:"Main dorée + Swan — 69 DH",ids:["AU-009","AU-015"],price:69},
 // Two hand-chain styles — mix the Golden and the Ribbon (bow).
 {id:"main-duo",title:"Duo bracelets main — 69 DH",ids:["AU-009","AU-018"],price:69,featured:true},
 {id:"bow-tulipe",title:"Ruban + Tulipe — 69 DH",ids:["AU-018","AU-016"],price:69},
 {id:"bow-swan",title:"Ruban + Swan — 69 DH",ids:["AU-018","AU-015"],price:69},
 // Two pairs of earrings for 69 DH — any 2 of the 39–45 DH pairs.
 {id:"ear-03-05",title:"2 paires de boucles — 69 DH",ids:["AU-003","AU-005"],price:69},
 {id:"ear-03-06",title:"2 paires de boucles — 69 DH",ids:["AU-003","AU-006"],price:69},
 {id:"ear-03-08",title:"2 paires de boucles — 69 DH",ids:["AU-003","AU-008"],price:69},
 {id:"ear-05-06",title:"2 paires de boucles — 69 DH",ids:["AU-005","AU-006"],price:69},
 {id:"ear-05-08",title:"2 paires de boucles — 69 DH",ids:["AU-005","AU-008"],price:69,featured:true},
 {id:"ear-06-08",title:"2 paires de boucles — 69 DH",ids:["AU-006","AU-008"],price:69},
 // Watch sets — one watch in stock, so whichever add-on the customer picks triggers the set.
 {id:"watch-07",title:"Montre + parure dorée — 199 DH",ids:["AU-002","AU-007"],price:199},
 {id:"watch-12",title:"Montre + parure dorée — 199 DH",ids:["AU-002","AU-012"],price:199},
 {id:"watch-13",title:"Montre + parure dorée — 199 DH",ids:["AU-002","AU-013"],price:199,featured:true},
 {id:"watch-14",title:"Montre + parure dorée — 199 DH",ids:["AU-002","AU-014"],price:199},
 {id:"watch-tulipe",title:"Montre + bijou offert — 169 DH",ids:["AU-002","AU-016"],price:169},
 {id:"watch-swan",title:"Montre + bijou offert — 169 DH",ids:["AU-002","AU-015"],price:169},
 {id:"watch-main",title:"Montre + bijou offert — 169 DH",ids:["AU-002","AU-009"],price:169},
 {id:"watch-bow",title:"Montre + bijou offert — 169 DH",ids:["AU-002","AU-018"],price:169},
];
// Clearance / warm-sold duos: cover packaging (8) + misc (5) and keep at least 15 DH net.
// Opened-return allowance is ~0 for warm/organic clearance; the ad-grade bundles (the 149/199
// watch & bangle sets) carry far larger margins that absorb ad cost incl. 20% TVA.
export function bundleIsViable(price:number,wholesale:number,separate:number){return price<separate&&price-wholesale-8-5>=15;}
export type BundleLine={id:string;qty:number;price:number;cost:number};
// Select the largest genuine saving without reusing the same physical units.
export function bundleSavings(lines:BundleLine[]){
 const quantities=new Map<string,number>(),prices=new Map<string,number>(),costs=new Map<string,number>();
 for(const line of lines){quantities.set(line.id,(quantities.get(line.id)||0)+line.qty);prices.set(line.id,line.price);costs.set(line.id,line.cost);}
 const offers=bundleDeals.map(offer=>({...offer,saving:offer.ids.reduce((n,id)=>n+(prices.get(id)||0),0)-offer.price,wholesale:offer.ids.reduce((n,id)=>n+(costs.get(id)||0),0)})).filter(offer=>bundleIsViable(offer.price,offer.wholesale,offer.price+offer.saving));
 const keys=[...quantities.keys()].sort(),memo=new Map<string,number>();
 const best=(remaining:Map<string,number>):number=>{const key=keys.map(id=>remaining.get(id)||0).join(',');const cached=memo.get(key);if(cached!==undefined)return cached;let saving=0;for(const offer of offers){if(!offer.ids.every(id=>(remaining.get(id)||0)>0))continue;const next=new Map(remaining);for(const id of offer.ids)next.set(id,next.get(id)!-1);saving=Math.max(saving,offer.saving+best(next));}memo.set(key,saving);return saving;};
 return Math.round(best(quantities)*100)/100;
}
export function discountedLineTotals(lines:{price:number;qty:number}[],discount:number){const gross=lines.map(line=>Math.round(line.price*line.qty*100)),total=gross.reduce((n,x)=>n+x,0),reductionTotal=Math.max(0,Math.min(total,Math.round(discount*100)));let remaining=reductionTotal;return gross.map((value,index)=>{const reduction=index===gross.length-1?remaining:Math.floor(reductionTotal*value/Math.max(1,total));remaining-=reduction;return (value-reduction)/100;});}
