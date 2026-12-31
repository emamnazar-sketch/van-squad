# Day 80 — Kentucky | Louisville | ZIP 40213 | House cleaning

Cell: KY / Louisville / 40213 / "House cleaning" (exact label per task brief). Target ZIP 40213 is Beechmont / South Louisville (Oakdale, Wilder Park area). No business below publishes a ZIP-level service list that includes or excludes 40213, so all are Louisville-wide / Greater Louisville residential cleaners whose own materials confirm house cleaning at customers' homes, with no service-area list excluding south Louisville — no adjacent-ZIP expansion was needed to reach 3+. Every business was verified from its own website first, then deduped against /tmp/vs80/db-names-phones.txt (6,589 rows: live DB plus tonight's Wave 1 inserts) and a grep of ~/workspace/van-squad/prospecting/ — no exact name or phone matches for any included business.

Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Goodwork Cleaning | (502) 754-7548 | House cleaning | Louisville | https://goodworkcleaning.com/ | hello@goodworkcleaning.com — https://goodworkcleaning.com/ (own site) | Medium — own site: standard/deep/move cleaning for Louisville homes, "Local to Louisville," phone + email on own site, based on Inverness Ave near 40213; no ZIP list published, so service_zips = [40213] only. Note: its Google listing shows a different number, (502) 912-1102 — the own-site phone is used per brief preference | https://goodworkcleaning.com/ |
| Pros Cleanup | (502) 931-6480 | House cleaning | Louisville | https://proscleanup.com | proscleanup.ky@gmail.com — https://proscleanup.com (own site) | Medium — own site: regular, one-time, deep and move-in/out cleaning including residential deep cleaning, service area "Louisville, KY," phone + email on own site; no ZIP list published, so service_zips = [40213] only | https://proscleanup.com |
| Lovely Cleans | (502) 509-2639 | House cleaning | Louisville | http://lovelycleans.com/ | — none published on own site that could be verified | Medium — own site: customized home cleaning visits in "Louisville · Southern Indiana," background-checked cleaners come to the home; phone is from its Google Business listing / its own listing description ("Call or text 502-509-2639"), not its homepage, hence Medium; no ZIP list, so service_zips = [40213] only | http://lovelycleans.com/ |
| Mia Cleaning And Painting Service LLC | (502) 224-8633 | House cleaning | Louisville | https://www.miacleaningandpaintingservice.com/ | — none published on own site that could be verified | Medium — own site has a dedicated "House Cleaning" section ("We bring a new level of clean to your home") and prints phone +1 (502) 224-8633; listing address 7215 Aurora Dr, Louisville (south Louisville); no service-area/ZIP list published, so service_zips = [40213] only | https://www.miacleaningandpaintingservice.com/ |
| Maebys Cleaning Services LLC | (502) 291-9669 | House cleaning | Louisville | https://maebyscleaning.com/ | maebysgarcia@gmail.com — https://www.maebyscleaning.com/blog/409-professional-move-in-cleaning-pros-and-cons-explained (own site blog page, plain text) | Medium — own site: recurring/deep/move residential cleaning, "proudly serve … Louisville … and surrounding communities throughout the Greater Louisville, KY Area," phone on own site, base address 5814 Cole Ave, Louisville; named sub-areas skew east/northeast, so Greater Louisville claim keeps this at Medium; no ZIP list, so service_zips = [40213] only | https://maebyscleaning.com/ |

## Dedupe / overlap skips

- All Louisville House cleaning businesses already in the live DB / Wave 1 were skipped on sight — same name or phone = skip: Merry Maids of Louisville (502) 369-0887, The Cleaning Authority - Louisville (502) 337-3518, MaidPro Louisville (502) 254-9979, The Maids in Southern Louisville (502) 795-0110, Super Cleaning Service Louisville (502) 230-6735, Maid In Louisville (502) 895-2067, plus Wave 1 (40202 cell) inserts Deep Blue Clean, 502 Star Cleaning Service, Premiere Cleaning, Falls City Cleaners, and Cleanly Done. Several are Louisville-wide and would otherwise serve 40213.
- No included name or phone matched the dedupe file or any prior file in ~/workspace/van-squad/prospecting/. Conflicting-phone check: Goodwork's Google-listing number (502) 912-1102 was NOT used; the own-site number (502) 754-7548 was used and is also dedupe-clean.

## Excluded (checked, did not pass the gates)

- **Scrub Lou ((502) 305-3625)** — EXCLUDED for this cell: its own site's service-area list is only Prospect, Saint Matthews, Highlands, Indian Hills, Hurstbourne and Jeffersontown; no 40213 / south-Louisville coverage confirmed from its own materials (same outcome as Day 26 40207/40218 and Day 80 40202 cells). Its own-site email is obfuscated in fetched text, so no email was recorded.
- **Grand Finale Cleaning ((502) 222-0736)** — EXCLUDED: own site lists Louisville service areas as east/southeast only; no 40213 coverage confirmed (same outcome as prior cells).
- **Ward Edison Cleaning Services ((502) 595-8899, 2911 Preston Hwy)** — EXCLUDED: own site is building maintenance / facility management for commercial facilities only; no residential house cleaning confirmed.
- **Hygienic Solutions Cleaning Services ((502) 287-1699, 4772 Allmond Ave)** — EXCLUDED: Illinois-based multi-city janitorial/green-cleaning operation; its Kentucky LLC was administratively dissolved in 2020 per KY Secretary of State, and no Louisville residential house-cleaning operator was confirmed from its own materials.
- **IZITClean ((502) 443-5679, 313 W Southside Ct)** — EXCLUDED: own website returned 404 for both homepage and /contact in this run, so residential house cleaning could not be confirmed from its own materials.
- **Always Pristine Cleaning ((502) 771-7910)** — EXCLUDED: specializes in Airbnb / short-term-rental turnovers per its own LinkedIn/BBB materials; general residential house cleaning not confirmed, and its own website could not be fetched in this run.
- **Family Cleaning Service LLC ((502) 807-8175, 4509 Hazelwood Ave), Avada Cleaning Services ((502) 365-6779, 4850 Crittenden Dr — same number as Rodriguez Cleaning in listings, conflicting), Above and Beyond ((502) 881-2082), 502 Shine Cleaning Services ((502) 408-3112)** — EXCLUDED: listing-only, no own website/materials confirming residential house cleaning (Avada also has a conflicting-phone problem).
- **Kaufman Carpet Cleaning ((502) 266-5623, 4514 Illinois Ave, 40213), Rodriguez Cleaning and Restoration Services ((502) 365-6779), COIT ((502) 636-1401)** — EXCLUDED: carpet / tile / upholstery / restoration specialists, not general residential house cleaning.
- **Southside Cleaners, Evergreen Cleaners, Luxuree Cleaners, Parrot Cleaners** — EXCLUDED: dry cleaners / laundries, not house cleaning.
- **ServiceMaster Building Services, Xtreme Clean Commercial Cleaning, Kenway Distributors** — EXCLUDED: commercial / janitorial / industrial cleaning, not residential house cleaning.
- **River City Clean ((888) 806-1644), ecomaids (800) 326-6243 — its "Louisville" pages are Louisville, Nebraska)** — EXCLUDED: toll-free-only / wrong-state.
- **502 Maids ((502) 287-0577), Afford-A-Maid ((502) 408-8259)** — EXCLUDED: listing only, no own website/materials confirming residential house cleaning (same outcome as Day 80 40202 cell).
- **Homeaglow, Thumbtack, Angi/HomeAdvisor listings** — EXCLUDED as sources/operators: national lead-gen/matching platforms with no local operator of their own.

## Leads

3 published emails collected (see matching -leads.json): Goodwork Cleaning (hello@goodworkcleaning.com, own site), Pros Cleanup (proscleanup.ky@gmail.com, own site), Maebys Cleaning Services LLC (maebysgarcia@gmail.com, own site blog page). Lovely Cleans and Mia Cleaning And Painting Service LLC publish no readable business email on their own sites. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40213-house-cleaning-inserts.json — 5 businesses + 5 listings, exact coordinator shape.
- day-80-ky-louisville-zip40213-house-cleaning-leads.json — 3 leads.

Count: 5 businesses, 5 listings, 3 published-email leads.

## Coordinator dedupe note (Day 80 insert)
Pros Cleanup was researched into three cells tonight (40210, 40213, 40217) with the same phone (502) 931-6480. Kept once, in the 40210 House cleaning cell; removed from this cell's inserts before posting. This cell nets 4 businesses.
