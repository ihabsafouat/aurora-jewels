// Courier rates confirmed by the owner. Rural addresses use the rural rate,
// including addresses outside a major city's urban delivery area.
export const deliveryZones=[
 {id:"casablanca",label:"Casablanca",fee:20},
 {id:"major-city",label:"Other major cities",fee:35},
 {id:"rural",label:"Rural areas",fee:45},
] as const;
export type DeliveryZone=typeof deliveryZones[number]["id"];
export function deliveryQuote(zone:string):number|null{
 return deliveryZones.find(option=>option.id===zone)?.fee??null;
}
