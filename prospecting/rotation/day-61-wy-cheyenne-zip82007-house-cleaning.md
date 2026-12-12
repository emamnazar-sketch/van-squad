# Day 61 — Wyoming, Cheyenne, ZIP 82007, House cleaning

Cell: WY | Cheyenne | 82007 | House cleaning (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
Note: Cheyenne 82001 House cleaning was covered on Day 6 (2026-10-18) — all four Day 6 businesses (Little Joe Company LLC, 307 Maid, Cleaning and Things, That Extra Touch Professional Cleaning Services) are already in the live DB and are skipped below as duplicates.
ZIP expansion: USED — ZIP 82007 itself yielded no new qualifying operators beyond the Day 6 duplicates, so the cell expanded to adjacent Cheyenne ZIP 82001 / Cheyenne-wide operators, as permitted. All three businesses below serve Cheyenne homes citywide; none publishes service-area ZIPs, so each carries service_zips = ["82007"] only (the target ZIP) and no ZIPs were invented.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Jazzy's Cleaning Services | (307) 355-9533 | House cleaning | Cheyenne | https://jazzyscleaningservices.com/ | Jazmynehill92@gmail.com — https://jazzyscleaningservices.com/ (business's own website, Additional Details block) | Medium — own site describes "Premium residential and commercial cleaning services in Wyoming," deep cleans and move-outs for homes, and prints this phone twice plus its email; Google listing shows a one-digit-different number ((307) 355-9532), so the own-site number is used and confidence is Medium | Business's own website + Google Business listing (1231 Gettysburg Dr, Cheyenne) | No match in prospecting files or live DB (only "Jazzy Fresh Mobile Detailing," MI, (734) 252-9210 — different business) |
| Griselda's Cleaning | (702) 610-5388 | House cleaning | Cheyenne | http://griseldascleaning.com/ | — none published that could be verified | Medium — own site now confirms residential service ("spotless homes," Residential and Commercial cleaning, Basic/Deep/Move-In-Move-Out services, home-cleaning testimonials) and prints this phone with its Cheyenne address, 1764 Newton Drive; the number carries an out-of-state (702) area code, which is why this is Medium, not High | Business's own website + Google Business listing | Was EXCLUDED on Day 6 only because residential service could not then be verified from its own website; its own site now confirms it, so the Day 6 exclusion reason no longer applies. No live-DB row under this name |
| Refresh And Renew Cleaning | (307) 630-6152 | House cleaning | Cheyenne | http://refreshandrenewcleaning.booksy.com/ | — none published that could be verified | Medium — its own Booksy booking page's offerings include "Residential cleaning" alongside post-construction and commercial, at 2422 Duff Ave, Cheyenne; phone is on its Google Business listing, but the Booksy page itself redirects in a text fetch, so verification rests on listing data | Google Business listing / business's own Booksy booking page + HomeAdvisor profile (Maid Service, Cheyenne) | No match in prospecting files or live DB ("The Refresh Krewe Cleaning Services," LA, (504) 858-4052 — different business) |

## Service ZIPs note
- Target ZIP 82007 is the only entry in every business's service_zips. None of the three publishes a service-area ZIP list on its own materials, so no ZIPs were added or invented.

## Dedupe-skipped (duplicates)
- Little Joe Company LLC ((307) 634-5203), 307 Maid ((307) 316-7009), Cleaning and Things ((307) 256-8639), That Extra Touch Professional Cleaning Services ((307) 421-3131) — SKIPPED: all four were seeded from the Day 6 Cheyenne 82001 House cleaning cell and are confirmed present in the live DB (verified by name/phone query this run).
- Grepped all prospecting .md / -inserts.json / -leads.json files for every included name and phone (Jazzy's, Griselda's, Refresh And Renew, 355-9533, 630-6152, 610-5388): the only hits are Griselda's Day 6 exclusion note (addressed above) and an unrelated "Griselda's Housecleaning" of Benton, AR (Day 19, no phone found — different business).
- Live DB name checks (Jazzy / Griselda / Refresh / Renew) returned only unrelated out-of-state businesses with different phones.

## Excluded (checked, did not pass the gates)
- Busy Bees Housekeeping ((307) 220-7338, Google listing) — EXCLUDED: its own website (busybeeshousekeeping.com) is firewall-blocked and residential house cleaning still cannot be confirmed from its own materials (same outcome as Day 6).
- Right-Hand Ma'am LLC ((307) 631-4741) — EXCLUDED: its own page (brand.page/Righthandmaam) publishes phone and email (Righthandmaamllc@gmail.com) but describes no services at all, so residential house cleaning could not be confirmed from its own materials.
- Tabbys Totally Clean ((307) 365-1686) — EXCLUDED: Google listing only, no verifiable business website; residential service not confirmed from its own materials.
- 1st Choice Cleaning Services ((307) 214-7599) and K & Ks cleaning services ((720) 577-9706) — EXCLUDED: social-media listings only, no verifiable business website; K & K's also shows an out-of-state (720) phone.
- Hello Clean & Company ((307) 218-4894) — EXCLUDED: multi-state Colorado-based operator; its Cheyenne page covers property-management/commercial cleaning only — residential house cleaning for Cheyenne homes not confirmed from its Cheyenne materials.
- Custom Cleaning & Lawn Care ((307) 632-0312) — EXCLUDED on category fit (commercial janitorial/lawn positioning; also excluded Day 6).
- Steampower / All Star Carpet Cleaning / Service First Carpet Cleaning & Restoration — EXCLUDED on category fit: carpet cleaning only, not house cleaning.
- Fish Window Cleaning ((307) 317-0900) — EXCLUDED on category fit: window cleaning only, national franchise location page.
- Cheyoming Facility Cleaning ((307) 365-1978) and Automated Maintenance Systems ((307) 635-6205) — EXCLUDED on category fit: facility/commercial janitorial, no residential house cleaning confirmed.
- Homeaglow and other national matching / lead-gen platforms serving Cheyenne — EXCLUDED on the standing gate (national lead-gen, no local operator).

## Transparency notes
- Jazzy's Cleaning Services: Google listing phone ends …9532; the business's own website prints (307) 355-9533 twice — the own-site number is recorded.
- Griselda's Cleaning: the (702) number is the phone the business itself prints on its own website's contact block and on its Google listing; no other phone is published.

Count: 3 businesses, 3 listings, 1 published-email lead (see -leads.json).
Thin-territory note: Cheyenne is a small market — after the Day 6 duplicates, only 3 new operators pass all gates; several plausible names fail on own-materials verification (Busy Bees, Right-Hand Ma'am, Tabbys).
