# Day 75 — Wisconsin × Milwaukee × ZIP 53204 × House cleaning

Researched 2026-12-26, Day 75
Cell: Wisconsin | Milwaukee | ZIP 53204 | House cleaning
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Molly Maid of East Metro Milwaukee and Racine | (414) 240-3356 | House cleaning | Milwaukee | https://www.mollymaid.com/locations/east-metro-milwaukee-racine/?cid=LSTL_MLY000192 | None published found | High — own location page/address is 530 S 11th Street #100, Milwaukee, WI 53204, in the target ZIP itself; listing description says "Locally owned and operated" and that the team cleans your home on a 44-point checklist with free in-home estimates; local 414 phone on its own location pages | Business's own website https://www.mollymaid.com/locations/east-metro-milwaukee-racine/?cid=LSTL_MLY000192 ; Google listing: 530 S 11th St #100, Milwaukee, WI 53204, same phone |
| Sparkly House Cleaning | (414) 581-1555 | House cleaning | Milwaukee | https://www.sparklyhousecleaning.com/milwaukee-home-cleaning | None published found | High — own Milwaukee house-cleaning page asks "About how big is your home?" / "Where's the home?" for an in-home flat-rate quote and prints (414) 581-1555 repeatedly; Google listing address 235 E Pittsburgh Ave is in Milwaukee 53204 (Walker's Point) | Business's own website https://www.sparklyhousecleaning.com/milwaukee-home-cleaning ; Google listing: 235 E Pittsburgh Ave, Milwaukee, same phone |
| LimpiaX Cleaning Service | (414) 775-7447 | House cleaning | Milwaukee | https://limpiaxcleaning.com/ | None published found | Medium — Google listing at 1625 S 8th St, Milwaukee (53204) as a Cleaning Service with a local 414 phone and its own website on the listing; the business's own site returned 403 to this run's fetch, so house-cleaning confirmation rests on the listing rather than the site's own text | Google Business listing: 1625 S 8th St, Milwaukee; website field https://limpiaxcleaning.com/ |
| Yikes Cleaning Services | (414) 877-1011 | House cleaning | Milwaukee |  | None published found | Medium — Google listing at 2035 S 1st St, Milwaukee (53204) as a Cleaning Service with a local 414 phone; no standalone website found to further confirm in this run | Google Business listing: 2035 S 1st St, Milwaukee |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json (formatted phone forms). The four included businesses and their phones do not appear in any prior inserts file.
- SKIPPED as duplicates (already inserted in a prior Milwaukee cell) — Magic Maid LLC, (414) 389-0287, and Maid Brigade of Milwaukee, (414) 384-4620: both were included in the Day 21 Milwaukee ZIP 53214 Deep cleaning inserts (day-21-wi-milwaukee-zip53214-deep-cleaning-inserts.json), so same name + same phone = skip for this cell, even though both serve 53204 homes. Magic Maid's published email sales@magicmaidmke.com was likewise already collected as a lead in that cell, so it is not re-listed here.
- Molly Maid note: (414) 240-3356 appears in prior files only as an EXCLUSION note in the Day 21 ZIP 53214 Deep cleaning batch (its territory did not clearly cover 53214 there) — it was never inserted in any cell (verified: no match in any *-inserts.json). For this cell its own address is inside 53204, so it qualifies.
- Excluded — Cream City Cleaners (creamcitycleaners.com): its own site states it is "a referral agency that connects clients with vetted professional cleaners. We do not directly employ the cleaners sent to you" — a lead-gen/referral model, not a local operator; also a 262 phone.
- Excluded — Two Maids (Milwaukee), (414) 800-2603: locally owned franchise, but its own Milwaukee service-area list names Milwaukee's north-side suburbs (Wauwatosa, Whitefish Bay, Shorewood, Glendale, Mequon, etc.) and its base is 231 N 76th St, 53213; coverage of 53204/downtown was not confirmed from its own materials in this run.
- Excluded — MaidBrite, (262) 251-8777: own site confirms Milwaukee-area house cleaning, but it is based in Menomonee Falls (53051) and no 53204-specific service confirmation was found; 262 number.
- Excluded — ND Commercial Cleaning, (608) 412-0752, 600 W Virginia St (53204): its own description is commercial/janitorial cleaning for businesses, not house cleaning; non-local 608 number.
- Excluded — JE Cleaning and Multiservices Pro, (308) 832-9468: multi-service cleaning/painting/landscaping/handyman business with a non-local 308 phone — no local corroboration.
- Excluded — Vazquez cleaning, (414) 888-9866, and Diamond Shines Cleaning, (414) 510-1047: both already appear in prior Milwaukee prospecting (Vazquez was an exclusion in the Day 21 ZIP 53215 cell for listing-only confirmation; Diamond Shines was inserted in that 53215 House cleaning cell) — skipped.
- Excluded — Lowe's Cleaning Services / Lowe's Air Duct Cleaning, (414) 522-1996: air-duct cleaning business, not house cleaning.
- No toll-free-only numbers were used; every included phone is a local 414 number found on a public source, preferring the business's own site where one exists.

## ZIP note

- No expansion to adjacent ZIP 53215 was made: that ZIP's House cleaning cell was already covered on Day 21 (day-21-wi-milwaukee-zip53215-house-cleaning), so expansion there was not permitted under the brief. The 53204 cell itself yielded 4 qualifying, non-duplicate businesses.
- service_zips in the inserts file is ["53204"] for every business: no included business published a specific list of service-area ZIPs on its own materials, so no ZIPs were invented beyond the target ZIP.
- Published emails: none of the four included businesses publishes a business email on its own site or listing in this run, so the leads file is an empty array.
