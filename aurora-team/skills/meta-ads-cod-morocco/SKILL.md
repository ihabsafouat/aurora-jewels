---
name: meta-ads-cod-morocco
description: Playbook for Facebook/Instagram ads for a cash-on-delivery jewelry brand in Morocco - account setup, campaign structure, test budgets, kill and scale rules, and how to measure true CPA. Use when planning, launching or judging Aurora's ads.
---

# Meta ads for COD jewelry in Morocco

## Setup
Business Manager, verified domain, Pixel + Conversions API, Purchase event with value in MAD.
Pay with a card that works for Meta; note FX fees in the ledger.

## TVA — 20% on every dirham of ad spend (Morocco, since 1 Oct 2026)
Meta adds 20% Moroccan VAT on top of ad spend. A 100 DH daily budget costs **120 DH** out of pocket.
Unless Aurora is VAT-registered (assujettie) and gives Meta a valid ICE — then it is reverse-charged and
deductible — treat the 20% as a real, non-recoverable cost (auto-entrepreneurs under CPU cannot reclaim it).
- **Out-of-pocket spend = Meta spend × 1.20.** Set budgets knowing the bill is 20% higher.
- **True CPA = (Meta spend × 1.20) ÷ delivered orders.** Every break-even and kill/scale number below uses this gross figure.
- Max Meta spend tolerable per delivered order = (break-even max ad cost) ÷ 1.20.

## Test structure (first campaign)
- Objective: Sales, optimise for Purchase (if the Pixel has < ~20 purchases/week, Add to Cart is acceptable
  for the first week, then switch).
- 1 campaign, 2–3 ad sets (one per product/bundle), broad targeting: women 20–45, Morocco, start with major cities
  (Casablanca–Rabat corridor, Marrakech, Tanger, Fès, Agadir) to keep delivery fast and refusals low.
  Advantage+ placements, Instagram Reels and Feed usually best for jewelry.
- 3 creatives per ad set. Budget ~50–70 DH per ad set per day. Run 4–5 days before judging.
- Offer always ≥ 149 DH basket. Price + "paiement à la livraison" in the creative.

## Benchmarks (verify against your own numbers)
Morocco CPMs are low compared with Europe — published guides quote roughly $2–5 CPM and $0.15–0.40 CPC.
COD website conversion is often 0.5–2.5%. Good jewelry creatives reach link CTR > 1.5%.

## Stop and scale rules
- Ad with link CTR < 0.8% after ~1,500 impressions → kill the creative.
- Ad set spends 1.5× break-even CPA with 0 orders → kill.
- True CPA (gross spend ×1.20 ÷ delivered orders) > break-even for 3 days → kill or fix offer.
- True CPA ≤ 60% of break-even for 3+ days with ≥ 5 delivered orders → raise budget 20–30% every 2–3 days.
- Refresh creatives when frequency > 2.5 or CTR drops 30% from its best.
- Confirmation rate < 70% or delivery rate < 75% → fix operations before spending more.

## Measuring
Meta purchases ≠ sales. Join Meta data with the order list; judge on delivered orders. Use UTM tags
(utm_source=meta&utm_campaign=…&utm_content=<creative file name>).
Ads Manager shows spend **before** TVA — add 20% before comparing to break-even or reporting true CPA.
