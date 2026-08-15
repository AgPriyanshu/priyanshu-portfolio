# priyanshuagarwal.dev

Portfolio site positioning Priyanshu Agarwal as a **Senior Full-Stack AI Engineer** for Toptal
engagements. Static Next.js export — no server, no database, deploys anywhere.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · static export (`output: "export"`)

```bash
pnpm dev      # dev server on :3000
pnpm build    # static export to out/
pnpm lint     # eslint
```

## Editing content

**All copy lives in two files. Do not edit copy inside components.**

| File | Holds |
|---|---|
| `content/site.ts` | Name, role, headline, pitch, links, proof-bar metrics, services, experience, patent, award, tech stack |
| `content/work.ts` | The six case studies |

Adding a case study = appending one object to the `work` array in `content/work.ts`. The route,
sitemap entry, landing-page card, and cross-links all generate from it.

## Still to fill in

`content/site.ts` has `TODO(priyanshu)` markers on every placeholder. The site builds and looks
finished without them, but these are wrong until you replace them:

- **`links.github` / `links.linkedin`** — currently bare domains that go nowhere useful.
- **`links.call`** — a Cal.com (or similar) booking URL. Until set, every "Book a call" button
  falls back to `mailto:`. That fallback is fine to ship; a real booking link converts better.
- **`links.toptal`** — Toptal profile, once it exists.
- **`SITE_URL`** — currently `https://priyanshuagarwal.dev`. Canonical URLs, OG tags, the sitemap,
  and JSON-LD all derive from it, so set it before the first deploy.

Two judgement calls worth a deliberate decision:

1. **The patent link** points at Google Drive. It must be shared as *"anyone with the link"* or
   visitors hit a request-access wall — which looks worse than having no link at all. Check it in
   a private window. A public patent-office URL would be strictly better if one exists.
2. **Client names are anonymized.** The résumé names Coal India, Tata Steel, and the UAE mining
   customer; the site says "a state-owned mining enterprise", "a major steel enterprise", and
   "Gulf region". A public page is a wider audience than a résumé you hand over deliberately. If
   you're confident these are fine to publish, search `content/work.ts` and `content/site.ts` and
   swap them in — named clients are more persuasive.

## Assets

`scripts/prepare-headshot.mjs` crops the source portrait to a face-centered square and emits WebP
+ JPEG into `public/`. The source lives outside the repo; the crop deliberately removes an
AI-upscaler watermark from the bottom-right corner.

```bash
node scripts/prepare-headshot.mjs /path/to/source.jpg
```

Re-run it if the photo changes. The `CROP` constants are in source-image pixel coordinates and
will need adjusting for a different source.

## Deploying

`pnpm build` writes a fully static site to `out/`. On Vercel, import the repo and it works with no
configuration. Any static host (Netlify, Cloudflare Pages, S3 + CloudFront) serves `out/` as-is.

## Measured

Lighthouse on the production export: **performance 96, accessibility 100, best practices 100,
SEO 100**. CLS 0. Keep it that way — a slow site from an infrastructure engineer argues against
the whole pitch.
