# Day 67 — Kansas, Manhattan, ZIP 66503, House cleaning

Cell researched 2026-12-18 (Day 67 run). Insert-ready: **4 businesses**, **1 lead**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js.
No ZIP expansion needed — 4 qualifying Manhattan operators serve Manhattan / 66503 (Emerald is addressed in 66503 itself on its own site; the others are Manhattan-based operators whose own materials confirm citywide in-home cleaning, so service_zips = ["66503"] plus each business's own stated address ZIP where it differs).
Dedupe: checked against every .md / -inserts.json / -leads.json file in ~/workspace/van-squad/prospecting/ (including tonight's parallel Day-67 Kansas cells) by name and phone — see the A Polished Home exclusion below; no other collisions.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Emerald Cleaning Services | (785) 323-8743 | House cleaning | Manhattan | https://emeraldscleaning.com/ | romualdoborrero@yahoo.com — own site business block https://emeraldscleaning.com/ | High — own site prints phone, email and "1317 Frontier Ln Manhattan, KS 66503" (in the target ZIP itself); residential maid / house cleaning in Manhattan homes described throughout | Own website + Google listing |
| Caribbean Shine LLC | (785) 209-4249 | House cleaning | Manhattan | http://caribbeanshinecleaning.com/ | none found on own site | High — own site (as Caribbean Shine Cleaning Services, LLC) prints phone (785) 209-4249, offers residential cleaning, and says it serves Manhattan, KS, bringing services "to your doorstep"; own address 2726 Amherst Ave Unit F, Manhattan, KS 66502 added to service_zips | Own website + Google listing |
| Merry Maids of Manhattan | (785) 620-1963 | House cleaning | Manhattan | https://merrymaids.com/home-cleaners-manhattan-ks | none found on its location page | Medium — franchise location page prints "Merry Maids of Manhattan, 2049 Ft. Riley Lane, Manhattan, KS 66502" and phone 785.620.1963 for home cleaning in Manhattan homes; ⚠️ its Google listing shows a different number, (785) 537-6243 — own-site number used per prefer-own-site rule and flagged here (same franchise-unit pattern as prior Merry Maids cells) | Own location page + Google listing |
| Legacy Cleaning Company | (785) 713-1968 | House cleaning | Manhattan | — none verifiable | none found | Medium — Google Business listing only: Cleaning Service, 604 Harland Dr, Manhattan, KS (west Manhattan, 66503 area), phone (785) 713-1968; house cleaning is in-home by nature, no own website found | Google Business listing |

## Leads (1)
- Emerald Cleaning Services — romualdoborrero@yahoo.com — published in the business block on its own website https://emeraldscleaning.com/ (address/phone/email block at the foot of the homepage). Recorded exactly as published; no address was guessed for any other business.

## Exclusions / dedupe notes

- **A Polished Home** — (785) 380-3138, 3266 Kimball Ave, Manhattan, KS 66503, https://www.apolishedhome.com/ — EXCLUDED AS DUPLICATE: already inserted in the prior Day-11 Lawrence cell (day-11-ks-lawrence-zip66044-house-cleaning-inserts.json) under the same name and phone, with its lead info@apolishedhome.com already collected there. Same name + same phone = skip, per dedupe rule.
- **Lemondrop Cleaning Co.** — (816) 300-3388, Manhattan service-area page, 1960 Kimball Ave — EXCLUDED: its own Terms of Service state Lemondrop "arranges and administers residential and specialty cleaning services through independently operated cleaning providers contracted by Lemondrop" — an intermediary/booking platform, not a verified local operator for this cell; phone is a Kansas City (816) number serving many KS/MO markets.
- **Walmart House Cleaning Services** — (833) 600-0406 — EXCLUDED: national retailer, toll-free number.
- **AllStar Services Inc.** — (785) 565-8735 — EXCLUDED on category fit: carpet / upholstery / janitorial specialist, not general house cleaning.
- **Matco Solutions** — (785) 477-7180 — EXCLUDED on category fit: carpet, tile & grout, air-duct cleaning specialist per its own site.
- **Dees Cleaning Services** — (785) 565-2375, 701 Osage St — EXCLUDED for this cell: east-Manhattan (66502) address, Google-listing only, no own materials confirming service in 66503.
- **Super Maids Cleaning Services / ScrubHub Cleaning** — EXCLUDED: HomeAdvisor marketplace profiles only, no verifiable public phone outside the marketplace; ScrubHub is commercial / property-turnover focused.
- No other included business publishes a readable email on its own site or a claimed listing, so the leads file contains only the Emerald entry.
