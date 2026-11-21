# Aurora V2

Moroccan jewellery storefront built with Next.js, React and TypeScript. Prices use MAD. Includes English, French and Arabic, product galleries, category collections, automatic basket benefits, and a protected owner dashboard.

## Local development

Run `npm ci`, then `npm run dev`. Open http://localhost:5173.

## Netlify CI/CD

The repository's `netlify.toml` runs `npm run build` and publishes `.next`, using Netlify's Next.js runtime. A push to the connected production branch triggers the existing Netlify integration.

Configure these **private environment variables** in Netlify with Functions/runtime scope, then redeploy:

- `AURORA_ADMIN_ID`
- `AURORA_ADMIN_PASSWORD_HASH` — `salt:hash`, PBKDF2-SHA256, 100000 iterations, 32 bytes
- `AURORA_SESSION_SECRET` — a long random signing secret

Use the values from the existing local `.dev.vars` through Netlify's private environment settings. Never commit `.dev.vars`, `.env.local` or `.aurora-admin-access.txt`. Local Next.js reads `.env.local`.

Owner URL: `/ihabowner`; login: `/ihabowner/login`. Passwords are verified on the server. Sessions use signed, expiring HttpOnly cookies. If server secrets are absent, login is disabled.

## Store behaviour

- Free delivery from 500 MAD.
- Automatic AURORA10 discount of 10% when the basket exceeds 1000 MAD.
- Product discounts, gallery images, reviews and order controls in the owner dashboard.
- Checkout collects first name, second name, phone and address; payment is cash on delivery.

## Current storage limits

Product edits, reviews, carts and demo orders are stored in each browser's local storage. They are not a shared production database. Order tracking currently reads that browser's orders. The contact form prepares an email in the visitor's email application. Account creation and newsletter signup are demo flows. Connect shared storage and messaging services before accepting real orders.

## Validation

`npm run build` compiles and checks TypeScript using native Next.js for the Netlify deployment.
