# Day 74 — Louisiana / New Orleans / ZIP 70118 / House cleaning

Cell: LA | New Orleans | 70118 | "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-25
Status: PREPARED, NOT INSERTED
Email leads: 1 published address collected (see leads file)

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Maid in NOLA | (504) 919-1644 | House cleaning | New Orleans | https://www.maidinnola.com/ | info@maidinnola.com — published in footer of its own website https://www.maidinnola.com/ | High — own site (crawled 2026-12-20, current version) is headed "Premium Home & Commercial Cleaning in Greater New Orleans", offers recurring/deep/move-in/out house cleaning in homes, says "Family-Owned Since 2011", "based in Lakeview", and consistently prints only (504) 919-1644 and address 118 W. Harrison Ave., Suite 301, New Orleans, LA 70124 on its own pages — in-home cleaning, local phone and New Orleans base all confirmed from own materials; the current site resolves the older second-number issue (see Dedupe) | https://www.maidinnola.com/ | Grep of ~/workspace/van-squad/prospecting/ (excluding dump files) for name and (504) 919-1644: no prior insert — only held/excluded mentions in Day-20 Metairie/New Orleans cells (see below). No match by name or phone in any prior batch. |
| First Home Cleaning of New Orleans | (504) 541-5099 | House cleaning | New Orleans | https://www.firsthomecleaning.com/ | None published found | Medium — own site confirms residential cleaning in New Orleans homes ("best house and office cleaning services", residential/apartment cleaning, regularly scheduled options, "Locally owned") and its Google listing describes it as "locally owned and operated house cleaning company... Our main focus is house cleaning services" at 4114 Prytania St Unit 5, New Orleans, LA 70115; Medium because its own site publishes no phone, so phone (504) 541-5099 comes from its Google Business listing | Own website https://www.firsthomecleaning.com/ ; Google Business listing (phone + Prytania St address) | Grep for name and (504) 541-5099 in prospecting: no match, no prior insert. |
| Have It Maid | (504) 919-6694 | House cleaning | New Orleans | http://www.haveitmaidnola.com/ | None published found | Medium — own site is titled "Residential/Commercial Cleaning \| New Orleans", lists Deep Clean, Move-In/Out cleaning for homes and apartments, and prints in its own footer "Have It Maid - New Orleans Cleaning Service, LLC, 7555 Michigan Street, New Orleans, LA 70128-1928. +15049196694" — residential in-home cleaning, local phone and New Orleans base confirmed from own materials; Medium because its own homepage is sparse on recurring house-cleaning detail | http://www.haveitmaidnola.com/ | Grep for name and (504) 919-6694 in prospecting: no prior insert — only a held mention in Day-20 Metairie deep-cleaning file ("based in New Orleans — not Metairie"). No match by name or phone in any prior batch. |

## Dedupe

- Checked every candidate name AND phone by grep against ~/workspace/van-squad/prospecting/ (batch .md / -inserts.json files; large DB dump JSONs excluded from the name/phone conclusions after an initial full grep returned only unrelated dump rows), including Day-20 Louisiana files.
- **The IMaids ((504) 331-3038, 7823 Birch St, New Orleans, LA 70118) — DEDUPE SKIP.** It is physically in 70118, but it was already included in the Day-20 New Orleans ZIP 70112 house-cleaning cell (same name + same phone), so it is NOT repeated here.
- **Best Cleaning Nola ((504) 201-8616), Geaux Maids of New Orleans ((504) 475-4823) — DEDUPE SKIP.** Already included in Day-20 New Orleans 70112 house-cleaning cell.
- **Angie Nola Maids ((504) 518-2158), NOLA Maid Easy ((504) 315-8112), 504 Clean Dat ((504) 732-0007), The Maids of New Orleans ((504) 883-5000), Live Fresh Cleaning Service ((504) 326-5068) — DEDUPE SKIP.** Already included in Day-20 Metairie 70001 house-cleaning cell.
- **Elite Touch Cleaners ((504) 249-8571, book@elitetouch-cleaners.com) — DEDUPE SKIP.** Its own New Orleans page confirms house cleaning in Carrollton/Uptown and publishes phone + email, but it was already included in the Day-20 Metairie ZIP 70002 deep-cleaning cell (same name + same phone), so it is NOT repeated here. Its email was therefore NOT collected as a new lead for this cell.
- **The Ready Maids ((504) 421-0504) — DEDUPE SKIP.** Already included in Day-20 Metairie 70002 deep-cleaning cell (same name + same phone); also Metairie-based.
- Maid in NOLA phone note: the Day-20 70112 file excluded it over a second number, (504) 324-3959, in an older footer. Its current own website (crawled 2026-12-20) publishes only (504) 919-1644 — in the header ("Call (504) 919-1644"), body ("call/text (504) 919-1644") and footer/business block — and its Google listing publishes the same (504) 919-1644. The verifiable-phone gate is now met on the business's own current materials.
- No included business matches any earlier batch by name or phone.

## Excluded

- Sweeping Hands Cleaning Service LLC ((504) 610-5305, info@sweepinghands.com) — own site bases it in Gretna, LA 70053/70056 ("We are based in Gretna, Louisiana"), not New Orleans; held for a Gretna cell, not this New Orleans cell.
- NolaMaid Services LLC ((504) 517-0333, mail@nolamaid.com) — own site gives its address as 27 Forstall Ave, Kenner, LA 70065; city is Kenner on its own materials, not New Orleans.
- Home Maid Cleaning and Property Management Services ((504) 517-6243) — excluded in Day-20 as a specialty: its own materials target Airbnb/VRBO hosts and commercial customers (short-term-rental turnover/property management), no general homeowner house-cleaning offer.
- Perfect Touch Maid Service ((504) 401-6137) — Metairie-based (4430 S I-10 Service Rd W, Metairie), no New Orleans base; no verifiable own website confirming New Orleans house cleaning.
- Pelican Maids New Orleans ((504) 826-3278) — Metairie address (609 Metairie Rd, Metairie) on its listing and no verifiable own website found; listing-only.
- Phresh Clean Services & Management ((504) 541-4697) — own/listing description centres on vacation-rental, venue, office and commercial cleaning/management, not general homeowner house cleaning.
- The Cleaning Authority – New Orleans, Molly Maid, Merry Maids, MaidPro, Two Maids — national franchises, excluded per brief.
- Homeaglow / Angi / Thumbtack / HomeGuide / HomeAdvisor listings — lead-gen platforms, excluded per brief.

## ZIP note

ZIP 70118 (Carrollton / Hollygrove / Leonidas) itself holds almost no house-cleaning operators addressed inside it other than the already-seeded The IMaids (Birch St, 70118 — dedupe skip above), so per the expansion rule the sweep covered adjacent/other ZIPs within the same city of New Orleans: the included businesses are based in 70124 (W Harrison Ave, Lakeview), 70115 (Prytania St, Uptown) and 70128 (Michigan St, New Orleans East), all in New Orleans proper, and all serve the city including 70118. None publishes a ZIP-code service list (service areas are named as towns/neighbourhoods only), so service_zips is ["70118"] for all three — no town names were converted to ZIPs.

## Count

- Qualifying businesses prepared: 3
- Email leads: 1 (Maid in NOLA — info@maidinnola.com, published on its own website; the other two included businesses publish no email found)
- Files: day-74-la-new-orleans-zip70118-house-cleaning.md, -inserts.json (3 businesses + 3 listings), -leads.json (1 entry)
- Status: PREPARED, NOT INSERTED
