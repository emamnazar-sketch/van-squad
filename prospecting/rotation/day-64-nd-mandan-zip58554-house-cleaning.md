# Day 64 — North Dakota, Mandan, ZIP 58554 — House cleaning

Rotation 2. Cell target: Mandan, ND 58554, category "House cleaning" (exact label).
Mandan is thin for this category: most Mandan cleaners with strong own-website verification were already taken tonight by the Bismarck 58503 cell or were already in the live DB (see dedupe below). Per the cell rule, the sweep expanded to adjacent Bismarck ZIPs — every qualifying Bismarck house cleaner found there is already in the live DB, in tonight's 58503 cell, or was excluded in that cell's file, so the expansion added 0. Final count is an honest 3.
Service ZIPs: no included business stated additional service-area ZIPs numerically on its own materials, so service_zips = ["58554"] for all (target ZIP only; no ZIPs invented).

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Tokach's Total Home Cleaning | (701) 426-6667 | House cleaning | Mandan | https://g.page/tokachcleaning | — none published | Medium — Google Business listing at 215 Schlosser Ave SE, Mandan, ND describes itself as "Residential/Commercial Cleaning, Deep Cleaning, General Cleaning, Move In/Out Cleaning" with phone (701) 426-6667; residential home cleaning is explicit, but it has no standalone own website (its listed website is its Google page) — noted as excluded for that reason in the Bismarck cell, included here as the Mandan-based business this cell targets | Google Business listing https://g.page/tokachcleaning |
| Happy Home Cleaning Service | (701) 214-1336 | House cleaning | Mandan |  | — none published | Medium — Google Business listing at 803 Collins Ave #3, Mandan, ND, category Cleaning Service, phone (701) 214-1336; the business name itself specifies home cleaning and there is no commercial/janitorial indication; no own website found | Google Business listing (place_id 308477744832539) |
| Anna Marie Housekeeping | (701) 527-3933 | House cleaning | Mandan |  | — none published | Medium — Google Business listing at 211 11th Ave SE, Mandan, ND, category Cleaning Service, phone (701) 527-3933; "Housekeeping" is residential home cleaning by definition and there is no commercial indication; no own website found | Google Business listing (place_id 216462494729626) |

## Dedupe / exclusions

Checked against ~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json (5,489 businesses; name OR phone match = skip) and grep of ~/workspace/van-squad/prospecting/ — none of the 3 included names or phones appear in the DB. "Happy Home Cleaning Service" / (701) 214-1336 and "Anna Marie Housekeeping" / (701) 527-3933 appear nowhere in prospecting; "Tokach's Total Home Cleaning" appears in prospecting only as an exclusion note in tonight's Bismarck 58503 file (it was not included there).

Already taken — NOT repeated:
- Anco Cleaning Company (701) 222-8866 — Mandan HQ (106 11th Ave NE), but already included tonight in the Bismarck 58503 house-cleaning cell.
- Scrubbing Bubbles Cleaning (701) 333-8677 — Mandan HQ (3950 21st St SE, Mandan, ND 58554), but already included tonight in the Bismarck 58503 house-cleaning cell.
- Toy's House Cleaning (701) 955-4434 — Mandan (1500 7th Ave SE, 58554), already in the live DB.
- Also already in the live DB for the Bismarck/Mandan area: 701 Cleaning (701) 498-2368; Superior Clean (701) 220-3114; Sunny Maids (701) 221-2084; Divine Cleaning Services (701) 251-4305; Kuhn's Cleaning Service (701) 471-4027; Busy Mom Home Cleaning (701) 934-3914; Fairy Maidz (701) 425-6083; Morrell's Cleaning Service (701) 333-8491; Superior Cleaning Solutions (701) 312-0337; MaidThat Cleaning (701) 922-3088; Star Bright Professional Cleaning Services (218) 731-9417.
- Already included tonight in the 58503 cell: Keely's Cleaning Crew, Sunny Side Cleaning, Northern Standard Cleaning Services.

Excluded:
- Partners in Grime (701) 751-3363, Mandan (109 Collins Ave) — own site (partnersingrime.co) is titled "Commercial Cleaning" and says commercial cleaning is its specialty; Google description is commercial/office/janitorial only. Commercial-focused, residential house cleaning not confirmed from its own materials. (Its site does publish 2.fighting.grime@gmail.com, but the business is excluded, so no lead was collected.)
- Action Cleaning Service (701) 258-1258, Mandan — own site is fire/water restoration, carpet and upholstery cleaning, mold remediation; not general house cleaning.
- Extreme Cleaning (701) 929-7100, Mandan — own site: commercial kitchen hood & exhaust cleaning, multi-state operation; not house cleaning.
- Danmarck Property Services (701) 391-7348, Mandan — Google listing only (cleaning/janitorial/property services), no confirmation of residential house cleaning from its own materials.
- Wow Factor Cleaning (701) 954-0672, Clean Tidy Spaces (701) 391-4650, RLN Cleaning (701) 425-9069, all Mandan — Google listings only with a generic "Cleaning Service" category and no description confirming residential/house cleaning; held to the same gate that excluded Bis-man Elite Cleaning in the 58503 cell.
- Bismarck expansion sweep: Bismarck Cleaning Services (701) 390-1848 — found only on Angi/HomeAdvisor lead-gen profiles, no own website; All Clean Solutions, Bis-man Elite Cleaning, Clean Slate Solutions (no verifiable phone), Progressive Maintenance — all already excluded in the 58503 cell file for the reasons stated there; SERVPRO of Bismarck / Homeaglow / National Cleaner Connect — national franchise / lead-gen, excluded.

## Leads

0 published emails collected: none of the 3 included businesses publishes an email address on its own website or Google listing (no own websites found for two of them; Tokach's listed site is its Google page, which publishes no email). The matching -leads.json is an empty array.
