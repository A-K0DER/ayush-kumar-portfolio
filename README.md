# Ayush Kumar — Portfolio

Personal portfolio site, built with Next.js (App Router, TypeScript, Tailwind CSS v4) and statically exported for Cloudflare Pages.

## Develop

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Produces a static export in `out/` (via `next.config.ts`'s `output: "export"`).

## Deploy to Cloudflare Pages

First time only — create the Pages project and log in to Cloudflare:

```bash
npx wrangler login
npx wrangler pages project create ayush-kumar-portfolio
```

Then, to build and deploy:

```bash
npm run deploy
```

Or preview the static build locally with Wrangler before deploying:

```bash
npm run preview
```

## Content

Profile, work history, skills, and education live in `src/lib/data.ts` — edit that file to update the site's content.
