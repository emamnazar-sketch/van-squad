# Day 66 — Nebraska, Omaha, ZIP 68122 — House cleaning

Cell: NE | Omaha | 68122 | House cleaning (exact label)
Date: 2026-12-17
Count: 4 businesses

Note on ZIP coverage: No included business publishes a ZIP-code service list; all publish Omaha (city-level) service on their own sites, so service_zips = ["68122"] only for each — no service-area ZIPs were invented. Radiant Cleaning's own site gives its address as 5518 N 103rd St, Omaha, NE 68134 and says it serves homeowners throughout the Omaha area; it is included under the target ZIP on that citywide-service basis. No expansion to an adjacent ZIP was needed to reach 3+ (4 found serving Omaha incl. 68122).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Clear Cleaning | (402) 431-2137 | House cleaning | Omaha | http://clearcleaning.org/ | support@clearcleaning.org — http://clearcleaning.org/ (own homepage: "You may call us at (402)431-2137. Or you may email us at support@clearcleaning.org") | High — own site read directly this run: "PREMIER ECO-FRIENDLY RESIDENTIAL AND COMMERCIAL CLEANING", "Clear Cleaning provides general house cleaning, deep cleaning, move-in/outs", cleaners come to the home with their own supplies; phone + email on own site | Business's own website http://clearcleaning.org/ | No match in /tmp/vs_dump_open.json (5,571 rows) by name or phone, and never inserted. NOTE for coordinator: this business was EXCLUDED in the Day 9 (68114) and Day 10 (68134) Omaha cells because its own site could not be fetched then and Google categories read Home Improvement / Carpet Cleaner. This run its own site WAS fetched and directly confirms residential house cleaning, phone and email — the prior exclusion reason no longer holds, so it is included here; drop it if the coordinator prefers to honor the earlier exclusion. |
| Radiant Cleaning And More | (402) 401-9764 | House cleaning | Omaha | http://www.radiantcleaningomaha.com/ | none — no email published on its site | High — own site read directly: "HOME AND OFFICE CLEANING", "Customer-First Office & Residential Cleaning… serve even more homeowners… throughout the Omaha area", footer "5518 N 103rd St. Omaha, NE 68134, Phone: 402-401-9764"; on-site home cleaning confirmed | Business's own website http://www.radiantcleaningomaha.com/ + Google listing (name "Radiant Cleaning And More", same phone/address) | No DB or prospecting name/phone match |
| Violett Cleaning Services LLC | (402) 218-8051 | House cleaning | Omaha | https://violettcleaningservicellc.com/ | violettcleaningservicellc@gmail.com — https://violettcleaningservicellc.com/ (site header) | Medium — own site read directly: "reliable, professional, and detailed cleaning services for homes and businesses. From routine cleanings to deep and move-in/move-out cleanings", service areas list Omaha, NE; header phone 402-218-8051 matches its Google listing. Marked Medium because the site also prints two other numbers (531-262-1393 in the header, (531) 800-7095 in the contact block) — the header/Google-matching number is used | Business's own website https://violettcleaningservicellc.com/ | No DB or prospecting name/phone match |
| Nicely Clean | (402) 301-9168 | House cleaning | Omaha | https://alwaysnicelyclean.com/pricing | nicelycleanomaha@gmail.com — https://alwaysnicelyclean.com/community ("Say hello (402) 301-9168 nicelycleanomaha@gmail.com") | High — own site read directly: detailed residential Standard/Deep/Move-In-Out cleaning in customers' homes, travel zone "Standard: Omaha, Ralston, Bellevue, Papillion, La Vista, Council Bluffs"; phone + email published on its own community page | Business's own website https://alwaysnicelyclean.com/pricing and https://alwaysnicelyclean.com/community | No DB or prospecting name/phone match |

## Exclusions

- **Daisy Fresh / Daisy Fresh Cleaning** (402) 733-5570 — already in the live DB (service_zips 68114). Duplicate, skipped.
- **Gopo Shine Cleaning Services** (402) 813-0532 — already in the live DB (68114). Duplicate, skipped.
- **Bright Delight Housekeeping** (531) 541-5635 — already in the live DB (68114). Duplicate, skipped.
- **Grace Home Cleaning** (402) 769-0774 — already in the live DB (68134). Duplicate, skipped.
- **Adalyn's Cleaning** (402) 885-4266 — already in the live DB (68116). Duplicate, skipped.
- **The Maids in Omaha** (402) 558-8600 — national franchise chain (maids.com location page); excluded as a national brand/franchise listing, not a local independent operator for this cell.
- **The Cleaning Authority – East Omaha** (402) 281-1390 — national franchise ("over 225 locations", franchising entity on its own site). Excluded.
- **Home Cleaning Centers Of America** (402) 933-4959, 5514 N 103rd St — national franchise brand. Excluded.
- **Sanigreen** (531) 772-4561, 5425 N 103rd St — own website sani.green was fetched this run and returns a Hostinger "Your domain is expired" page; no working own materials to confirm on-site house cleaning. Excluded.
- **All Clean LLC** (402) 208-3138 — listed website allcleanomaha.com returned HTTP 404 on fetch; house cleaning could not be confirmed from its own materials. Excluded.
- **ShowTime** (402) 445-2488 — listed website showtimeclean.net/contact-us returned HTTP 403 on fetch; could not verify house cleaning from its own materials (BBB names a similar "Showtime Window Cleaning" elsewhere). Excluded.
- **Linden Cleaning Service** (402) 393-0723 — its own description is window and gutter cleaning for homes/offices, not general house cleaning. Excluded, wrong service.
- **Aim For Clean** (210) 378-1282, **Desired Cleaning Specialists** (402) 561-7716, **Shipshape** (402) 660-1782 — Google/Meta listing entries only, no verifiable own website found to confirm on-site house cleaning from the business's own materials. Excluded.
- **Delmich Office Cleaning** (402) 934-9770 — office/janitorial cleaning only per its name and listing. Excluded, not house cleaning.

## Leads

3 published emails collected (see -leads.json): Clear Cleaning, Violett Cleaning Services LLC, Nicely Clean — each published on the business's own website. Radiant Cleaning And More publishes no email on its site.
