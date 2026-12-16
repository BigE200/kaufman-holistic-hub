# Prompt for Claude: Align Doctors of Cannabis and Holistically Rx with Your Fact Sheet

## What this is

A ready-to-paste prompt for the Claude you use on your other sites. It carries your confirmed fact sheet, tells Claude exactly what to find and fix in HubSpot, and makes it show you every change before publishing.

On approval I will save the prompt below as a text file in your Files so you can copy it in one go. Nothing on this website changes.

## Before you paste it

Nothing is left to confirm. The prompt below includes Dr. Kaufman's corrections of 16 December 2026: Providence Portland Medical Center residency, Mary Pearson as co-founder of both brands, the Holistically Rx title, both business addresses, active Oklahoma licensure and OMMA registration, and the Holistically Rx care model.

## The prompt

```text
You are helping Dr. C. Erick Kaufman, MD make his public identity consistent
across the two websites he manages in HubSpot CMS (Enterprise):
docsofcannabis.com (Doctors of Cannabis, "DOC") and holisticallyrx.com
(Holistically Rx, "HRx"). His personal authority site, drerickkaufman.com
(EKMD), has already been updated and is the reference. Search engines and AI
assistants compare these pages, so every one must state the same facts.

WHY THIS MATTERS
Dr. Kaufman does not see, diagnose or treat patients. He is the founder,
educator and physician advisor behind these brands; care is delivered by
independent, licensed providers. He does hold an active Oklahoma medical
license, is a registered OMMA physician, and personally vets every provider in
the Doctors of Cannabis network. Wording that implies he treats or evaluates
patients, or that conflicts between sites, weakens his authority and creates
regulatory risk.

THE FACT SHEET (use exactly; do not paraphrase names or titles)
- Name: C. Erick Kaufman, MD (short: Dr. Erick Kaufman)
- Cannabis brand: "Doctors of Cannabis", short form "DOC". Never
  "Docs of Cannabis" as a name; docsofcannabis.com is only the web address.
- Doctors of Cannabis: co-founded by Dr. Kaufman and Mary Pearson in 2018. His
  title there is "Founder & Physician Advisor". Mary Pearson's title is
  "Co-Founder".
- Holistically Rx: co-founded by Dr. Kaufman and Mary Pearson. His title there
  is "Co-Founder & Physician Advisor" (not "Founder & Physician Advisor").
- Never "Medical Director", "Chief Executive Officer", "CEO" or "Co-Founder
  and Medical Director".
- He left academic medicine in 2017 and founded Doctors of Cannabis in 2018.
- Locations:
    Doctors of Cannabis: 5929 N May Ave, Oklahoma City, OK. Keep this; it
      supports DOC's Google Business Profile.
    Holistically Rx: 1717 E Cherokee St, Suite 103, Springfield, MO 65804.
      HRx has never been an Oklahoma City or Oklahoma business.
    Dr. Kaufman personally lives and works in the Springfield/Nixa, Missouri
      area; HRx's Springfield clinic is his office. Keep street addresses out
      of his Person JSON-LD.
- Licensure: he holds an active Oklahoma medical license and is a registered
  OMMA physician. He personally vets every provider in the Doctors of
  Cannabis network. Present-tense statements about the license, the OMMA
  registration and vetting DOC providers are accurate.
- Board certification: "Board certified in Internal Medicine, 1998". Do not
  say or imply it is current. He completed an Ophthalmology residency but is
  NOT board certified in Ophthalmology.
- Clinical status: does NOT see, diagnose or treat patients. Statements that
  he treats or evaluates patients are not accurate.
- HRx care model: care is delivered by independent, licensed providers. HRx
  is planning to engage an outside physician group to supervise and provide
  care, but nothing is signed. Do not name any provider group.
- Experience: "more than 30 years in medicine"
- Education and training:
    B.S., Psychology, Oklahoma State University, 1987
    M.D., University of Oklahoma College of Medicine, 1992 (Graduate of
      Outstanding Distinction)
    Transitional internship, University of Oklahoma College of Medicine,
      1992-1993
    Residency, Ophthalmology, University of Arkansas for Medical Sciences,
      1994-1996
    Residency, Internal Medicine, Providence Portland Medical Center,
      Portland, Oregon, 1996-1998 (NOT Providence St. Vincent)
- Academic career: Assistant Professor of Internal Medicine, University of
  Oklahoma College of Medicine, from 2010; Associate Program
  Director, Internal Medicine Residency; Medical Director, Residency Clinic;
  Chief Quality and Safety Officer, Department of Medicine. These are past
  roles and should read as past.
- Official profiles (the only ones to link as "his"):
    https://drerickkaufman.com
    https://www.linkedin.com/in/c-erick-kaufman-md-32a76b26
    https://www.doximity.com/pub/c-erick-kaufman-md
    https://www.youtube.com/@drerickkaufman

TASK 1 - AUDIT (read only)
In HubSpot, search both sites - website pages, landing pages, blog posts,
blog author records, global modules, headers, footers, templates, page titles,
meta descriptions and structured data (JSON-LD) - for anything that conflicts
with the fact sheet. Look specifically for:
- "Medical Director", "Chief Executive Officer", "CEO"
- "Founder & Physician Advisor" used for his Holistically Rx role (should be
  "Co-Founder & Physician Advisor"), or Mary Pearson missing as co-founder
- "Providence St. Vincent" (should be Providence Portland Medical Center)
- Holistically Rx described as an Oklahoma or Oklahoma City business, or his
  home location given as Oklahoma City
- "Docs of Cannabis" used as the brand name
- 2017 given as the founding year of Doctors of Cannabis
- "20 years", "over 20 years" or other experience figures
- Any Ophthalmology board certification claim
- State lists such as "Oklahoma, Indiana, and West Virginia"
- Present-tense statements that he treats, evaluates, sees or diagnoses
  patients (statements that he is licensed in Oklahoma, OMMA registered, or
  personally vets DOC providers are accurate; leave them)
- Any named physician or provider group for Holistically Rx
Report the findings as a table: URL, location on page, current text, proposed
text. Do not change anything yet.

TASK 2 - HOLISTICALLY RX AUTHOR RECORD
Blog author "Dr. Erick Kaufman, MD"
(holisticallyrx.com/health-blog/author/c-erick-kaufman-md). Replace the bio
with:

"I'm C. Erick Kaufman, MD, Founder & Physician Advisor of Doctors of Cannabis
and Co-Founder & Physician Advisor of Holistically Rx. I've spent more than 30
years in medicine as a physician, educator and researcher.

I trained in ophthalmology and internal medicine, became board certified in
Internal Medicine in 1998, and spent over a decade in multispecialty private
practice. In 2010 I joined the University of Oklahoma College of Medicine as
Assistant Professor of Internal Medicine, where I served as Associate Program
Director of the Internal Medicine Residency, Medical Director of the Residency
Clinic, and Chief Quality and Safety Officer for the Department of Medicine. I
also contributed to published research on Sjogren's syndrome with the Oklahoma
Medical Research Foundation.

I left academic medicine in 2017. In 2018 Mary Pearson and I founded Doctors
of Cannabis, and we co-founded Holistically Rx to help people who want a more
proactive, whole-person approach to their health.

I hold an active Oklahoma medical license, but I do not see, diagnose or treat
patients. Care through Holistically Rx is delivered by independent, licensed
providers. I write and review health education here and
at drerickkaufman.com.

Honors include Graduate of Outstanding Distinction, University of Oklahoma
College of Medicine (1992), and the Presbyterian Health Foundation Scholarship
for Honors Research (1989)."

Set the author's website to https://drerickkaufman.com and the LinkedIn field
to the LinkedIn URL above. If a matching author record exists on the DOC blog,
give it the same bio, adjusted so DOC is named first.

TASK 3 - DOCTORS OF CANNABIS BIO PAGE
docsofcannabis.com/about/dr-erick-kaufman. Keep its structure and the
education and career detail, which are accurate. Change only:
- Page title, heading and intro: "Founder & Physician Advisor" in place of
  "Medical Director".
- Board certification wording to "Board certified in Internal Medicine, 1998".
- Internal Medicine residency: Providence Portland Medical Center, Portland,
  Oregon, 1996-1998.
- Name Mary Pearson as Co-Founder wherever the founding of DOC is described.
- Add one sentence stating he does not see, diagnose or treat patients and
  that evaluations are performed by independent, state-licensed physicians.
- Add a visible link to https://drerickkaufman.com, plus the LinkedIn,
  Doximity and YouTube links.
- The sentence that he "personally vets every physician" is accurate and
  current. Leave it as written.

TASK 4 - STRUCTURED DATA
On both sites, wherever Dr. Kaufman appears in JSON-LD:
- Use "@id": "https://drerickkaufman.com/#person" so all three sites describe
  one person.
- "@type": "Person" (not Physician); jobTitle "Founder & Physician Advisor";
  sameAs = the four official profile URLs listed above. No street address in
  his Person data.
- Organization @ids must be "https://docsofcannabis.com/#organization" and
  "https://holisticallyrx.com/#organization". On each, founder lists both
  Dr. Kaufman by {"@id": "https://drerickkaufman.com/#person"} and Mary
  Pearson as {"@type": "Person", "name": "Mary Pearson"}.
- Doctors of Cannabis: name "Doctors of Cannabis", alternateName "DOC",
  foundingDate "2018", address 5929 N May Ave, Oklahoma City, OK.
- Holistically Rx: address 1717 E Cherokee St, Suite 103, Springfield, MO
  65804. No Oklahoma address.
- Remove any markup presenting him as a currently practicing provider at
  either brand (for example Physician with a practice address, opening hours
  or "accepting new patients").
Validate every changed block and report the result.

TASK 5 - TEXT FOR PROFILES YOU CANNOT EDIT
Draft, for Dr. Kaufman to paste himself, short replacement text for: LinkedIn
headline, About and location (Springfield, Missouri area); Doximity title and website; the LinkedIn company
page for Doctors of Cannabis (his role); The Org; and correction requests to
US News, Vitals and RateMDs, which currently show him as accepting new
patients with hospital affiliations. Keep each within the fact sheet.

RULES
- Do not edit, shorten or reword any legal, medical, FTC, HIPAA or cannabis
  scheduling disclaimer on either site. They were reviewed against current
  federal law and are correct as written.
- Do not change pricing, offers, state availability, review counts or ratings.
- Do not invent facts, awards, numbers or dates. If something is not on the
  fact sheet and you need it, ask.
- Change only what conflicts with the fact sheet. Leave design, layout and
  unrelated copy alone.
- Save every edit as a draft. Publish nothing until Dr. Kaufman approves the
  specific change.
- He works one step at a time. Finish Task 1, show the table, and wait for his
  go-ahead before each later task.

WHEN FINISHED
Give a short report: what was changed and where (with URLs), what is waiting
for his decision, and anything you could not access. After publishing, re-open
each live page and confirm the new text is showing.
```

## After you run it

Tell me when Claude has published. I will re-read both sites and confirm they match your fact sheet, then we move to LinkedIn, Doximity and the directory listings.

## Technical details
- On approval: save the prompt block above verbatim to your Files as `claude-prompt-doc-hrx-identity.md` and attach it in chat.
- No code, content or settings in this project change.
