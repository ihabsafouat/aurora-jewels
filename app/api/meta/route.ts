import { META_PIXEL_ID } from "../../meta-pixel";

// Conversions API forwarder: receives an event from the browser and sends it server-side to Meta,
// with the same event_id the Pixel used (so Meta de-duplicates). The token lives only in env.
const noStore = { "Cache-Control": "no-store" };

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value.trim().toLowerCase()));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("0")) d = "212" + d.slice(1);
  return d;
}

export async function POST(request: Request) {
  const token = process.env.META_CAPI_TOKEN;
  if (!META_PIXEL_ID || !token) return Response.json({ ok: false, skipped: true }, { headers: noStore });

  let body: { name?: string; data?: Record<string, unknown>; eventId?: string; userData?: { phone?: string }; url?: string };
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid request", { status: 400 });
  }
  if (!body.name) return new Response("Invalid request", { status: 400 });

  const user_data: Record<string, unknown> = {
    client_user_agent: request.headers.get("user-agent") || undefined,
    client_ip_address:
      request.headers.get("x-nf-client-connection-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      undefined,
  };
  if (body.userData?.phone) user_data.ph = await sha256(normalizePhone(body.userData.phone));

  const payload = {
    data: [
      {
        event_name: body.name,
        event_time: Math.floor(Date.now() / 1000),
        event_id: body.eventId,
        action_source: "website",
        event_source_url: body.url,
        user_data,
        custom_data: body.data || {},
      },
    ],
  };

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return Response.json({ ok: res.ok }, { headers: noStore });
  } catch {
    return Response.json({ ok: false }, { headers: noStore });
  }
}
