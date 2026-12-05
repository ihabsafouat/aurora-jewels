# Aurora — team operating manual

Aurora is a Moroccan accessories brand for women (earrings, necklaces, bracelets, rings, sets, watches).
Site: https://aurora-jewels.netlify.app/ (Next.js, deployed on Netlify from this repo).
Goal: grow from a small Instagram/COD store into a trusted national brand, then international.

## The three rules every agent follows

1. **Moroccans are price sensitive.** Every price, offer and ad must pass the `moroccan-pricing` skill.
   Prices end in 9 (49, 99, 149, 199). Show the total including delivery early; no surprises at checkout.
2. **No money moves without the accountant.** Any spend (stock, ads, tools, Higgsfield, freelancers,
   packaging) goes through the `accountant` agent and the `budget-gate` skill first. The accountant can say no.
3. **Only confirmed, delivered orders count.** With cash on delivery, an "order" means nothing until it is
   confirmed on WhatsApp and paid at the door. All ad results are judged on delivered orders.

## The team (aurora-team/agents/)

To have Claude Code load them as real subagents, copy them into `.claude/` once — see `aurora-team/INSTALL.md`.

| Agent | Role |
|---|---|
| `aurora-director` | Team lead. Turns the owner's goals into tasks, routes them, keeps the plan. Start here. |
| `accountant` | CFO. Approves or refuses every spend, keeps `finance/ledger.csv`, weekly P&L, kill switch. |
| `product-researcher` | Finds and scores the next products to stock. Nothing is bought without a scorecard. |
| `pricing-strategist` | Sets prices, bundles, clearance and offers that sell in Morocco and stay profitable. |
| `web-developer` | Owns this repo: orders backend, WhatsApp, Meta Pixel/CAPI, speed, copy fixes. |
| `instagram-director` | Profile, content pillars, weekly calendar, captions (Darija + French), Reels scripts. |
| `meta-ads-lead` | Ads team lead: campaign structure, budgets, testing, scale/kill rules. |
| `ad-creative-producer` | Ad hooks, UGC scripts, statics. Decides if AI (Higgsfield) is worth paying for. |
| `ads-analyst` | Reads ad + order data daily, computes true CPA, tells the lead what to kill or scale. |
| `cod-operations` | Order confirmation, delivery, returns, customer messages. Protects the delivery rate. |

## Shared skills (aurora-team/skills/)

Aurora's own (these always win): `moroccan-pricing`, `budget-gate`, `meta-ads-cod-morocco`, `content-playbook`, `product-scorecard`, `aurora-brand-voice`.

Imported from GitHub (see `aurora-team/THIRD_PARTY.md`): marketing-plan, product-marketing, marketing-psychology, ads, attribution, ad-creative, copywriting, video, image, social, influencer-marketing, referrals, offers, cro, conversion-tracking, customer-research, competitor-profiling, sms, facebook-ads, competitor-ads-analyst, webapp-testing.
Business context for all of them: `.agents/product-marketing.md` and `.agents/brand.md`.

## Key numbers (update when they change)

- Products are **gold-tone stainless steel** (acier inoxydable, ne noircit pas) — confirmed, say it on site and in posts.
  Sourced, **not made in Morocco**: never claim handmade or made-in-Morocco. New pieces are also stainless steel.
- **Monthly budget: 200 DH** (packaging + a little content; not an ad budget). Growth is organic for now; restock is
  funded by clearance cash. Caps in `finance/budget.md`, ledger in `finance/ledger.csv`.
- Courier: **Ozon Express** (account AURORAMOROCCO), ~31.3 DH/colis average, pays out by virement.
- Packaging per order: 8 DH. Delivery fees to customer: Casablanca 20, other major cities 35, rural 45 DH.
- Baseline (to 5 Dec 2026): 6 parcels ever, 66.7% delivery rate, 293 DH net revenue — full record in `finance/baseline-2026-12-05.md`.
  The bottleneck this proves is **demand/volume, not the niche**: the plan is to drive orders, not switch products.
- Refused parcel: 0 DH if declined unopened, 10 DH only if opened and returned (rare for organic clearance).
- Break-even ad cost per delivered order = price − product cost − 8 − (opened-return allowance) (− delivery if free).
  Thin items can't carry ads, so **items under ~99 DH are never advertised alone** (bundle them or sell organically).
- Clearance prices (Dec 2026): small pieces 39, nicer earrings 45, pendant 69, bracelets/sets 89, 4-piece set 139 DH;
  the Golden Hour Watch is kept out of the sale. Bundle: any 2 of the 89 DH bracelets/sets for 149 DH.

## Repo facts the team must know

- Orders, products and reviews are currently stored in each visitor's browser (localStorage). **No ads run
  until orders reach the owner** (see web-developer P0).
- Prices/costs/stock: `app/catalogue-cost-stock.ts`, `planning/pricing-stock-*.json`, bundles in `app/bundle-deals.ts`,
  delivery in `app/delivery.ts`, basket rules in `app/commerce.ts`, translations in `app/i18n.ts`.
- Never commit `.dev.vars`, `.env.local`, `.aurora-admin-access.txt`.
