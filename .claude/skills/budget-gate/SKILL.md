---
name: budget-gate
description: Aurora's spend approval protocol - phase budget caps, the approval format, the ledger, and stop rules. Use before any spend on stock, ads, AI tools (Higgsfield), apps, freelancers or packaging.
---

# Budget gate

1. Read `finance/budget.md` (caps per phase and category) and `finance/ledger.csv` (spent so far).
2. A spend is approved only if: within the category cap, has an expected return in delivered orders or MAD,
   has a written stop rule, and no free/cheaper option does the job.
3. Record every approved spend in `finance/ledger.csv`:
   `date,category,item,amount_mad,approved_by,notes`
4. Subscriptions: one month, cancel by default, set a calendar reminder 2 days before renewal.
5. If a category hits 80% of its cap, warn the owner. At 100%, stop and ask the owner.

Categories: `stock`, `ads`, `tools`, `content`, `packaging`, `delivery`, `freelance`, `other`.
Convert USD at the rate on the payment date (note it in the ledger); include card/FX fees.
