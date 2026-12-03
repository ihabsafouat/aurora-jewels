# Order notifications — Telegram + email + Google Sheet (free)

Each order from the website is sent to one Google Apps Script, which logs it to a Google Sheet,
emails you, and pings your Telegram. No paid plan. Your bot token and email stay inside your Google
script — never in the public website and never shared with anyone.

Do Part A and Part B once. About 15 minutes.

---

## Part A — Telegram bot (your instant phone alert)

1. In Telegram, search for **@BotFather** and open the chat. Send `/newbot`.
2. Give it a name (e.g. `Aurora Orders`) and a username ending in `bot` (e.g. `aurora_orders_bot`).
3. BotFather replies with a **token** like `8123456789:AAF...`. Copy it — this is `TELEGRAM_TOKEN`.
4. Open a chat with your new bot and send it any message (e.g. "hi"). This is needed so the bot can message you back.
5. Get your **chat id**: in a browser, open
   `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   (paste your token in place of `<YOUR_TOKEN>`). Look for `"chat":{"id":123456789` — that number is `TELEGRAM_CHAT_ID`.
   If it shows `{"ok":true,"result":[]}`, send your bot another message and refresh.

---

## Part B — Google Sheet + script (the log + the email)

1. Go to **sheets.new** to create a new Google Sheet. Name it "Aurora Orders".
2. In that sheet: menu **Extensions → Apps Script**. A code editor opens.
3. Delete whatever is there, and paste in the whole of **order-notifications.gs** (the file next to this guide).
4. Click the **gear (Project Settings)** on the left → scroll to **Script properties** → **Add script property**,
   and add these (Add property for each):
   - `TELEGRAM_TOKEN` → the token from Part A
   - `TELEGRAM_CHAT_ID` → the chat id from Part A
   - `NOTIFY_EMAIL` → the email address where you want orders (you can put several, separated by commas)
   - `SHARED_SECRET` → optional; a word of your choice (only if you also set it on the site, see Part C)
   Save.
5. Click **Deploy → New deployment** → select type **Web app**.
   - Description: anything
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, then **Authorize access** and allow the permissions (it's your own script).
6. Copy the **Web app URL** it gives you (ends in `/exec`). That's the link the site needs.

Test it: paste the Web app URL in a browser. It should say "Aurora order webhook is running."

---

## Part C — connect the website

1. Open `app/contact-info.ts` in the repo.
2. Paste your Web app URL between the quotes of `ORDER_WEBHOOK_URL`:
   `export const ORDER_WEBHOOK_URL = "https://script.google.com/macros/s/..../exec";`
3. Only if you set `SHARED_SECRET` in step B4, put the same word in `ORDER_WEBHOOK_SECRET`.
   (Note: a value in the website is visible to anyone who inspects the page, so this is light protection
   against random posts, not a real secret.)
4. Save, then commit and push:
   ```
   git add app/contact-info.ts
   git commit -m "Connect order notifications webhook"
   git push
   ```
5. After Netlify redeploys (a few minutes), place one test order on the live site. You should get:
   a Telegram message, an email, and a new row in the Google Sheet.

---

## Giving the agents full view

The Google Sheet is the shared order log. To let the Aurora agents read it:
- share the sheet (even view-only) and keep its link, or
- if you connect Google Sheets to Claude, point the agents (accountant, cod-operations, ads-analyst) at this sheet.
The accountant uses it for delivered-order counts and the weekly P&L; cod-operations works the confirmation
and delivery columns. The dashboard still tracks what you tick by hand.

## If something doesn't arrive
- No Telegram: re-check the token and chat id; make sure you messaged the bot first.
- No email: check spam; Gmail sometimes delays the first one.
- Nothing at all: open the Web app URL in a browser — if it doesn't say "running", re-deploy (Part B5).
  In Apps Script, **Executions** (left menu) shows each incoming order and any error.
- Free limits are generous: Apps Script allows ~100 emails/day and plenty of requests for a shop this size.
