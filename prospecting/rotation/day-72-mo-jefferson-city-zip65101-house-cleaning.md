# Day 72 — Missouri — Jefferson City — ZIP 65101 — House cleaning

Cell: Jefferson City, MO × ZIP 65101 × category "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-23 (Night of Dec 22–23)
Count: **3 businesses**

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Dust and Shout | (573) 464-3573 | House cleaning | Jefferson City | https://dustandshout.com/ | None recorded — an email is shown on the business's own site but was redacted in the fetched copy, so no address was guessed or recorded | High — own website confirms recurring, deep, and move-in/out cleaning in customers' homes in Jefferson City & Mid-Missouri; phone taken from its own site | Own website https://dustandshout.com/ | No name or phone match in day72-dump-opening.json (5,985 rows) or any file in ~/workspace/van-squad/prospecting/. Note: a public listing shows a different phone, (573) 641-8573; the own-site phone was used per brief. Based at 1110 Missouri Blvd, Jefferson City, MO 65109 (adjacent ZIP), serving Jefferson City including 65101 |
| Jefferson City Cleaning Services LLC | (573) 619-8809 | House cleaning | Jefferson City | https://www.jeffersoncitycleaningservices.com | clean.jccs@gmail.com — own website https://www.jeffersoncitycleaningservices.com (mailto link in Contact Us section) | High — own website confirms 100% family-owned residential cleaning performed in customers' homes, with phone and email published on the site | Own website https://www.jeffersoncitycleaningservices.com | No name or phone match in day72-dump-opening.json or any prospecting file. Based in Jefferson City, MO 65109 (adjacent ZIP, per LinkedIn listing), serving Jefferson City including 65101 |
| Home Sweet MO Cleaning Co. | (573) 616-8732 | House cleaning | Jefferson City |  | None recorded — an email appears only on a third-party directory (welistthem.com), not on the business's own site or Google listing, so it was not collected as a lead | Medium — public listings give a Jefferson City, MO 65101 address (1403 Friendship/Freedom Road) and describe professional residential cleaning in Mid-Missouri homes; phone corroborated across multiple public listings; the business's own website currently serves only a placeholder page, so no website is listed | Public listings: justpaste.it/c6ng2 business listing; markets.financialcontent.com press release naming the business, Jefferson City address in ZIP 65101, phone, and website https://www.homesweetmocleaning.com/ | No name or phone match in day72-dump-opening.json or any prospecting file. Address is in the target ZIP 65101 |

## ZIP note

Target ZIP 65101 was researched first. Three qualifying businesses were found for the cell. One (Home Sweet MO Cleaning Co.) is addressed in 65101 itself; the other two are Jefferson City–based in the adjacent ZIP 65109 and serve homes across Jefferson City including 65101, so the cell includes adjacent-ZIP-based local operators serving 65101. service_zips for every business is ["65101"] only — no business stated additional service-area ZIPs in its own materials, so none were added.

## Exclusions

- Merry Maids of Jefferson City — national franchise; excluded per brief.
- MaidPro Jefferson City — national franchise; excluded per brief.
- ABM Janitorial Services — national commercial janitorial company, not local house cleaning; excluded.
- Junior's ProClean — own website is floor/carpet/upholstery and air-duct cleaning, not general house cleaning; category mismatch, excluded.
- Clearly Clean (Jefferson City, (573) 418-4071) — residential cleaning confirmed from public posts, BUT the name "Clearly Clean" already appears in prior prospecting files (day-07 NM Rio Rancho, day-42 NH Salem, day-63 NM Rio Rancho); skipped under the same-name dedupe rule and noted here.
- Serene Clean (Jefferson City, (573) 313-3333) — locally owned residential cleaning per Angi, BUT the name "Serene Clean" already appears in prior prospecting files (day-17 IA Cedar Rapids, day-69 TX Corpus Christi, day-71 IA Cedar Rapids); skipped under the same-name dedupe rule and noted here.
- Advantage Home Cleaning Services ((573) 828-1413) — only a single listing with no own materials confirming at-home house cleaning; insufficient verification, excluded.
- Reigns Cleaning and Organizing ((573) 619-0401) — only a single listing, no own website or materials confirming house cleaning; insufficient verification, excluded.
- Home Sweet Home Cleaning Services ((573) 353-9167, Yelp, Jefferson City 65109) — Yelp listing only, no verifiable own website or corroborating source found; insufficient verification, excluded.
- Wash Authority, Pyramid Power Washing, Capital City Cleaners, Dix Road Cleaners, Dat Spark — exterior washing, dry cleaning/laundry, or possibly closed; not house cleaning, excluded.

## Dedupe method

Every candidate name and phone was checked against day72-dump-opening.json (5,985 live rows) and grep-searched across all files in ~/workspace/van-squad/prospecting/ (names and phone fragments). No included business matched on name or phone. Two candidates were skipped on name collisions with other states' cells (see Exclusions).
