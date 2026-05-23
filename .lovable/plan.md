
# Phase 2: Content Planning

Goal: turn the site's copy into a working SEO + conversion asset. This phase produces **a strategy document** (not code changes). Implementation happens in Phase 3.

Deliverable: `docs/content-strategy.md` checked into the repo so we can work against it.

---

## Step 1 — Content audit (5 pages)

I'll read each page end-to-end and score it on:

- **Clarity** — does a first-time visitor know what to do in 5 seconds?
- **Uniqueness** — does this page say something the other pages don't?
- **SEO surface** — title, meta description, H1, internal links, body keyword density
- **Conversion path** — clear CTA pointing somewhere real (HRx, DOC, lead magnet)
- **Thin/dead content** — anything to cut

Pages in scope:
1. `/` (Home) — already partially trimmed
2. `/about`
3. `/services`
4. `/holistically-rx`
5. `/docs-of-cannabis`

Output: a flagged list with "keep / rewrite / cut" per section, no edits yet.

## Step 2 — Keyword mapping (one primary target per page)

Right now multiple pages compete for the same general terms ("integrative medicine," "holistic health"), which dilutes ranking power. I'll assign each page ONE primary keyword + 2 supporting terms, validated against real search data using Semrush (`keyword_research` + `keyword_compare` + `serp_analysis`).

Working hypothesis to validate:

| Page | Primary keyword (to validate) | Intent |
|---|---|---|
| `/` | integrative medicine physician | brand + concept |
| `/about` | Dr. Erick Kaufman MD | branded |
| `/services` | whole-person healthcare services | mid-funnel |
| `/holistically-rx` | functional medicine provider network | high-intent |
| `/docs-of-cannabis` | medical cannabis doctor online | high-intent commercial |

Each row will get: real monthly volume, difficulty score, top-3 competitor URLs, and a recommended rewrite angle.

## Step 3 — Content Library decision

`/content-library`, `/blog`, and `/media` all currently render the same `ContentLibrary` component containing **hardcoded mock articles** (e.g. "Benefits of Medical Cannabis for Chronic Pain Management" with no actual article behind it). Google sees dead links and thin content — this is actively hurting SEO trust.

Three options to choose from in Phase 3:

- **A) Build it** — write 6–10 real pillar articles (one per primary keyword) backed by a simple markdown/MDX system. Highest SEO upside, highest effort.
- **B) Park it** — gate the page behind "Coming soon — join the list" using the existing lead magnet form. Removes thin content, captures intent.
- **C) Kill it** — `noindex` the routes, remove from nav, 301 `/blog` and `/media` to `/`. Cleanest. Zero blog SEO until we revisit.

I'll recommend one based on the keyword data from Step 2 (if the high-value keywords are informational, A wins; if they're all commercial-intent, C wins).

## Step 4 — Lead magnet copy review

The existing guide ("The EKMD Guide to Integrative Health") is generic. I'll propose 2 sharper alternatives tied to top keywords, e.g. *"The 7-Question Checklist for Choosing an Integrative Medicine Provider"* — higher download intent, no PDF redesign needed if we just retitle.

---

## What I'll do when you approve this plan

1. Read all 5 pages in full
2. Run Semrush calls for the 5 candidate primary keywords + 5–8 supporting terms
3. Write `docs/content-strategy.md` containing: audit table, keyword map with real data, library recommendation, lead-magnet retitle options
4. End with a one-question prompt: "Approve the keyword map and library decision? Then we move to Phase 3 (rewrites)."

**No page copy, components, or routes will change in this phase.** All rewrites happen in Phase 3 against the approved strategy doc.

## Out of scope for Phase 2

- Actual copy rewrites (Phase 3)
- New page builds or route changes
- Visual/design changes
- Backend changes
- Writing blog articles (decided in Step 3, executed in Phase 4 if option A)
