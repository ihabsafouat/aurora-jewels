# Aurora Jewelry & Nails — Netlify edition

This package contains the Aurora editorial jewelry and nails website prepared for Netlify as a static Next.js site.

## Fastest deployment

Extract the separate `aurora-netlify-deploy.zip`, then drag its contents into **Netlify → Add new site → Deploy manually**.

## Deploy this source with Git

1. Upload this project to a new GitHub repository.
2. In Netlify choose **Add new site → Import an existing project**.
3. Select the repository.
4. Use build command `npm run build` and publish directory `out`.
5. Add `NEXT_PUBLIC_SITE_URL` as `https://aurora-jewels.netlify.app`.
6. Redeploy so canonical links, structured data and the sitemap use that URL.

The included `netlify.toml` supplies the build and publish settings automatically.

## Newsletter

All newsletter calls to action—including the dismissible popup—lead to `https://aurora-1.eo.page/mhq1c`. Email addresses are collected by EmailOctopus and are not stored in this project.

## Analytics and private dashboard

The original dashboard relied on ChatGPT Sites authentication and Cloudflare D1, so it is excluded from this static Netlify edition. Enable Netlify Analytics or connect another analytics service after deployment. EmailOctopus remains the place to view newsletter subscribers.

## Local use

Run `npm install`, then `npm run dev`. Use `npm run build` for a production check.
