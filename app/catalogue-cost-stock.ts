import type {Product} from "./products";

// Owner-confirmed unit costs/counts, plus recommended retail prices.
// Earrings are stocked/priced per complete pair. Apply once to saved catalogues.
export const confirmedCostStock:Record<string,{cost:number;stock:number;price:number}>={
 "AU-001":{cost:5,stock:2,price:0},
 "AU-002":{cost:82,stock:1,price:149},
 "AU-003":{cost:15,stock:1,price:39},
 "AU-004":{cost:5,stock:2,price:0},
 "AU-005":{cost:20,stock:2,price:45},
 "AU-006":{cost:20,stock:1,price:45},
 "AU-007":{cost:45,stock:1,price:89},
 "AU-008":{cost:20,stock:3,price:45},
 "AU-009":{cost:15,stock:5,price:39},
 "AU-010":{cost:5,stock:1,price:0},
 "AU-011":{cost:38,stock:1,price:69},
 "AU-012":{cost:45,stock:1,price:89},
 "AU-013":{cost:45,stock:1,price:89},
 "AU-014":{cost:45,stock:1,price:89},
 "AU-015":{cost:15,stock:2,price:39},
 "AU-016":{cost:15,stock:4,price:39},
 "AU-017":{cost:75,stock:1,price:139},
 "AU-018":{cost:15,stock:2,price:39},
};
export function applyConfirmedCostStock(product:Product):Product{
 const values=confirmedCostStock[product.id];if(!values)return product;
 const variantStock=product.id==="AU-015"||product.id==="AU-016";
 return {...product,...values,giftOnly:["AU-001","AU-004","AU-010"].includes(product.id),discountPercent:0,...(variantStock?{active:true,variants:product.variants?.map(variant=>({...variant,stock:1}))}:{})};
}
