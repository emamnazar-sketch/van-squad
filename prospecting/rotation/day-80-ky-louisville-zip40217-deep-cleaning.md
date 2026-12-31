# Day 80 — Kentucky | Louisville | ZIP 40217 | Deep cleaning

Cell: KY / Louisville / 40217 / "Deep cleaning" (exact label verified in ~/workspace/van-squad/js/data.js). Target ZIP 40217 is Beechmont / south-central Louisville. All 3 qualifying businesses are Louisville operators whose own materials state they serve Louisville generally (no service-area list excluding 40217) — no adjacent-ZIP expansion was needed to reach 3. Every business was verified from its own website first (residential deep cleaning performed at customers' homes + public local phone on the site), then deduped against /tmp/vs80/db-names-phones.txt (6,562 live-DB rows plus tonight's Wave 1 inserts) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone match for any included business.

Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Goodwork Cleaning | (502) 754-7548 | Deep cleaning | Louisville | https://goodworkcleaning.com/ | hello@goodworkcleaning.com — https://goodworkcleaning.com/ (own site footer/contact block) | High — own site: "Compare standard, deep and move cleaning" for homes, priced deep cleaning for a home, "Local to Louisville," phone + email on own site; its Google listing address is on Inverness Ave in south Louisville near 40217 | https://goodworkcleaning.com/ |
| Pros Cleanup | (502) 931-6480 | Deep cleaning | Louisville | https://proscleanup.com | proscleanup.ky@gmail.com — https://proscleanup.com (own site contact block) | High — own site services menu lists a named "Deep Cleaning Services," text states "residential deep cleaning," serving Louisville, KY, with phone (502) 931-6480 + email on own site | https://proscleanup.com |
| Your Spotless Solutions | (502) 902-5581 | Deep cleaning | Louisville | https://www.yourspotlesssolutions.com/ | None published on own site | Medium — own site: Louisville house cleaning for homes, "Whether you need a one-time deep cleaning or regular maintenance," phone (502) 902-5581 on own site; Medium because the site is generic with no ZIP-level service list and no named deep-cleaning service page | https://www.yourspotlesssolutions.com/ |

Service ZIPs: no included business publishes a ZIP list, so service_zips = ["40217"] only for all three.

## Dedupe / overlap skips (already in live DB — same name OR phone = skip, even though they offer deep cleaning)

- Deep Blue Clean — (502) 208-6655 — in DB (Day 80 Wave 1, 40202 House cleaning). SKIP.
- 502 Star Cleaning Service — (502) 804-2333 — in DB (Day 80 Wave 1). SKIP.
- Premiere Cleaning — (502) 454-6243 — in DB (Day 80 Wave 1). SKIP.
- Falls City Cleaners — (502) 208-3127 — in DB (Day 80 Wave 1); own site explicitly offers Deep cleaning. SKIP.
- Cleanly Done — (502) 443-1689 — in DB (Day 80 Wave 1); own site offers "The Deep Clean." SKIP.
- Maid In Louisville — (502) 895-2067 — in DB (Day 80 Wave 1). SKIP.
- Red Feather Cleaning — (502) 281-0731, Golden Glow Cleaning Service — (502) 594-0738, ShineBrite Solutions — (502) 799-5074, Super Cleaning Service Louisville — (502) 230-6735 — all in DB from Day 26 Louisville Deep cleaning (40206). SKIP.
- Rocking Robins Maids LLC — (502) 488-8685, Your Cleaning Krew — (502) 618-9964, Maid in the Ville — (502) 553-9575, Maids In Apron — (502) 202-7542, The Cleaning Authority - Louisville — (502) 337-3518, Merry Maids of Louisville — (502) 369-0887, MaidPro Louisville — (502) 254-9979, Kentucky Maid — (502) 520-5223, The Maids in Southern Louisville — (502) 795-0110, Olivia Cleans — (502) 417-8686, Cleaning Maid EZ, LLC — (502) 551-9473 — all in DB from Day 26 Louisville House cleaning cells. SKIP.

## Exclusions

- **Scrub Lou ((502) 305-3625)** — EXCLUDED for this cell: own site's service-area list is only Prospect, Saint Matthews, Highlands, Indian Hills, Hurstbourne and Jeffersontown (east/northeast); no 40217 / Beechmont coverage confirmed from its own materials (same outcome as Day 26 40218 and Day 80 40202 cells).
- **Grand Finale Cleaning ((502) 222-0736)** — EXCLUDED: own site lists Louisville service areas as St. Matthews, Jeffersontown, Middletown, Norton Commons, Anchorage and Lyndon only; no south-Louisville / 40217 coverage.
- **Lovely Cleans ((502) 509-2639)** — EXCLUDED: own site sells cleaning by the hour (Focused Refresh / Detailed Clean / Complete Reset for "deeper attention") but does not name a deep-cleaning service, and no phone was readable on its own homepage — deep cleaning not confirmed from its own materials.
- **Hygienic Solutions Cleaning Services ((502) 287-1699, 4772 Allmond Ave)** — EXCLUDED: Illinois-centred green janitorial company (Bloomington/Peoria, IL); its own site confirms residential + commercial green cleaning generally but no residential deep-cleaning offer for Louisville homes was confirmed from its own materials.
- **IZITClean ((502) 443-5679, 313 W Southside Ct)** — EXCLUDED: own website returned 404 in this run, so no own materials were available to confirm residential deep cleaning.
- **Kentucky Style Cleaning / Sumak Wasi Cleaning ((502) 930-1635 listing / conflicting BBB number)** — EXCLUDED: conflicting phone numbers across sources and no residential deep cleaning confirmed from its own materials (same outcome as Day 26 cells).
- **Gladly Clean ((502) 419-3285)** — EXCLUDED: own website returned 404 in prior Louisville runs; residential deep cleaning not confirmed from its own materials.
- **Helping Devine** — EXCLUDED: offers deep cleaning to Louisville Metro homes but publishes no public phone (contact form only).
- **Two Maids (New Albany, IN — (812) 778-2755)** — EXCLUDED: nearest location is in New Albany, Indiana; no Louisville, KY local operator for 40217 confirmed.
- **eMaids** — EXCLUDED: no Louisville location; only a national toll-free number (855) 362-4371.
- **River City Clean ((888) 806-1644)** — EXCLUDED: toll-free-only number.
- **SERVPRO of Downtown Louisville, 360 Hazardous Cleanup, Bio-One of Louisville, ServiceMaster Building Services, Tallon Industrial Services, Kingdom Pacesetters Janitorial** — EXCLUDED: restoration / biohazard / commercial-janitorial / industrial cleaning, not general residential deep cleaning.
- **Homeaglow, Thumbtack, Angi/HomeAdvisor listings** — EXCLUDED: national lead-gen / marketplace platforms with no local operator of their own.

## Leads

2 published emails collected (see matching -leads.json): Goodwork Cleaning — hello@goodworkcleaning.com (own site), Pros Cleanup — proscleanup.ky@gmail.com (own site). Your Spotless Solutions publishes no business email on its own site. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40217-deep-cleaning-inserts.json — 3 businesses + 3 listings, exact coordinator shape.
- day-80-ky-louisville-zip40217-deep-cleaning-leads.json — 2 leads.

Count: 3 businesses, 3 listings, 2 published-email leads.

## Coordinator dedupe note (Day 80 insert)
Goodwork Cleaning and Pros Cleanup were each researched into multiple cells tonight with the same phones. Goodwork is kept once in the 40213 House cleaning cell; Pros Cleanup is kept once in the 40210 House cleaning cell. Both were removed from this cell's inserts before posting. This cell nets 1 business (Your Spotless Solutions).
