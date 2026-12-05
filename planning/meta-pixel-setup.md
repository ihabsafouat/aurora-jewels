# Meta Pixel + Conversions API — setup (10 min, one time)

The code is live in the repo. Until you paste your IDs, **nothing loads and nothing fires** — the site
behaves exactly as before. Two values turn it on:

| Value | Where it goes | Secret? |
|---|---|---|
| **Pixel ID** (numeric, ~15 digits) | `app/meta-pixel.ts` → `META_PIXEL_ID = "..."` (in code) | No — pixels ship publicly in every site |
| **Conversions API token** (long string) | Netlify env var `META_CAPI_TOKEN` | **Yes — never in code** |

Why two systems: the browser Pixel misses ~30–40% of events on mobile/iOS (ad-blockers, Safari). The
Conversions API sends the same events server-side as a backup. Both carry one shared `event_id` so Meta
**de-duplicates** — one purchase is never counted twice.

---

## Step 1 — Create the Pixel and get its ID

1. Go to **business.facebook.com** → **Events Manager** (left menu).
2. **Connect data sources** → **Web** → **Get started**. Name it `Aurora`.
3. Enter the site URL: `https://aurora-jewels.netlify.app`.
4. When asked how to install, choose **"Do it manually"** / skip — the code is already in the site.
5. Copy the **Pixel ID** (the big number near the dataset name).

Paste it into `app/meta-pixel.ts`:
```ts
export const META_PIXEL_ID = "1234567890123456"; // ← your number here
```

## Step 2 — Create the Conversions API token

1. In Events Manager, open the Aurora dataset → **Settings**.
2. Scroll to **Conversions API** → **Generate access token** → copy it (long string).

Add it to Netlify (**not** the code):
- Netlify → your Aurora site → **Site configuration** → **Environment variables** → **Add a variable**.
- Key: `META_CAPI_TOKEN`  ·  Value: *(paste the token)*  ·  Scopes: all.
- Save. (For local testing only, you can also put it in `.dev.vars` — already gitignored.)

## Step 3 — Ship it

```bash
git add app/meta-pixel.ts
git commit -m "Enable Meta Pixel"
git push
```
Netlify redeploys automatically (~2 min). The token is read from the env var at runtime — no code change needed for it.

## Step 4 — Verify (do this once after deploy)

1. Events Manager → Aurora dataset → **Test events** tab.
2. Open the live site in another tab, add an item to cart, start checkout, place a **test order**.
3. Within seconds you should see: **PageView**, **AddToCart**, **InitiateCheckout**, **Purchase**.
4. Each should show **two sources** — *Browser* and *Server* — collapsing into one "Deduplicated" row.
   If you see Server but not Browser, that's fine (ad-blocker on your machine). If you see neither,
   re-check the Pixel ID and that the deploy finished.

---

## What fires, and why it matters for ads

| Event | When | Used for |
|---|---|---|
| `PageView` | every page | retargeting audiences (visited the store) |
| `AddToCart` | add-to-cart tap | warm audience; mid-funnel optimisation |
| `InitiateCheckout` | "Continue to checkout" | abandoned-cart retargeting |
| `Purchase` | order placed (with value in **MAD** + phone, SHA-256 hashed) | the one that teaches Meta who buys — optimise ads for **Purchase**, not clicks |

**COD note:** `Purchase` fires when the order is *placed*, not when it's *delivered/paid*. In Morocco
COD you'll lose ~20–35% to cancellations/returns, so the ROAS Meta reports is **gross**. Judge real
profit from the ledger (delivered orders), not from the Ads Manager number. The ads-analyst agent's
"true CPA" accounts for this.

**Privacy:** only the phone is sent to the Conversions API, and only as an irreversible SHA-256 hash
(Meta's standard for matching). No names, no addresses. Consent banner choice is still respected.
