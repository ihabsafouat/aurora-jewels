import type {Product} from "./products";

// Owner-confirmed unit costs/counts, plus recommended retail prices.
// Earrings are stocked/priced per complete pair. Apply once to saved catalogues.
export const confirmedCostStock:Record<string,{cost:number;stock:number;price:number}>={
 "AU-001":{cost:5,stock:2,price:0},
 "AU-002":{cost:82,stock:1,price:204},
 "AU-003":{cost:15,stock:1,price:44},
 "AU-004":{cost:5,stock:2,price:0},
 "AU-005":{cost:20,stock:2,price:64},
 "AU-006":{cost:20,stock:1,price:64},
 "AU-007":{cost:45,stock:1,price:114},
 "AU-008":{cost:20,stock:3,price:64},
 "AU-009":{cost:15,stock:1,price:44},
 "AU-010":{cost:5,stock:1,price:0},
 "AU-011":{cost:38,stock:1,price:94},
 "AU-012":{cost:45,stock:1,price:114},
 "AU-013":{cost:45,stock:1,price:114},
 "AU-014":{cost:45,stock:1,price:114},
 "AU-015":{cost:15,stock:2,price:44},
 "AU-016":{cost:15,stock:4,price:44},
 "AU-017":{cost:75,stock:1,price:184},
};
export function applyConfirmedCostStock(product:Product):Product{
 const values=confirmedCostStock[product.id];if(!values)return product;
 const variantStock=product.id==="AU-015"||product.id==="AU-016";
 return {...product,...values,giftOnly:["AU-001","AU-004","AU-010"].includes(product.id),discountPercent:0,...(variantStock?{active:true,variants:product.variants?.map(variant=>({...variant,stock:1}))}:{})};
}
