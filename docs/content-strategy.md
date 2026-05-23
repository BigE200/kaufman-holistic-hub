# EKMD Content Strategy — Phase 2

**Status:** Draft for approval
**Owner:** Dr. Erick Kaufman / EKMD
**Last updated:** 2026-05-23
**Source data:** Semrush US database, May 2026

---

## TL;DR

1. **The site is invisible to Google today.** Semrush sees `drerickkaufman.com` ranking for **1 keyword** with ~**0 estimated monthly visits**. We have nowhere to go but up.
2. **The current keyword targets are wrong.** Pages aim at terms like *"integrative medicine physician"* (30/mo) and *"medical cannabis doctor online"* (0/mo) — almost no one searches them.
3. **The real opportunity is the "functional medicine doctor" cluster** — 9,900/mo, KDI 26 (easy), with strong informational support ("what is a functional medicine doctor" 2,400/mo, "how to find a functional medicine doctor" 320/mo). This is winnable for a new site.
4. **The Content Library is the biggest active liability.** Three routes (`/content-library`, `/blog`, `/media`) render hardcoded fake articles with no real content behind them. Recommendation: **park it now, build a focused pillar-article system in Phase 4.**
5. **The lead magnet should be retitled** to align with the high-intent question searchers actually ask: *"How to find a functional medicine doctor."*

---

## Step 1 — Content Audit

Scored 1–5 (5 = strong) on Clarity, Uniqueness, SEO surface, Conversion path.

| Page | Clarity | Unique | SEO | Conversion | Verdict |
|---|---|---|---|---|---|
| `/` Home | 4 | 4 | 2 | 4 | **Keep, retarget keyword** |
| `/about` | 4 | 5 | 2 | 3 | **Keep, retitle** |
| `/services` | 3 | 2 | 1 | 3 | **Rewrite** |
| `/holistically-rx` | 4 | 4 | 3 | 5 | **Keep, retarget keyword** |
| `/docs-of-cannabis` | 3 | 3 | 1 | 2 | **Rewrite** |

### Findings per page

**`/` Home**
- Hero already trimmed (Phase 1). H1 is strong.
- Meta title targets "Integrative Medicine & Cannabis Care" — too generic. No real search demand for the exact phrase.
- *Cut candidate:* The "Founder & Systems Architect" trust row competes with the H1 message. Move below the fold or into Trust section.

**`/about`**
- Strong narrative ("From Treating Disease to Optimizing Wellness").
- **Bug:** Body refers to *"Doctors of Cannabis (DOC)"* in line 142 — the brand is **Docs** of Cannabis. Fix in Phase 3.
- "Four Pillars" section is a brand asset, not SEO. Keep, but don't expect it to rank.

**`/services`**
- Generic copy ("Holistic Health Consultations", "Integrative Mental Health", "Corporate Wellness") without any concrete differentiator.
- Lists CTAs like *"Get Medical Cannabis Card"* that compete with `/docs-of-cannabis`. Internal cannibalization.
- **Recommend:** Reframe page as *"How to choose an integrative medicine provider"* — turns thin marketing copy into a high-intent guide that links DOWN to HRx and DOC.

**`/holistically-rx`**
- Best-written page on the site. Clear, evidence-based, two strong CTAs.
- SEO title is too long (~110 chars; Google truncates ~60).
- Meta description doesn't include "functional medicine" — the term people actually search.

**`/docs-of-cannabis`**
- Weakest page. Generic copy ("Expert Medical Cannabis Consultation and Education"). No state focus, no condition focus, no patient proof points despite DOC having 45,000+ patients.
- Title is generic. Doesn't target any real search term.
- **Recommend:** Reframe around a high-volume head term + add the 45K patients / 4.6 Trustpilot social proof prominently.

---

## Step 2 — Keyword Map (validated against Semrush US)

### Why the current targets fail

| Currently targeting (implicit) | Real volume | Verdict |
|---|---|---|
| integrative medicine physician | 30/mo | Dead term |
| medical cannabis doctor online | 0/mo | Dead term |
| holistic medicine doctor | 880/mo, KDI 55 | Too hard for AS-low site |
| whole person healthcare | 210/mo, KDI 30 | Low ceiling |

### Recommended primary keyword per page

| Page | Primary keyword | Vol/mo | KDI | Why |
|---|---|---|---|---|
| `/` | **functional medicine doctor** | 9,900 | 26 (easy) | Highest-volume realistic term; aligns with the actual offering |
| `/about` | **Dr. Erick Kaufman MD** | branded | — | Branded queries; own the SERP for your own name |
| `/services` | **how to find a functional medicine doctor** | 320 | low | Question intent; turns Services into a guide that converts to HRx |
| `/holistically-rx` | **integrative medicine near me** | 5,400 | 45 | Local + commercial intent; HRx's nationwide network = direct answer |
| `/docs-of-cannabis` | **medical marijuana doctor** | 5,400 | 54 | Hard but the right head term; DOC's 45K-patient proof is the differentiator |

### Supporting keyword clusters

**Home / HRx cluster** (use across both pages, no cannibalization risk because intent differs):
- functional medicine near me (12,100/mo)
- what is functional medicine (12,100/mo)
- holistic medicine near me (5,400/mo)
- doctors who use alternative medicine (5,400/mo)
- telehealth functional medicine (170/mo, KDI 17 — **easy quick win**)

**Services / guide cluster** (informational, perfect for pillar content):
- what is a functional medicine doctor (2,400/mo)
- how to find a functional medicine doctor (320/mo)
- are functional medicine doctors legitimate (110/mo)
- are functional medicine doctors covered by insurance (90/mo)
- can functional medicine doctors prescribe medication (70/mo)

**DOC cluster:**
- marijuana doctor near me (2,900/mo)
- medical marijuana card online (1,600/mo)
- online medical marijuana card (390/mo)

### Domain reality check

- `drerickkaufman.com` currently ranks for **1 keyword** total (Semrush estimate).
- Practical implication: stop chasing 50+ KDI head terms. Win the **mid-tail informational queries first** (KDI <30, vol 100–2,500), then use that authority to push into the head terms in Phase 5+.
- Realistic 6-month target: rank top 20 for 8–12 mid-tail terms in the functional medicine cluster.

---

## Step 3 — Content Library Decision

### Current state (active liability)

- `/content-library`, `/blog`, and `/media` all render the **same** `ContentLibrary` component.
- The component contains **hardcoded fake articles** (e.g. "Benefits of Medical Cannabis for Chronic Pain Management") with no underlying article pages — they're decoration, not content.
- Three routes pointing at the same fake content = duplicate-content signal to Google.

### The keyword data changes the decision

The "functional medicine doctor" cluster contains **multiple informational queries** with real volume:
- "what is a functional medicine doctor" — 2,400/mo
- "how to find a functional medicine doctor" — 320/mo
- "are functional medicine doctors legitimate" — 110/mo

These are **exactly** the questions a real pillar blog could answer, written by an actual MD with 232 citations. The authority story is there.

### Recommendation: **B now → A in Phase 4**

**Now (Phase 3):**
- Park the routes: replace the ContentLibrary component with a "Coming soon — join the list" page using the existing HubSpot lead form.
- Add `noindex` to `/content-library`, `/blog`, `/media` to stop the duplicate-content signal.
- Keep the routes alive so existing/external links don't 404.

**Phase 4 (after copy rewrites land):**
- Build a real markdown/MDX-backed article system (`/blog/[slug]`).
- Launch with **5 pillar articles**, one per top informational query:
  1. *What Is a Functional Medicine Doctor? (And How They're Different from Your PCP)*
  2. *How to Find a Functional Medicine Doctor You Can Trust: A 7-Question Checklist*
  3. *Are Functional Medicine Doctors Legitimate? An MD Explains the Evidence*
  4. *Is Functional Medicine Covered by Insurance? What to Expect*
  5. *Can a Medical Marijuana Card Be Issued Online? State-by-State Rules*
- Each post links to HRx or DOC depending on cluster.

**Why not Option C (kill it):** Throwing away the blog kills the only realistic SEO path. The keyword data is too strong to ignore.

**Why not Option A immediately:** Writing 5 high-quality MD-bylined articles takes real time. Better to park first (stop the bleeding), rewrite the core 5 pages (Phase 3), then come back and do the blog right.

---

## Step 4 — Lead Magnet Retitle

### Current
*"The EKMD Guide to Integrative Health"* + subtitle *"A practical, evidence-based introduction to whole-person care…"*

Problem: the title describes what the document IS, not what the reader GETS. "Integrative health" is also not a high-search term.

### Two retitle options (no PDF redesign needed — just the section copy)

**Option 1 — Question-led, high download intent**
> **The 7-Question Checklist for Choosing a Functional Medicine Doctor**
> *What every patient should ask before their first appointment — from a medical scientist with 30+ years of clinical experience.*

Maps directly to *"how to find a functional medicine doctor"* (320/mo) and the *"are functional medicine doctors legitimate"* concern (110/mo). Concrete deliverable in the title.

**Option 2 — Authority-led**
> **Functional Medicine vs. Your Primary Care: What the Research Actually Says**
> *A peer-reviewed comparison from an MD with 232 cited publications, written for patients.*

Stronger for credibility, weaker for downloads. Good if we want to reposition the brand as the "evidence" authority in the space.

**Recommendation: Option 1** for higher conversion. Reserve Option 2 as a Phase 4 second magnet.

---

## What I need from you to move to Phase 3

Pick one for each:

**1. Keyword map** — approve as-is, or override any primary keyword?
**2. Content Library** — proceed with "park now, build in Phase 4" (Option B → A)?
**3. Lead magnet** — Option 1 (checklist) or Option 2 (research comparison)?

Once approved, **Phase 3** = rewrite the 5 page metadata blocks + body copy against the keyword map, fix the "Doctors of Cannabis" typo, park the Library, and retitle the lead magnet. No new pages or features in Phase 3 — execution only.
