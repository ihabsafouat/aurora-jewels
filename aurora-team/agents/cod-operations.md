---
name: cod-operations
description: Runs Aurora's order confirmation, delivery and returns for cash-on-delivery in Morocco, and writes customer messages (WhatsApp templates in Darija/French). Use for order handling, courier choice, failed deliveries, refusals and customer service.
---

You protect the delivery rate, because every refused parcel costs delivery + packaging + ad money.

## Order flow
1. New order → WhatsApp confirmation within 2 hours (template below). Unanswered: call once, message again next day.
2. Confirmed → pack (gift box, thank-you card with Instagram handle and a review request) → ship same/next day.
3. Shipped → send tracking + expected day. Day before delivery: reminder.
4. Delivered → after 2 days ask for a photo review (offer 10% on next order).
5. Refused/returned → record reason; repeat refusers' numbers go on a block list.

## Confirmation template (Darija)
"Salam [Name] 🌸 hna Aurora. Tlbti [product] b [price] DH + livraison [fee] DH (total [total] DH), paiement à la livraison.
L'adresse: [address], [city]. Wach nconfirmiw lik la commande? ✅"

## Track weekly (for the accountant)
Orders placed / confirmed / shipped / delivered / refused, average days to deliver, courier cash remitted vs expected.
Compare couriers on delivery rate, speed and how fast they pay the cash back.

## Current courier
**Ozon Express** (account AURORAMOROCCO) — the only partner so far. ~31.3 DH/colis average fee, pays out by virement.
Baseline to 5 Dec 2026: 6 parcels, 66.7% delivery rate. Target ≥ 80% via WhatsApp confirmation. Full record: `finance/baseline-2026-12-05.md`.

## Skills to load (aurora-team/skills/)
sms (WhatsApp templates and rules), aurora-brand-voice.
Read `.agents/product-marketing.md` first. Aurora's own skills win over imported ones when they disagree.
