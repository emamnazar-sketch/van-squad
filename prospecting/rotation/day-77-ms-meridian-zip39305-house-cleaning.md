# Day 77 — Mississippi, Meridian, ZIP 39305 — House cleaning

Cell: MS | Meridian | 39305 | House cleaning
Date researched: 2026-12-28

Expansion note: Fewer than 3 qualifying businesses exist in 39305. The cell was expanded to adjacent Meridian ZIP 39301 as permitted — but 39301 was already covered on Day 23 (day-23-ms-meridian-zip39301-house-cleaning) and both of its inserted businesses are already in the live DB (see dedupe skips below), so the expansion added no new qualifying businesses. Territory is genuinely thin: Meridian's only two established house cleaners with their own websites are already in the directory.

## Qualifying businesses (1)

| Name | Phone | Category | City | Website | Published email + source URL | Confidence + one-line reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Sparkle & Style | (601) 938-4001 | House cleaning | Meridian | https://book.heygoldie.com/Sparkle-Style | None published on its booking page | High — its own booking page ("Cleaning & Mini Decor in Meridian") offers standard, deep and move-in/out cleaning for homes in "Meridian, MS + Surrounding areas" and publishes the text number 601-938-4001 on that page | https://book.heygoldie.com/Sparkle-Style (phone, home-cleaning services, Meridian MS location) | No name or phone match in day77-dump-opening.json or any file in ~/workspace/van-squad/prospecting/ (grep checked 2026-12-28). Service ZIPs: only 39305 claimed — the page states no specific service ZIPs, so none were invented. |

## Dedupe skips (already in live DB — Day 23, ZIP 39301 cell)

| Name | Phone | Reason skipped |
|---|---|---|
| Southern Maids Housekeeping LLC | (601) 616-8810 | Already in day77-dump-opening.json, service_zips ['39301'] — inserted Day 23. Name + phone match = skip. |
| Rabbit's Cleaning Services, LLC | (601) 513-4414 | Already in day77-dump-opening.json, service_zips ['39301', '39305'] — inserted Day 23 (its own address is in 39305). Name + phone match = skip. |

## EXCLUDED

| Name | Phone seen | Reason excluded |
|---|---|---|
| SERVPRO of Meridian | (601) 693-7300 | Restoration-first franchise; coordinator excluded it in the Day 23 cell on standing precedent (general cleaning is a restoration adjunct, not regular house cleaning). |
| Spiffy's Cleaning Crew | (769) 327-3060 | Website linked to the Meridian Google listing (spiffycleaningcrew.com) was re-opened 2026-12-28 and is Spiffy Cleaning Professionals, Parsippany / Morris County, NJ, phone (908) 967-5161 — website/phone mismatch; no own materials confirm Meridian, MS home cleaning. |
| Squeaky Clean Cleaning Service, LLC | (601) 480-4134 | Website linked to the Meridian listing (squeakycleancleaning.weebly.com) was re-opened 2026-12-28 and is a Greenfield/Ware, MA cleaner, phone 413-475-0734 — website mismatch; Google category is janitorial only. |
| Quality Affordable Cleaning Service | (601) 880-1399 | BBB category only "Cleaning Services" (8218 King Rd, Meridian, MS 39305); no own website/materials confirming house cleaning at homes (Day 23 finding, re-checked — no own site found). |
| Glory Commercial and Residential Cleaning Services LLC | (769) 298-8477 | BBB lists House Cleaning serving Lauderdale County, but no own website/materials found confirming home cleaning (Day 23 finding, re-checked). |
| Suttles Cleaning Crew | (601) 490-3840 | Google listing only; no own materials confirming cleaning at customers' homes (Day 23 finding, re-checked). |
| Rubye Disinfecting Service | No public phone found | Angi/HomeAdvisor self-description confirms locally owned Meridian-area cleaning, but those platforms hide its phone — no verifiable public phone, no own website found. |
| Bracken's Housecleaning | No public phone found | homeYou listing only (114 Shields Rd, Meridian, MS 39301); no own website and no verifiable public phone published. |
| The Cleaning Wiz | No public phone found | homeYou listing only; no own website and no verifiable public phone published. |
| CLEANING WELL SO YOU CAN TELL | No public phone found | HomeAdvisor self-description confirms residential cleaning in Meridian, but no verifiable public phone is published (platform hides it). |
| Ann Griffin Cleaning Service | (601) 775-3337 | BBB House Cleaning profile only, based in Conehatta, MS (39057), not Meridian; no own website/materials confirming Meridian home cleaning. |
| Southern Cleaning Services of Meridian, Inc. | (601) 553-8304 | Its own SBA/SAM narrative: janitorial services, 55% large industrial / 45% business offices & medical facilities — commercial janitorial, not house cleaning. Address is 39307. |
| Godwin Facility Services | (251) 434-4188 | Commercial janitorial / high-rise window / pressure washing per its own site; sole phone is out-of-state 251. Not house cleaning. |
| All Seasons Cleaning Pros (Meridian page) | (208) 922-0602 | Phone is Idaho (208) and the page conflates Meridian, ID with Meridian, MS — lead-gen / wrong-city, not a local Meridian, MS operator. |
| Maids Nation / The CoBuilders / Home Services Co | (888) 700-4001 etc. | National lead-gen / booking platforms with toll-free-only numbers and no local Meridian operator — excluded per rules. |
| Gardner's Carpet Cleaning | (601) 483-1785 | Carpet/upholstery/floor specialist only — not general house cleaning. |
| Clean Air Services | (601) 693-0371 | HVAC / air-duct environmental service, not house cleaning. |
| Imperial Cleaners & Laundry; Meridian Cleaners | (601) 485-3000; (601) 485-9244 | Storefront dry cleaners / laundromats — storefront-only. |

## Notes

- Count: **1 qualifying business** — shortfall is territory, not effort: this ZIP's (and adjacent 39301's) established house cleaners are already in the directory, and every remaining candidate failed a quality gate above.
- No email was published by the qualifying business, so the leads file is an empty array. No email was guessed.
- Phone format and insert shape match the Day 77 spec exactly; no extra keys, no city key in the inserts JSON (city is recorded in this batch file).
- Dedupe was checked against day77-dump-opening.json (6,316 rows; name + phone) and by grep against every file in ~/workspace/van-squad/prospecting/.
