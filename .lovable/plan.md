# One Consistent Public Identity for Dr. Kaufman and His Brands

## What I found

I read your public LinkedIn, Doximity, US News, Vitals, RateMDs, NPI, The Org, Docs of Cannabis and Holistically Rx pages. Each one tells a slightly different story. Search engines and AI assistants build their picture of you by comparing these pages, so disagreement between them weakens authority more than any missing page does.

LinkedIn is not connected as an account. Its public page was readable without a connection; connecting is only needed if you later want posts published from here.

### The conflicts

| Topic | What the sources say |
|---|---|
| Are you seeing patients? | This site: "I don't see patients anymore." US News: "Accepting New Patients." Vitals and RateMDs: accepting new patients with an Oklahoma City office and phone number. |
| Brand name | This site: "Docs of Cannabis" almost everywhere, but "Doctors of Cannabis" in the credentials list. The brand's own site, LinkedIn and Doximity: "Doctors of Cannabis." |
| Your title | "Founder & Systems Architect" (this site's opening), "Founder & Medical Director" (this site's credentials, LinkedIn), "Medical Director" (Doximity, brand site), "Chief Executive Officer" (Holistically Rx author page), "Co-Founder" (The Org), "Physician Advisor & Medical Content Editor" (LinkedIn company page). |
| Founding year | 2018 (LinkedIn, The Org) versus 2017 (LinkedIn company page, Holistically Rx author page). |
| Location | Springfield, Missouri (LinkedIn) versus Oklahoma City (everywhere else). |
| Hospital affiliation | Memorial Health System of Southwest Oklahoma (US News) versus OU Health (Vitals). |
| Experience | "20+ years" (Holistically Rx, US News), "30+ years" (this site, brand site), "34 years" (Vitals). |
| Board certification | Holistically Rx author page says board certified in Internal Medicine and Ophthalmology. Other pages list an Ophthalmology residency and Internal Medicine board certification only. |
| Outdated text | Holistically Rx author page describes service in "Oklahoma, Indiana, and West Virginia" and reads as an old LinkedIn summary. Vitals lists a "residency" with the American Cannabis Society. |

### Gaps on this site

- The profile data given to search engines links only LinkedIn. Doximity, the NPI record and your brand author pages are not referenced.
- Your two brand sites are listed as if they were profiles of you, rather than as organizations you founded.
- Education is listed as "United States Medical Training" instead of the University of Oklahoma College of Medicine, your residencies and Oklahoma State University.
- The About page has no detailed education, licensure, awards or publications list. Doximity and the Docs of Cannabis bio are richer than your own authority hub.
- Older "board certified physician specializing in…" descriptions remain in the search-engine data code and may still imply active practice.

### Strengths to build on

- Doximity is complete and accurate on training, licensure and awards.
- LinkedIn is active (1,243 followers), recently posted, and already names all three ventures.
- Third-party ratings are strong: 4.9 from 290 reviews on US News, 5.0 from 156 on Vitals.
- The Docs of Cannabis bio is detailed and well structured.

## The plan

### Step 1 — Agree one fact sheet (needs you)
I will ask you, one at a time, to confirm the single correct version of: brand name, your current title at each brand, founding year, home city, board certification, years of experience, and whether any license is kept active. Nothing is changed until this is settled.

### Step 2 — Bring this site in line
- Use the confirmed brand name, title and founding year everywhere.
- Replace the vague education entry with your real schools and residencies.
- Add Doximity, the NPI record and your brand author pages as your verified profiles, and list the brands as organizations you founded.
- Remove any leftover wording that implies you practice.
- Add a "Credentials & Training" block to the About page: education, residencies, board certification, licensure, awards, selected publications, each linked to its source.
- Add a visible Doximity link beside LinkedIn.

### Step 3 — Fix the outside profiles (you act, I draft)
I will write the exact replacement text for each, in this order:
1. Holistically Rx author page — most outdated and on a site you control.
2. Docs of Cannabis bio — align title and add a link back to this site.
3. LinkedIn — location, headline wording, website link.
4. Doximity — add this site as your website, update title.
5. US News, Vitals, RateMDs — claim the profiles and correct "accepting new patients," affiliation and training.
6. The Org and the LinkedIn company page — align title.

### Step 4 — Verify
Re-read every profile after changes and confirm they agree with the fact sheet; re-check this site's search-engine data with a validator.

## Out of scope
- Connecting LinkedIn for posting (can follow later).
- Changes to Docs of Cannabis or Holistically Rx sites from here — I can only draft text for those.
- Ask AI Erick, which remains parked.

## Technical details
- Files expected to change: `index.html` (Person/Organization JSON-LD: `sameAs`, `alumniOf`, `hasCredential`, `founder`), `src/pages/Index.tsx`, `src/pages/About.tsx`, `src/components/StructuredData.tsx` (remove or correct lines ~166 and ~223 after confirming usage), `src/components/CredentialsSection.tsx`, `src/components/Footer.tsx`, and brand-name occurrences across `src/pages`, `src/components` and `src/content/posts`.
- Save the confirmed fact sheet to project memory so later work stays consistent.

## Sources
- LinkedIn: https://linkedin.com/in/c-erick-kaufman-md-32a76b26
- Doximity: https://www.doximity.com/pub/c-erick-kaufman-md
- US News: https://health.usnews.com/doctors/c-erick-kaufman-381319
- Vitals: https://www.vitals.com/doctors/christian-kaufman-jr-1qo8ie
- RateMDs: https://www.ratemds.com/best-doctors/ok/oklahoma%20city/internist-geriatrician/
- NPI registry: https://npiregistry.cms.hhs.gov/provider-view/1013955400
- The Org: https://theorg.com/org/holistically-rx/person/c-erick-kaufman-md
- Docs of Cannabis bio: https://docsofcannabis.com/about/dr-erick-kaufman
- Holistically Rx author page: https://holisticallyrx.com/health-blog/author/c-erick-kaufman-md
- LinkedIn company page: https://linkedin.com/company/doctors-of-cannabis
