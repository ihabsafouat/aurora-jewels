// Aurora's public contact channels. Change them here and the whole site follows.
export const WHATSAPP_NUMBER = "212626381080";
export const WHATSAPP_DISPLAY = "+212 6 26 38 10 80";
export const INSTAGRAM_URL = "https://www.instagram.com/aurora_morroco/";
export const INSTAGRAM_HANDLE = "@aurora_morroco";

// Order notifications (Telegram + email + Google Sheet log).
// Paste the Google Apps Script web-app URL here after setup — see planning/order-notifications-setup.md.
// While it is empty, nothing is sent and the site works exactly as before.
export const ORDER_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbze1xfGQgEkczcxd3Qd48vW1etc_cWBNn8g7j4a7fnVS3Kf09AAc78JGCKi7emzdhQM/exec";
// Optional: a word you also set in the script, so only your site can post orders. Leave "" to skip.
export const ORDER_WEBHOOK_SECRET = "";

export function whatsappLink(text?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

type OrderForMessage = {
  id: string;
  first: string;
  last: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; price: number }[];
  shippingFee?: number;
  total: number;
  deliveryLocation?: string;
};

const dh = (value: number) => `${Math.round(value * 100) / 100} DH`;

// Message the customer sends us to confirm a cash-on-delivery order.
export function orderWhatsAppText(order: OrderForMessage) {
  const lines = order.items.map(item => `• ${item.qty} × ${item.name} — ${item.price ? dh(item.price * item.qty) : "cadeau 🎁"}`);
  return [
    `Salam Aurora 🌸 Bghit nconfirmi la commande ${order.id}:`,
    ...lines,
    `Livraison: ${dh(order.shippingFee ?? 0)}`,
    `Total: ${dh(order.total)} (paiement à la livraison)`,
    "",
    `Nom: ${order.first} ${order.last}`,
    `Tél: ${order.phone}`,
    `Adresse: ${order.address}`,
  ].join("\n");
}

// Backup copy of every order in Netlify Forms (Netlify dashboard → Forms → "order"),
// so an order is never lost even if the customer does not send the WhatsApp message.
export function saveOrderToNetlify(order: OrderForMessage) {
  const body = new URLSearchParams({
    "form-name": "order",
    order_id: order.id,
    name: `${order.first} ${order.last}`,
    phone: order.phone,
    address: order.address,
    items: order.items.map(item => `${item.qty} x ${item.name} (${item.price} DH)`).join(" | "),
    delivery: String(order.shippingFee ?? 0),
    total: String(order.total),
  });
  return fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  }).catch(() => undefined);
}

// Sends the order to your Google Apps Script, which logs it to a Google Sheet,
// emails you, and pings your Telegram. text/plain keeps it a "simple" request (no CORS preflight);
// we do not read the reply, so a blocked response does not matter — the order still arrives.
export function saveOrderToWebhook(order: OrderForMessage) {
  if (!ORDER_WEBHOOK_URL) return;
  const payload = {
    secret: ORDER_WEBHOOK_SECRET,
    id: order.id,
    name: `${order.first} ${order.last}`,
    phone: order.phone,
    city: order.deliveryLocation ?? "",
    address: order.address,
    items: order.items.map(item => ({ name: item.name, qty: item.qty, price: item.price })),
    shippingFee: order.shippingFee ?? 0,
    total: order.total,
  };
  return fetch(ORDER_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  }).catch(() => undefined);
}
