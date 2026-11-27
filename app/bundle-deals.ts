export const bundleDeals=[
 {id:"swan-tulipe",title:"Swan & Tulipe Duo",ids:["AU-015","AU-016"],price:79},
 {id:"flower-duo",title:"Flower Earring Duo",ids:["AU-005","AU-008"],price:119},
 {id:"golden-style",title:"Golden Style Trio",ids:["AU-007","AU-003"],price:149},
 {id:"swan-butterfly",title:"Swan & Butterfly Duo",ids:["AU-015","AU-003"],price:79},
 {id:"tulipe-petal",title:"Tulipe & Petal Duo",ids:["AU-016","AU-005"],price:99},
 {id:"shell-tulipe",title:"Shell & Tulipe Duo",ids:["AU-011","AU-016"],price:129},
 {id:"watch-swan",title:"Golden Hour & Swan Duo",ids:["AU-002","AU-015"],price:229},
 {id:"watch-tulipe",title:"Golden Hour & Tulipe Duo",ids:["AU-002","AU-016"],price:229},
 {id:"heritage-plumeria",title:"Heritage & Blossom Duo",ids:["AU-013","AU-006"],price:159},
 {id:"mosaic-butterfly",title:"Mosaic & Butterfly Duo",ids:["AU-014","AU-003"],price:149},
 {id:"texture-petal",title:"Texture & Petal Duo",ids:["AU-012","AU-005"],price:159},
 {id:"hand-swan",title:"Hand Chain & Swan Duo",ids:["AU-009","AU-015"],price:79},
] as const;
// Cover merchandise, packaging, a gift and a returns allowance. Advertising
// varies by order; these are offers, not a guarantee of profit after ad spend.
export function bundleIsViable(price:number,wholesale:number,separate:number){return price<separate&&price-wholesale-8-10-5>=20;}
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
