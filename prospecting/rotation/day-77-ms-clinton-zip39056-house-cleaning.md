# Day 77 — Mississippi, Clinton, ZIP 39056, House cleaning

**Cell:** MS × Clinton × 39056 × "House cleaning"
**Date researched:** 2026-12-28
**Result: 1 qualifying business.** Clinton is thin for this category after dedupe: every strong Clinton-serving operator found is already in the directory or was already used in another Day-77 cell tonight (see Skips). The instructed expansion to adjacent Jackson 39209 was checked — the three Jackson house cleaners found in Wave 1 tonight (Cleaning Jackson, The Clean Clean, Maid For Cleaning Services, in day-77-ms-jackson-zip39209-house-cleaning-inserts.json, and also re-used in the Ridgeland cell) are duplicates and were skipped, and no other 39209 cleaner passed the gates. No ZIPs were invented; the one business below publishes no ZIP-level service list, so `service_zips` = ["39056"] only. Its phone is a Mississippi local number (769) — no toll-free-only business was included.
**Dedupe:** Name and phone checked against ~/workspace/van-squad/prospecting/rotation/day77-dump-after-w1.json and grepped against every file in ~/workspace/van-squad/prospecting/ (including all other Day-77 cells written tonight) — no match for the business below.

## Qualifying businesses (1)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| BW Cleaning Services | (769) 666-9058 | House cleaning | Clinton | http://www.bwcleaningservice.net/ | — none published on its own site that could be verified | Medium — own site (fetched this run): "Basic Housekeeping and Deep Cleaning… to homes and businesses across Mississippi", "Whether it's your home, office, or construction site", based in Canton, MS in the Jackson metro; HomeAdvisor pages show it serving Jackson/Raymond and surrounding areas (Clinton is the adjacent Jackson-metro city in Hinds County). Medium, not High, because its own site makes a statewide rather than a Clinton-specific service claim and its phone appears on its Google listing, not on its own site | http://www.bwcleaningservice.net/ (own site) and Google Business listing for BW Cleaning Services, Canton, MS (phone +1 769-666-9058) | No name or phone match in day77-dump-after-w1.json or any prospecting file. Note: the Day-77 Madison cell excluded this business for that cell because it makes no Madison claim; it is included here only on the broader Jackson-metro/statewide basis above, flagged Medium for the coordinator. Its own site titles it "BW Cleaning Service" (singular); the Google listing name "BW Cleaning Services" is used. |

## Email leads (0)

See day-77-ms-clinton-zip39056-house-cleaning-leads.json — empty array; no business in this cell publishes an email that could be verified (BW Cleaning Services publishes none on its own site).

## Skipped — duplicates (already in the DB or used in another Day-77 cell tonight)

- **Pro Clean Cleaning Solutions** — (769) 666-1719, https://www.msproclean.com/ — otherwise the strongest Clinton candidate (own site: residential & commercial cleaning, recurring house cleaning/deep/move-in-out, phone and email office@msproclean.com printed on its own site; its own posts say "Proudly serving Jackson, Madison, Clinton, Ridgeland, Brandon" and list its address as Clinton, MS 39056) — SKIPPED AS DUPLICATE: the same name + phone were already used tonight in the Day-77 Brandon 39047 house-cleaning cell (day-77-ms-brandon-zip39047-house-cleaning-inserts.json, with its lead already recorded there). Counted once, in Brandon.
- **A Clean Slate LLC** — (601) 519-7457 — SKIPPED: already used tonight in the Day-77 Madison 39110 cell and present in the after-W1 dump, even though its own Google location list explicitly includes Clinton, MS.
- **Trusty Joe Cleaning Service** — (601) 374-2418 — SKIPPED: already used tonight in the Day-77 Madison cell / in the dump, even though its own site has a Clinton, MS page ("We serve homes and properties throughout Clinton, MS").
- **The Clean Clean** — (769) 487-5908 — SKIPPED: already used tonight in the Day-77 Jackson 39209 (Wave 1) and Ridgeland cells / in the dump, even though its own materials list Clinton among the Hinds County cities it serves.
- **Cleaning Jackson** — (601) 522-2522 — SKIPPED: already used tonight in the Day-77 Jackson 39209 (Wave 1) and Ridgeland cells.
- **Maid For Cleaning Services** — (601) 278-9413 — SKIPPED: already used tonight in the Day-77 Jackson 39209 (Wave 1) and Ridgeland cells.
- **Two Maids of Jackson** — (601) 419-3888 — SKIPPED: already in the DB (Day-23 Jackson cell).
- **Merry Maids of Jackson** — (601) 975-4012 — SKIPPED: already in the DB (Day-23 Jackson cell); its own Ridgeland page lists Clinton in its service areas and a newer Ridgeland number (601-286-1865), but it is the same franchise operator already seeded.
- **The Maids in Jackson** — (601) 932-7171 — SKIPPED: already in the DB (Day-23 Jackson cell); its own site has a Clinton, MS house-cleaning page and says its team travels "from Brandon to Clinton".
- **Magic Maids** (601) 856-4100, **Rand's Cleaning Services** (601) 454-3016, **Kays Cleaning Service** (769) 251-3705, **Princess Cleaning Services LLC** (769) 224-0890, Byram, **Go Green Cleaning** (601) 832-9384, **Smith Cleaning Service, LLC** (601) 717-3175, **Southern Sparkle Cleaning LLC** (601) 808-0819, **DEkADENCE Cleaning** (601) 488-8400, **Foster's Cleaning and Moving Services** (601) 291-7936, **Legendary Presence Cleaning Service** (601) 665-7304, **MS Integrity Cleaning Services, LLC** (601) 639-5408 — all SKIPPED: already in the DB from the Day-23 Jackson/Flowood cells (present in the after-W1 dump by name and phone).
- **Clinton 39056 Pressure washing operators** (The Guys Exterior Cleaning (601) 202-1189, Premier Lawn And Pressure Washing Services (601) 688-9696, Pressure Pros of MS, LLC (601) 940-5896, Advanced Pressure Washing Services (601) 633-3373) — already in the DB from the earlier Clinton pressure-washing cell and wrong category for this cell.

## Excluded

- **Clean Hustle Cleaning Co** — (769) 262-7308, 107 Hartfield Pl, Clinton, MS — EXCLUDED: Google listing only (category "Cleaning Service", no website); no own materials confirming residential in-home cleaning could be found, and the same Clinton address is also the FMCSA address of an unrelated logistics carrier, so the listing could not be verified to the gate.
- **Sparkle Pro USA** — (769) 610-9677, https://sparkleprousa.com — EXCLUDED: commercial-led (own site is "Professional Commercial Cleaning Services", serving Mississippi and the Southwest / nationwide), no Clinton or residential house-cleaning claim in its own materials (same exclusion as Day 23).
- **Facility Solution Services** — (601) 966-2618, Jackson — EXCLUDED: janitorial/facility services, commercial only.
- **Prewitt Contract Services Inc** — (601) 924-3373, Clinton — EXCLUDED: its own description is a commercial janitorial company (banks, industrial, schools, offices, medical), not house cleaning.
- **Lee's Janitorial Service** — Clinton, (601) 925-8804 — EXCLUDED: commercial cleaning only per its own profile.
- **College Cleaners** — (601) 924-5373, Clinton — EXCLUDED: storefront dry cleaner/laundromat, not house cleaning.
- **Eliteness Cleaning Maid Service** — EXCLUDED: only phone is toll-free (855) 949-4401.
- **Molly Maid** — EXCLUDED for this cell: no Jackson/Clinton local operator with a local phone could be verified; only the national (800) 665-5962 number is published (same finding as Day-77 Madison).
- **Listing-only cleaners with no own website/materials confirming residential in-home cleaning and no Clinton service claim** — EXCLUDED: Tiki's Tidy Professionals (769) 262-7142, Raymond; Ebenezer services llc (601) 316-0528, Raymond; A Swifty Service (601) 497-2510, Byram; P J's Cleaning Services (601) 878-0267, Terry; Ocdcleaningms (601) 554-6242, Florence (Facebook only); Nikki's Desirable Cleaning (601) 965-2056; Catt Cleaning Solutions (601) 519-6556; Topp Knotch Kleaning (601) 826-8599; The Master Maids (601) 715-6211; Blessings and Cleaning Services (601) 383-1295; Magnolia Housekeeping Services (769) 233-3744; Flores cleaning (769) 770-3834 — all Jackson/Raymond-area listings excluded on the same basis as the Day-23 and Day-77 Jackson/Madison cells.
- **Homeaglow / Care.com / HomeAdvisor / Angi / Maids Nation / Go Sit Back Clinton pages** — EXCLUDED: national lead-gen/marketplace platforms with no local operator.

## Files

- Batch: day-77-ms-clinton-zip39056-house-cleaning.md (this file)
- Inserts: day-77-ms-clinton-zip39056-house-cleaning-inserts.json — 1 business + 1 listing, fresh UUIDs, service_zips ["39056"] only
- Leads: day-77-ms-clinton-zip39056-house-cleaning-leads.json — empty array
- Nothing was inserted into any database; js/data.js was not edited; no git was used.
