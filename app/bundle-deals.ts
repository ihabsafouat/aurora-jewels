// Clearance bundle: any 2 of the gold-tone bracelets/sets (AU-007/012/013/014,
// all 89 DH) together for 149 DH. All pairs enumerated so the discount applies
// automatically whichever two the customer picks.
export const bundleDeals=[
 {id:"sets-12-13",title:"2 bracelets dorés — 149 DH",ids:["AU-012","AU-013"],price:149},
 {id:"sets-13-14",title:"2 bracelets dorés — 149 DH",ids:["AU-013","AU-014"],price:149},
 {id:"sets-12-14",title:"2 bracelets dorés — 149 DH",ids:["AU-012","AU-014"],price:149},
 {id:"sets-07-12",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-012"],price:149},
 {id:"sets-07-13",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-013"],price:149},
 {id:"sets-07-14",title:"2 bracelets dorés — 149 DH",ids:["AU-007","AU-014"],price:149},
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
