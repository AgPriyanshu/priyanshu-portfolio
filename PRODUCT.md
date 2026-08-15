# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user: a Toptal client (hiring manager or technical screener at a company) evaluating
Priyanshu Agarwal for a contract or consulting engagement, typically after being matched via
Toptal and clicking through to see more depth than a Toptal profile or résumé provides. They are
deciding whether to move forward to an interview/engagement, so the site's job is to establish
credibility fast: proof of scale, proof of ownership, and proof the work survived real production
conditions.

## Product Purpose

A personal portfolio site for Priyanshu Agarwal, positioned as a Senior Full-Stack AI Engineer
available for contract/consulting work. Success is a Toptal client (or other recruiter/hiring
manager) coming away convinced he can own a product end to end, and taking the next step (booking
a call, or if unavailable, emailing).

## Positioning

Founding engineer who took a geospatial analytics platform (Aereo) from zero to multiple
enterprise clients, now leading 10 engineers across three pods. The differentiator most engineers
can't truthfully claim: he has carried a product through its full lifecycle once, end to end —
architecture, build, and then being the one who kept it running when enterprise procurement,
government data-residency rules, and low-connectivity customer sites stress-tested it. Combines
that ownership with current production AI systems experience (LangChain/LangGraph/RAG) and
distributed backend/infra work at scale (90% AWS cost reduction, 50K+ item processing workflows),
rather than any one of those in isolation.

## Operating Context

Static Next.js export (`output: "export"`), no server or database, deployable to any static host.
All copy is centralized in `content/site.ts` (profile, links, metrics, services, experience,
patent, award, tech stack) and `content/work.ts` (six case studies) — components read from these,
never hold copy directly. A new case study is one object appended to the `work` array; the route,
sitemap entry, landing-page card, and cross-links all generate from it. Lighthouse on production:
performance 96, accessibility 100, best practices 100, SEO 100, CLS 0 — a stated constraint to
protect, since a slow site undercuts the infrastructure-engineer pitch.

## Capabilities and Constraints

- Client names in `content/work.ts` and `content/site.ts` stay anonymized ("a state-owned mining
  enterprise", "a major steel enterprise", "Gulf region") rather than naming Coal India, Tata
  Steel, or the UAE customer by name. Do not swap in real names without the user explicitly
  revisiting this.
- `links.call` (Cal.com or similar booking link) is deliberately empty for now — status is
  pending, not decided against. "Book a call" CTAs fall back to `mailto:` in the meantime; this
  fallback is acceptable to ship as-is.
- The patent link points at a Google Drive file and must stay shared as "anyone with the link,"
  or visitors hit a request-access wall.
- `SITE_URL` is `https://priyanshu-portfolio.site`; canonical URLs, OG tags, sitemap, and JSON-LD
  all derive from it.
- The headshot crop (`scripts/prepare-headshot.mjs`) deliberately removes an AI-upscaler
  watermark from the source image's bottom-right corner; the source image lives outside the repo.

## Brand Commitments

- Name: Priyanshu Agarwal. Role: Senior Full-Stack AI Engineer. Location: Bengaluru, India,
  remote-friendly.
- Toptal badge/link is a binding credibility element on the site (`links.toptal`).
- Headline: "I build AI products end to end." Voice throughout is direct, evidence-first, and
  avoids inflated claims — case studies favor specifics (numbers, constraints, decisions) over
  generic achievement language.

## Evidence on Hand

- Real work history and highlights across four roles (Aereo SDE-1 through SDE-3, and
  SalesHandy), in `content/site.ts` → `experience`.
- Six real case studies in `content/work.ts`, two shown in detail above (zero-to-one platform
  build, Cloud-in-a-Box air-gapped deployment) plus four more in the same file.
- One granted patent (geospatial data analytics architecture, Oct 2025) and one internal award
  (Spotlight Award, Aereo, Sep 2022).
- Quantified metrics: 0→1 product built as founding engineer, 10 engineers led, 90% AWS cost
  reduction, 50K+ images per workflow, 1 granted patent.
- Real headshot, résumé PDF, GitHub and LinkedIn profile links, all present in the repo/content.
- No testimonials, no third-party press, and no case-study-specific screenshots or demos are on
  hand — future work must not fabricate these.

## Product Principles

- Evidence over adjectives: every claim on the site should trace to a specific number, decision,
  or artifact already in `content/site.ts` or `content/work.ts`, not invented achievement language.
- Protect the infrastructure-engineer pitch: performance and correctness (the measured Lighthouse
  scores) are part of the credibility argument, not just a technical nicety.
- Content and presentation stay separated — new copy goes in the two content files, never
  hardcoded into components.
- Respect the anonymization and link-sharing constraints as load-bearing, not cosmetic; they
  reflect real client-confidentiality and access decisions, not placeholders to casually resolve.

## Accessibility & Inclusion

No product-specific accessibility requirement beyond the general standard already reflected in
the measured Lighthouse accessibility score of 100, which future work should not regress.
