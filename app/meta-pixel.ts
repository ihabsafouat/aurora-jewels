// ── Meta (Facebook/Instagram) Pixel + Conversions API ──────────────────
// Paste your numeric Pixel ID here after setup — see planning/meta-pixel-setup.md.
// The Pixel ID is public (it ships in the page, like every site's pixel), so it's fine in code.
// The Conversions API token is NOT here — it lives only in the server env var META_CAPI_TOKEN.
// While META_PIXEL_ID is empty, nothing loads and nothing fires.
export const META_PIXEL_ID = "";

type EventData = Record<string, unknown>;

// Fires a Meta event in the browser Pixel AND, in parallel, server-side through the Conversions API,
// sharing one event_id so Meta de-duplicates the two. Safe no-op until the Pixel ID is set.
export function metaEvent(name: string, data: EventData = {}, userData?: { phone?: string }) {
  if (typeof window === "undefined" || !META_PIXEL_ID) return;
  const eventId =
    typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  const w = window as unknown as { fbq?: (...args: unknown[]) => void };
  if (w.fbq) w.fbq("track", name, data, { eventID: eventId });
  fetch("/api/meta", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, data, eventId, userData, url: location.href }),
  }).catch(() => undefined);
  return eventId;
}
