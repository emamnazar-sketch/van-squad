# Day 61 — Wyoming, Jackson, ZIP 83001 — House cleaning

Cell: WY | Jackson | 83001 | House cleaning
Date researched: 2026-12-12
Expansion note: Not needed — 5 qualifying businesses were verified in 83001 on their own websites, so the cell was not expanded to adjacent ZIP 83002.
Thin note: Jackson is a small, high-end resort market; the qualifying pool is local independents offering residential / vacation-home cleaning alongside commercial work. Five solid local operators were verified — a good yield for this ZIP.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Premier Green Cleaning Services | (307) 690-3605 | House cleaning | Jackson | https://premiergreencleaningservices.com/ | info@premiergreencleaning.com — https://premiergreencleaningservices.com/ | High — Own site offers home cleaning in Jackson Hole ("Schedule your home, office, carpet or window cleaning"), with phone, email, and 565 N. Cache Street #4, Jackson, WY 83001 address on the site | https://premiergreencleaningservices.com/ | No exact name or phone match in prospecting files or live DB (other "Premier" DB rows are unrelated businesses in other states) |
| Crystal Cleaning | (307) 690-7315 | House cleaning | Jackson | https://crystalcleaningjh.com/ | info@crystalcleaningjh.com — https://crystalcleaningjh.com/ | High — Own site is home-focused ("We Love Our Clients And Their Homes", routine/deep/move cleaning), with phone, email, and 180 S Cache Street, Jackson, WY 83001 office on the site | https://crystalcleaningjh.com/ | No exact match in prospecting files or live DB; "Crystal Cleaning Services" in Boston, MA ((857) 294-8580) is a distinct business with a different name and phone |
| Sondra's Super Cleaning & Property Services | (307) 413-4745 | House cleaning | Jackson | http://sondrasupercleaning.com/ | None published found | High — Own site states it has provided commercial and residential cleaning in the Jackson area for many years, with client testimonials about home cleaning and phone 307-413-4745 on the site | http://sondrasupercleaning.com/ | No match by name or phone in prospecting files or live DB |
| ABF Professional Cleaning, Inc | (307) 734-9414 | House cleaning | Jackson | http://www.abfprofessionalcleaning.com/ | info@abfprofessionalcleaning.com — http://www.abfprofessionalcleaning.com/ | High — Own site states it provides residential, home and office cleaning in Jackson, WY since 2000, locally owned, with phone, email, and 1410 Gregory Ln Unit D, Jackson, WY 83001 address on the site | http://www.abfprofessionalcleaning.com/ | No exact match in prospecting files or live DB; "ABF Cleaning Services" in the DB ((617) 459-7015) is a distinct business |
| O2 Cleaning | (307) 227-3480 | House cleaning | Jackson | https://o2cleaningjh.com/ | info@o2cleaningjh.com — https://o2cleaningjh.com/our-services/ | High — Own site offers residential Standard, Deep, and Move-Out cleans for homes in Jackson Hole, with phone, email, and 160 E Broadway Ave Suite C, Jackson, WY 83001 address on the site | https://o2cleaningjh.com/our-services/ | No match by name or phone in prospecting files or live DB |

## Dedupe-skipped

- None. Grepped ~/workspace/van-squad/prospecting/ (day-*.md and day-*-inserts.json) for all five names and all five phones — no matches. Checked the live DB via vs_rest.py for each name (Premier, Crystal, Sondra, ABF, O2 Cleaning) and for phone fragments — no exact name or phone match. Similar names found (Crystal Cleaning Services, Boston MA; ABF Cleaning Services, (617) 459-7015) are distinct businesses and were not skipped.

## Excluded

- White Glove Professional Cleaning, Jackson — (307) 733-3189, http://whiteglovepro.com/ — Excluded: its own website returned HTTP 404 during research, so residential house cleaning could not be confirmed from the business's own materials (public listings describe home/office cleaning, but the own-site gate was not met).
- Mastercare Cleaning LLC, Jackson — (307) 733-4417, http://www.mastercarejh.com/ — Excluded: own site is carpet & upholstery cleaning, water damage, and tile/stone specialty only, not general house cleaning.
- All American Window Cleaning Company, Jackson — (307) 690-4717 — Excluded: window cleaning specialty only, not house cleaning.
- Construction Clean Partners, Jackson — (407) 734-5751 — Excluded: commercial post-construction cleanup network, not residential house cleaning.
- JH22 Cleaning Services, Jackson — (307) 413-2815 — Excluded: no verifiable own website found (Instagram only); residential cleaning could not be confirmed from the business's own published materials.
- CleanSnap, Jackson listing — (310) 504-3764 — Excluded: out-of-area phone and platform-style listing, no distinct local Jackson operator verified from own materials.
