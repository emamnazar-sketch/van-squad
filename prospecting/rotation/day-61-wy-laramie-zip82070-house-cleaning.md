# Day 61 — Wyoming, Laramie, ZIP 82070, House cleaning

Cell: WY | Laramie | 82070 | House cleaning (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: NOT needed — 4 qualifying businesses found in Laramie / ZIP 82070 itself, so adjacent ZIP 82072 was not used.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Summit Elite Cleaning Services | (307) 314-8507 | House cleaning | Laramie | https://www.facebook.com/summiteliteclean/ | — none published that could be verified (no email shown on its Facebook page / Google listing) | High — the business's own Facebook-page description (carried on its Google listing, 1208 E Park Ave, Laramie) says it offers "scheduled cleans to deep cleans for residences and small businesses in the Laramie, Wyoming, and surrounding areas" and is insured and bonded, and its own Laramie 82070 job posting describes "a small, local cleaning service that does residential and business" work; phone is on its Google listing | Business's own Facebook page + Google Business listing |
| Clean Homes LLC | (307) 314-2874 | House cleaning | Laramie | http://cleanhomeswy.com/ | — none published that could be verified (own site shows a contact/estimate invitation, no email address) | Medium — own site is live under the exact name ("Home - Clean Homes LLC", inviting estimates) and its Google listing gives 1702 Ord St, Laramie with this phone; residential house cleaning is corroborated by its HomeAdvisor profile (One Time Interior House Cleaning, serving Laramie, in business since 2021, with a homeowner review describing a one-time/deep house clean), but the fetched homepage itself is sparse, so confidence is Medium | Business's own website + Google Business listing + HomeAdvisor profile |
| Sparkling clean LLC | (307) 217-2849 | House cleaning | Laramie | https://sites.google.com/view/sparklingcleanllc | — none published that could be verified (own Google Site carries no email address or phone in its fetched pages) | High — own Google Site (homepage + Services page, fetched in full) offers residential cleaning in Laramie — "customizable one-time deep cleaning or regularly scheduled maintenance" for homes, with a dedicated Residential Cleaning section — and its Google / BestProsInTown listings give 419 South 21st Street Ste 2, Laramie, WY 82070, categorized "House Cleaning Service", with this phone | Business's own website + Google Business listing |
| Gardea Services LLC | (307) 760-5429 | House cleaning | Laramie | — none recorded (see Dedupe/exclusion notes: the website on its Google listing is a parked/spam domain, not a verifiable business site, so website is blank in the inserts) | — none published that could be verified | Medium — the business's own HomeAdvisor profile statement says "Whether it's windows, post-construction or residential, we can take care of all of your cleaning service needs. Ask us about our weekly service!", and its Google/BBB listings give 1610 Arabian Dr, Laramie, WY 82070 with this phone; marked Medium because BBB also lists it under Commercial Cleaning Services / painting / lawn, so residential is one of several lines, not its sole focus | Business's HomeAdvisor profile + Google Business listing + BBB listing |

## Service ZIPs note
- Target ZIP 82070 is the only service_zip for every business: no business publishes a ZIP-coded service-area list, and phrases like "Laramie and surrounding areas" were not converted into invented ZIPs.

## Dedupe
- Grepped all files under ~/workspace/van-squad/prospecting/ (rotation .md / -inserts.json / -leads.json) for every included name and phone (314-8507, 314-2874, 217-2849, 760-5429): no matches in any prior batch. ("Sparkling Clean" hits in the Day 5 Billings and Day 7 Alamogordo files are different businesses with different phones, both already excluded there.)
- Live DB checked via vs_rest.py (name ilike + phone ilike for all four): no business with any of these names in Laramie and no business with any of these four phones. Name searches returned only unrelated out-of-state businesses (e.g. Summit Maids, Cleveland OH, (216) 877-8835; Jayne's Squeaky Clean Homes, MT, (406) 420-1310; Sparkling Perfection / Sparkling Queens in other states) — none is a duplicate.
- Day 6 Laramie 82070 Handyman cell (Honeydew Services LLC (307) 314-5731, Dawn's Handyman Services (307) 343-0905, Little Tree Handyman Service (307) 763-1068) was checked name-by-name and phone-by-phone: no overlap with this cell.
- Dedupe-skipped: none — no qualifying business had to be skipped as a duplicate.

## Exclusions / skips
- Oakman Cleaning Services ((307) 314-2287, 4211 E Crow Dr, Laramie; http://www.ocswyo.com/) — EXCLUDED on category fit: its own website, fetched in full, offers only professional window cleaning and solar-panel cleaning for residential and commercial customers; general house cleaning is not a stated service.
- 307 Maid ((307) 316-7009; https://307maid.com) — EXCLUDED on city: its own site's contact block and homepage state Cheyenne, WY as its base ("Cheyenne's Premier Cleaning Service"); it lists Laramie only as one of 13 served cities, so it does not meet this cell's Laramie-city requirement (it belongs to a Cheyenne cell). Its published email hello@307maid.com was therefore NOT recorded as a lead for this cell.
- Handy Helpers ((307) 761-2300, 282 N Lincoln St, Laramie) — EXCLUDED: no business website found, and residential house cleaning could not be confirmed from the business's own materials (Google listing categories are Cleaning Service / Contractor only).
- Mama Llama Services ((520) 508-1023, Square booking page) — EXCLUDED: house cleaning is offered on its booking page, but no Laramie location could be verified and its phone is a 520 (Arizona) number; Laramie presence unproven.
- Miracle Housekeeping & Handyman Services LLC ((307) 763-6607) — EXCLUDED on city: despite a stray BBB category-page snippet carrying a Laramie address, its own Google listing and website place it at 1762 Holmes Ave, Sheridan, WY — a Sheridan business, not Laramie.
- CleanSpace (cleanspace.com/us/wy/laramie) — EXCLUDED: national lead-gen platform that matches requesters with independent cleaners; no local operator of its own.
- Down To Earth Dry Cleaners & Laundry ((307) 745-3333, Laramie) — EXCLUDED: dry cleaning / laundromat storefront, not house cleaning.

Count: 4 businesses, 4 listings, 0 published-email leads (see -leads.json).

Thin-territory note: Laramie is a small market — Google surfaces only about 6 established cleaning providers in total. Four qualified here in 82070 itself; the remaining visible providers were excluded above for category fit (window-only), base city (Cheyenne / Sheridan), or lack of any own-materials confirmation. No 82072 expansion was needed.
