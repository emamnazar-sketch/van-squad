# Day 80 — Kentucky | Louisville | ZIP 40202 | House cleaning

Cell: KY / Louisville / 40202 / "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js). Target ZIP 40202 is Downtown Louisville. Downtown itself is mostly commercial, so qualifying businesses are Louisville-wide residential cleaners whose own materials state they cover Louisville generally (or, for Falls City Cleaners, are based in directly adjacent 40204) with no service-area list excluding downtown — no adjacent-ZIP expansion beyond that was needed to reach 3+. Every business was verified from its own website first (residential house cleaning at customers' homes + public local phone on the site or a public listing), then deduped against the live DB dump at /tmp/vs80/db-names-phones.txt (6,562 businesses, re-fetched this run via the Supabase anon REST API because the pre-placed dump was missing) and a grep of ~/workspace/van-squad/prospecting/ — no exact name or phone matches for any included business.

Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

## Included (6)

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Deep Blue Clean | (502) 208-6655 | House cleaning | Louisville | https://deepblueclean.com/ | info@deepblueclean.com — https://deepblueclean.com/ (own site contact block) | High — own site: maintenance/deep/move house cleaning at Louisville homes, "We cover the Louisville area," phone + email on own site; address 6500 Glenridge Park Pl #10, Louisville, KY 40222 in listings | https://deepblueclean.com/ |
| 502 Star Cleaning Service | (502) 804-2333 | House cleaning | Louisville | https://www.502starservices.com/ | 502starservice@gmail.com — https://www.502starservices.com/ (own site) | High — own site: house cleaning for homes/apartments across Louisville, Jefferson and Bullitt Counties, "our team comes to you," phone + email on own site | https://www.502starservices.com/ |
| Premiere Cleaning | (502) 454-6243 | House cleaning | Louisville | https://www.louisvillepremierecleaners.com/ | office@premierecleaning.org — https://www.louisvillepremierecleaners.com/ (own site) | High — locally owned (named owner Krystal Jarrell); own site: house cleaning and maid service in Louisville or surrounding areas, same maid sent to your home, phone + email + address 211 Townepark Cir STE 100, Louisville, KY 40243 on own site | https://www.louisvillepremierecleaners.com/ |
| Falls City Cleaners | (502) 208-3127 | House cleaning | Louisville | https://www.fallscitycleaners.com/who-we-serve/residential-customers/ | CustomerService@FallsCityCleaners.com — https://www.fallscitycleaners.com/who-we-serve/residential-customers/ (own site footer) | High — locally owned; own residential page: standard/deep/move cleaning for houses, apartments and condos, cleaners come to the home; phone + email + address 944 Baxter Avenue, Suite 2F, Louisville, KY 40204 (adjacent to 40202) on own site | https://www.fallscitycleaners.com/who-we-serve/residential-customers/ |
| Cleanly Done | (502) 443-1689 | House cleaning | Louisville | https://cleanlydone.com/services/ | — none published on own site that could be verified | Medium — own site: one-time/recurring/deep/move cleaning tailored to your home or apartment, Louisville, KY, with phone +1 (502) 443-1689 on own site; no ZIP-level service list published, so service_zips = [40202] only | https://cleanlydone.com/services/ |
| Maid In Louisville | (502) 895-2067 | House cleaning | Louisville | https://www.maidinlouisville.com/ | — none published on own site that could be verified | Medium — own site now readable: locally owned since 1991, "Serving homes and businesses across Louisville," recurring house cleaning at homes; phone is from its Google Business listing (2027 Frankfort Ave, Louisville, KY 40206), not its homepage, hence Medium | https://www.maidinlouisville.com/ |

## Dedupe / overlap skips

- All 12 Louisville House cleaning businesses already in the live DB from Day 26 (40207 and 40218 cells) were skipped on sight — same name or phone = skip: Rocking Robins Maids LLC (502) 488-8685, Your Cleaning Krew (502) 618-9964, Maid in the Ville (502) 553-9575, Maids In Apron (502) 202-7542, The Cleaning Authority - Louisville (502) 337-3518, Merry Maids of Louisville (502) 369-0887, MaidPro Louisville (502) 254-9979, Kentucky Maid (502) 520-5223, The Maids in Southern Louisville (502) 795-0110, Red Feather Cleaning (502) 281-0731, Olivia Cleans (502) 417-8686, Cleaning Maid EZ, LLC (502) 551-9473. Several are Louisville-wide and would otherwise serve 40202.
- Also in DB and skipped: Super Cleaning Service Louisville (502) 230-6735, Golden Glow Cleaning Service (502) 594-0738, ShineBrite Solutions (502) 799-5074.
- No included name or phone matched the live DB dump (6,562 rows) or any prior file in ~/workspace/van-squad/prospecting/. Near-name check: "Maid In Louisville" is distinct from DB's "Maid in the Ville" (different name, phone, operator).

## Excluded (checked, did not pass the gates)

- **Scrub Lou ((502) 305-3625)** — EXCLUDED for this cell: its own site's service-area list is only Prospect, Saint Matthews, Highlands, Indian Hills, Hurstbourne and Jeffersontown; no downtown/40202 coverage confirmed from its own materials (same outcome as the Day 26 40218 cell). Its own-site email is obfuscated in fetched text, so no email was recorded.
- **Grand Finale Cleaning ((502) 222-0736, info@gfcleaning.com)** — EXCLUDED for this cell: own site lists Louisville service areas as east/southeast only (St. Matthews, Jeffersontown, Middletown, Norton Commons, Anchorage, Lyndon); no 40202 coverage confirmed.
- **Mia Cleaning And Painting Service LLC ((502) 224-8633)** — EXCLUDED: own site confirms house cleaning and prints its phone, but states no Louisville service area and no 40202 coverage (same outcome as the Day 26 40218 cell).
- **Gladly Clean ((502) 419-3285)** — EXCLUDED: own website returned 404 in this run (homepage/contact), so residential service could not be confirmed from its own materials (same outcome as Day 26).
- **502 Maids ((502) 287-0577, 325 W Main St, Louisville, KY 40202)** — EXCLUDED: downtown address and local phone on a Google/Meta listing only; no own website or own materials found confirming residential house cleaning.
- **Afford-A-Maid ((502) 408-8259, 100 E Main St, Louisville)** — EXCLUDED: listing only, no own website/materials confirming residential house cleaning from its own materials.
- **Rodriguez Cleaning and Restoration Services ((502) 365-6779)** — EXCLUDED: own site centres on carpet, tile/grout, upholstery and restoration, not general residential house cleaning.
- **Kentucky Style Cleaning / Sumak Wasi Cleaning ((502) 930-1635 listing / (502) 753-4004 BBB)** — EXCLUDED: conflicting phones across sources and no residential house-cleaning confirmation for 40202 from its own materials.
- **River City Clean ((888) 806-1644), Home Services Co ((888) 700-4001)** — EXCLUDED: toll-free-only numbers, no local operator phone confirmed.
- **SERVPRO of Downtown Louisville, Tower Cleaning Services, Kingdom Pacesetters Janitorial, Tallon Industrial Services, 360 Hazardous Cleanup** — EXCLUDED: specialty restoration, commercial/janitorial, industrial, or biohazard cleaning, not residential house cleaning.
- **Homeaglow, Thumbtack, Angi/HomeAdvisor, National Cleaner Connect listings** — EXCLUDED as sources/operators: national lead-gen/matching platforms with no local operator of their own.

## Leads

4 published emails collected (see matching -leads.json): Deep Blue Clean (info@deepblueclean.com), 502 Star Cleaning Service (502starservice@gmail.com), Premiere Cleaning (office@premierecleaning.org), Falls City Cleaners (CustomerService@FallsCityCleaners.com) — all published on the businesses' own websites. Cleanly Done and Maid In Louisville publish no readable business email on their own sites. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40202-house-cleaning-inserts.json — 6 businesses + 6 listings, exact coordinator shape.
- day-80-ky-louisville-zip40202-house-cleaning-leads.json — 4 leads.

Count: 6 businesses, 6 listings, 4 published-email leads.
