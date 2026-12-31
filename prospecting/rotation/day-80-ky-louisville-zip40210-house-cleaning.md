# Day 80 — Kentucky | Louisville | ZIP 40210 | House cleaning

Cell: KY / Louisville / 40210 / "House cleaning" (exact category label). ZIP 40210 (Russell / West Louisville) has very few house-cleaning firms based in it, so qualifying businesses are Louisville-wide / Jefferson County residential cleaners whose own materials state they cover Louisville generally, with no service-area list excluding 40210 — no adjacent-ZIP expansion was needed to reach 3. Every business was verified from its own website first (residential house cleaning at customers' homes + public local phone), then deduped against /tmp/vs80/db-names-phones.txt (6,562 live-DB rows plus tonight's Wave 1 inserts) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone matches for any included business.

Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Sumak Wasi Cleaning | (502) 936-4408 | House cleaning | Louisville | http://www.sumakwasicleaning.com/ | info@sumakwasicleaning.com — http://www.sumakwasicleaning.com/ (own site contact block) | Medium — own site confirms Residential cleaning, move-in/out and Louisville founders ("Sumak Wasi Commercial & Residential Cleaning LLC brings five years of expertise to Louisville, KY"), with phone + email on own site; Medium because a Google listing shows a different number, (502) 930-1635 — the own-site number is used | http://www.sumakwasicleaning.com/ |
| Pros Cleanup | (502) 931-6480 | House cleaning | Louisville | https://proscleanup.com | proscleanup.ky@gmail.com — https://proscleanup.com (own site) | Medium — own site lists Regular, One-Time, Deep and Move-In/Out cleaning, "residential deep cleaning," service areas "Louisville, KY," with phone + email on own site; no ZIP-level service list published, so service_zips = [40210] only | https://proscleanup.com |
| Busy Brooms | (502) 267-1444 | House cleaning | Louisville | https://www.busybroomsky.com/ | info@busybroomsky.com — https://www.busybroomsky.com/ (own site footer) | High — own site: residential/routine house cleaning for homes across Louisville, KY and Jefferson County (which includes 40210), family-owned, phone + email + Louisville address on own site | https://www.busybroomsky.com/ |

## Dedupe / overlap skips (same name or phone in live DB or tonight's Wave 1)

- **Maid In Louisville ((502) 895-2067), Falls City Cleaners ((502) 208-3127), Maids In Apron ((502) 202-7542), The Cleaning Authority - Louisville ((502) 337-3518)** — SKIP: name/phone already in the live DB dump / tonight's Wave 1 inserts (Falls City and Maid In Louisville were included in tonight's 40202 cell).
- **Deep Blue Clean, 502 Star Cleaning Service, Premiere Cleaning, Cleanly Done** — SKIP for this cell: already included in tonight's Wave 1 40202 House cleaning cell (same businesses, Louisville-wide).
- **Day 26 Louisville House cleaning businesses already in DB** (Rocking Robins Maids LLC, Your Cleaning Krew, Maid in the Ville, Merry Maids of Louisville, MaidPro Louisville, Kentucky Maid, The Maids in Southern Louisville, Red Feather Cleaning, Olivia Cleans, Cleaning Maid EZ, Super Cleaning Service Louisville, Golden Glow Cleaning Service, ShineBrite Solutions, Sparkly Cleaners) — SKIP on sight: same name or phone in DB/prospecting files.
- No included name or phone matched the live DB dump or any prior file in ~/workspace/van-squad/prospecting/.

## Excluded (checked, did not pass the gates)

- **Grand Finale Cleaning ((502) 222-0736, info@gfcleaning.com)** — EXCLUDED for this cell: own site lists Louisville service areas as east/southeast only (St. Matthews, Lyndon, Jeffersontown, Middletown, Norton Commons, Anchorage, Prospect); no 40210 / West Louisville coverage confirmed from its own materials (same outcome as tonight's 40202 cell).
- **Gladly Clean ((502) 419-3285)** — EXCLUDED: own website contact page returned 404 in this run, so residential service could not be confirmed from its own materials (same outcome as Day 26 and tonight's 40202 cell).
- **502 Maids ((502) 287-0577), Afford-A-Maid ((502) 408-8259), Ashley's Cleaning Services ((502) 202-1962, 2701 W Market St), Nenas cleaners ((502) 612-3963)** — EXCLUDED: public listing only, no own website/materials confirming residential house cleaning.
- **Good Boys Services LLC ((502) 715-7050)** — EXCLUDED: BBB profile only in this run (residential cleaning, Jefferson County); no own website found, so house cleaning could not be confirmed from the business's own materials.
- **Positive Impact US ((502) 975-5608, 461 N 29th St, Louisville)** — EXCLUDED: own website could not be fetched/verified in this run and its listing categories are janitorial/business services; residential house cleaning not confirmed from its own materials.
- **Always Pristine Cleaning ((502) 771-7910)** — EXCLUDED: short-term-rental/Airbnb turnover specialist per its own LinkedIn/BBB materials and its own website could not be fetched in this run; general residential house cleaning not confirmed from its own materials.
- **The Cleaning Weirdos ((502) 754-3211), EMCA Cleaning Services LLC ((502) 609-3604)** — EXCLUDED: BBB listings only, no own website found (same outcome as Day 26).
- **Top Mops Cleaning Service** — EXCLUDED: its own site states it serves Lexington, Georgetown, Nicholasville and Versailles only — not Louisville.
- **Loubelle Cleaning ((502) 641-2507)** — EXCLUDED: listing shows Permanently Closed.
- **River City Clean ((888) 806-1644)** — EXCLUDED: toll-free-only number, no local operator phone confirmed.
- **Tower Cleaning Services, Kingdom Pacesetters Janitorial Service, Tallon Industrial Services, 360 Hazardous Cleanup, Derby City Cleaning & Restoration, Longevity Power Wash** — EXCLUDED: commercial/janitorial, industrial, biohazard/restoration, carpet or power-washing businesses, not general residential house cleaning.
- **Homeaglow, Thumbtack, Angi/HomeAdvisor listings** — EXCLUDED as sources/operators: national lead-gen/matching platforms with no local operator of their own.

## Leads

3 published emails collected (see matching -leads.json): Sumak Wasi Cleaning (info@sumakwasicleaning.com), Pros Cleanup (proscleanup.ky@gmail.com), Busy Brooms (info@busybroomsky.com) — all published on the businesses' own websites. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40210-house-cleaning-inserts.json — 3 businesses + 3 listings, exact coordinator shape (validated with python3 -m json.tool).
- day-80-ky-louisville-zip40210-house-cleaning-leads.json — 3 leads (validated with python3 -m json.tool).

Count: 3 businesses, 3 listings, 3 published-email leads.
