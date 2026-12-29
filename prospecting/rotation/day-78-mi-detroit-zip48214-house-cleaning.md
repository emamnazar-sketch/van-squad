# Day 78 — Michigan × Detroit × ZIP 48214 × House cleaning

- **Cell:** Michigan | Detroit | 48214 | House cleaning (exact category label verified in js/data.js)
- **Date:** 2026-12-29
- **Expansion:** None needed — 6 qualifying businesses serve 48214 / Detroit (Wayne County). No adjacent-ZIP expansion used.
- **Dedupe:** Every candidate name AND phone checked against (a) `day78-dump-opening.json` (6,373 businesses) and (b) `grep -r` across all files in `~/workspace/van-squad/prospecting/`. No matches for any included business. Note: the dump contains unrelated "Nikki Ultimate Cleaning Services" (Austin, TX, (512) 649-6158) — different business, different phone, not Nikki's Cleaning Services LLC of Detroit. All 8 businesses from the Day 24 Detroit 48226 house-cleaning cell (Green Maids of Detroit, Dust Til' Dawn Cleaning, Metro Detroit Maids, Deep Clean Kings, MAID Detroit, BH Cleaning Service Metro Detroit, ProMaids Co, FreshSpace Cleaning Detroit) are already in the DB and were excluded here.
- **Service ZIPs:** All businesses get `service_zips = ["48214"]` only. None publishes a ZIP list on its own site — they publish city/county/neighborhood names only (Detroit, Wayne County, East English Village, Metro Detroit), so no ZIPs were added or invented.
- **Mobile/on-site:** House cleaning is performed in the customer's home for every business below, confirmed from the business's own website/materials.

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Nikki's Cleaning Services LLC | (214) 264-4596 | House cleaning | Detroit | https://www.nikkiscleaningservicesllc.com/ | nmorris313mi@gmail.com — https://www.nikkiscleaningservicesllc.com/ | High — own site: "Based in Detroit, Michigan, we provide reliable residential and commercial cleaning"; phone and email on own site | https://www.nikkiscleaningservicesllc.com/ |
| A Clean House by Suzann LLC | (586) 277-1123 | House cleaning | Detroit | https://www.acleanhousebysuzann.com/ | smayes@acleanhousebysuzann.com — https://www.acleanhousebysuzann.com/ | High — own site's Wayne service list includes East English Village (a Detroit neighborhood in 48214), Grosse Pointe and Harper Woods; recurring/deep/move house cleaning in homes; phone and email on own site | https://www.acleanhousebysuzann.com/ |
| Hustle & Bussell Cleaning Services | (586) 270-3056 | House cleaning | Detroit | https://hustlenbussellcleaningservices.com/ | info@hustlenbussellcleaningservices.com — https://hustlenbussellcleaningservices.com/ | High — own site: house cleaning for homeowners across Oakland, Wayne and Macomb counties, 50-mile radius from Bloomfield Hills (48214 is in Wayne County, within radius); phone and email on own site | https://hustlenbussellcleaningservices.com/ |
| BnB Home Cleaning | (313) 356-7220 | House cleaning | Detroit | https://www.bnbdetroit.com/ | None published on own site found | High — own FAQ: house-cleaning brand of Detroit-based Best In Business Services LLC; one-time/deep/move-in-out/recurring cleaning across Detroit and every Detroit neighborhood; Detroit mailing address, "we come to you"; phone on own site | https://www.bnbdetroit.com/faq/ |
| Kenya Cleaning Services | (313) 455-7498 | House cleaning | Detroit | https://www.kenyacleaningservices.com/ | kenyacleaningservices@yahoo.com — https://www.kenyacleaningservices.com/ | Medium — own site is titled Residential Cleaning and lists its office phone (313) 455-7498 and email; Expertise lists it serving the Detroit metro with home cleaning in homes | https://www.kenyacleaningservices.com/ |
| Michigan Cleaning Experts | (313) 217-6767 | House cleaning | Detroit | http://michigancleaningexperts.com/ | None published on own site found | Medium — own site: "serves Detroit and communities across Wayne County, Oakland County, and Macomb County" with house/same-day cleaning; local 313 phone on own site | http://michigancleaningexperts.com/blog/same-day-cleaning-service-detroit/ |

## Email leads

Published emails are leads only — never written to a business profile. 4 leads in the matching `-leads.json`:

| Business | Email | Source URL |
|---|---|---|
| Nikki's Cleaning Services LLC | nmorris313mi@gmail.com | https://www.nikkiscleaningservicesllc.com/ |
| A Clean House by Suzann LLC | smayes@acleanhousebysuzann.com | https://www.acleanhousebysuzann.com/ |
| Hustle & Bussell Cleaning Services | info@hustlenbussellcleaningservices.com | https://hustlenbussellcleaningservices.com/ |
| Kenya Cleaning Services | kenyacleaningservices@yahoo.com | https://www.kenyacleaningservices.com/ |

## Excluded

| Candidate | Reason |
|---|---|
| Green Maids of Detroit, Dust Til' Dawn Cleaning, Metro Detroit Maids, Deep Clean Kings, MAID Detroit, BH Cleaning Service Metro Detroit, ProMaids Co, FreshSpace Cleaning Detroit | Already in the live DB from the Day 24 Detroit 48226 cell — dedupe skip |
| Motown Maid Service | Its own FAQ states it is a directory, not a cleaning company — lead-gen/directory, no local operator of its own |
| Professional Taskmasters | Listed website professionaltaskmasters.com is a parked domain for sale — no verifiable business website |
| Cleaning in Action (Detroit) | Own site could not be fetched/verified in this run and no phone was verified from its own materials — not confirmed, excluded rather than assumed |
| D.O.L.L.S. Cleaning | Own site's stated service areas are Macomb/Oakland counties and the Grosse Pointes — no Detroit/Wayne County service confirmed from its own materials |
| Hustle & Glow Home Cleaning | Grosse Pointe Farms home cleaner, but its own site does not state a Detroit service area — service to 48214 not verified |
| Cleaning by Jen | Own site states service to homeowners across Macomb County / Southeast Michigan — no Detroit/Wayne County service confirmed from its own materials |
| Homeaglow, The Maids, Merry Maids, Molly Maid | National lead-gen platform / national franchises with no Detroit local operator and local phone verified for 48214 |
| King and Queen Cleaning Team (9471 Beaconsfield St, Detroit) | No own website found; residential house cleaning not confirmed from the business's own materials — only a Google listing phone |
| Jones Cleaning Services, Pearls Cleaning, Detroit Cleaning Pro, Top Hood Cleaners, Blueface Cleaning Systems, Eco-Clean Power Washing | Excluded in the Day 24 Detroit review (commercial-only, parked domain, or toll-free-only) — unchanged |

## Files

- `day-78-mi-detroit-zip48214-house-cleaning.md` — this file
- `day-78-mi-detroit-zip48214-house-cleaning-inserts.json` — 6 businesses + 6 listings, validated with `python3 -m json.tool`
- `day-78-mi-detroit-zip48214-house-cleaning-leads.json` — 4 email leads, validated with `python3 -m json.tool`

No database inserts were made; no files outside this batch were edited.
