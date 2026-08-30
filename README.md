# Arthur Lee — Architecture Portfolio (static site)

This is a fully static version of the portfolio: plain React + Vite, no server
and no database. Project data lives in `src/lib/projects-data.ts` instead of
a Postgres database — edit that file to add, change, or remove a project.

## What changed from the original full-stack version

- The project list and project detail pages now read from
  `src/lib/projects-data.ts` (a plain array) instead of calling an API.
- The contact form no longer POSTs to a server. Submitting it opens the
  visitor's email app with the message pre-filled, addressed to the email
  set in `CONTACT_EMAIL` near the top of `src/pages/Contact.tsx`. If you'd
  rather have a real "message sent" form without opening the visitor's email
  app, look at a form service like Formspree (https://formspree.io) — free
  tier, no backend needed, just point the `<form>` at the endpoint they give
  you.

## Running it locally in VS Code

1. Install [Node.js](https://nodejs.org) (version 20 or later) if you don't
   have it.
2. Open this folder in VS Code.
3. Open a terminal (Terminal → New Terminal) and run:
   ```
   npm install
   npm run dev
   ```
4. Open the local URL it prints (usually `http://localhost:5173`).

To produce the final static files (what actually gets hosted), run:
```
npm run build
```
This creates a `dist/` folder — that's the entire website, ready to upload
anywhere that serves static files.

## Putting it on GitHub

1. Create a new, empty repository on GitHub (don't add a README/license
   there — you already have files).
2. In this folder's terminal:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

## Hosting it with GitHub Pages + your Cloudflare domain (arthurlee.work)

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`)
that automatically builds the site and publishes it every time you push to
`main`.

**1. Turn on GitHub Pages for this repo**
   - On GitHub, go to your repo → **Settings → Pages**.
   - Under "Build and deployment", set **Source** to **GitHub Actions**.
   - Push to `main` (or re-run the workflow from the **Actions** tab) — it
     will build and deploy automatically. Check the **Actions** tab to watch
     it run.

**2. Point your custom domain at it**
   - Still in **Settings → Pages**, under "Custom domain", enter
     `arthurlee.work` and save. (A `CNAME` file with this domain is already
     included in `public/`, so GitHub already expects this domain — this
     step just tells GitHub's Pages settings to match.)

**3. Set up DNS in Cloudflare**
   - Go to your Cloudflare dashboard → your domain → **DNS**.
   - Add these records (GitHub Pages' current IPs — double check against
     [GitHub's docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
     if this doesn't work, they occasionally change):
     - `A` records for `@` pointing to:
       `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     - `CNAME` record for `www` pointing to `YOUR_USERNAME.github.io`
   - **Important:** set these records' proxy status to **DNS only** (grey
     cloud, not orange) while GitHub issues the SSL certificate for your
     domain — Cloudflare's proxy can interfere with that first-time
     verification. You can switch it back to "Proxied" (orange cloud)
     afterward if you want Cloudflare's CDN/caching in front of the site.
   - DNS changes can take anywhere from a few minutes to a few hours to
     take effect.

**4. Enforce HTTPS**
   - Back in GitHub **Settings → Pages**, once the domain shows as verified,
     check **Enforce HTTPS**.

That's it — pushes to `main` will auto-deploy, and `arthurlee.work` will
serve the built site.

## Project structure

```
src/
  pages/          Home, Projects, ProjectDetail, Contact, 404
  components/      Reusable UI: navbar, footer, project cards, canvas, etc.
  lib/
    projects-data.ts   All portfolio project content (edit this to update projects)
    utils.ts
public/
  images/          All project photos and site imagery
  CNAME            Tells GitHub Pages which custom domain to serve
```
