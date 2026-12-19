# Day 68 — Oklahoma, Oklahoma City · ZIP 73108 · House cleaning

Cell researched 2026-12-19 (Day 68 run, rotation 2). Insert-ready: **4 businesses**, **1 lead**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js (categories list: `{ name: 'House cleaning', ... }`).
No ZIP expansion needed — 4 qualifying NEW Oklahoma City operators serve 73108. The Cleaning Authority lists 73108 explicitly in its own ZIP service list; Merry Maids of Oklahoma City is addressed inside 73108 itself; the other two state Oklahoma City service by city name on their own sites, so service_zips = ["73108"] for them — no ZIPs were invented.
Dedupe: checked against day68-dump-opening.json (live DB dump), day68-dedupe-names.txt and day68-dedupe-phones.txt (exact name / phone match), and prior files under ~/workspace/van-squad/prospecting/. None of the four inserts has an exact name or phone collision.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Merry Maids of Oklahoma City | (405) 993-3378 | House cleaning | Oklahoma City | https://merrymaids.com/home-cleaners-oklahoma-city-ok | none found on pages checked | High — own location page: "locally owned and operated", home cleaning in Oklahoma City, and footer "Merry Maids of Oklahoma City, 4403 SW 3RD ST, Ste A, Oklahoma City, OK 73108. 4059933378" — address inside target ZIP and phone on its own site (note: its Google listing shows a different number, (405) 817-1226; the own-site number is used per prefer-own-site rule) | Business's own website |
| The Cleaning Authority - Oklahoma City | (405) 622-8303 | House cleaning | Oklahoma City | https://www.thecleaningauthority.com/oklahomacity | none found on pages checked | High — own Oklahoma City page: "Oklahoma City Home Cleaning Professionals", phone (405) 622-8303 on its own site, and its own service-area ZIP list explicitly includes 73108 (full stated list used for service_zips) | Business's own website |
| Reflections Cleaning and Maintenance LLC | (918) 330-8132 | House cleaning | Oklahoma City | https://reflectionscleaningok.com/ | email shown on own site but obfuscated as "[email protected]" in fetched text — not verifiable, so NOT recorded as a lead | Medium — own site: "delivers dependable residential, commercial, and Airbnb turnover cleaning… Proudly serving the Oklahoma City metro, including Oklahoma City", Residential Cleaning service for homes/apartments, phone (918) 330-8132 printed on its own site; marked Medium because the phone is a 918 (Tulsa) area code and no ZIP list is published | Business's own website |
| Hive Helper | (405) 586-4483 | House cleaning | Oklahoma City | https://www.yourhivehelper.com/ | hello@yourhivehelper.com — https://www.yourhivehelper.com/contact (business's own website, contact page) | Medium — own site homepage lists a Cleaning service and its contact page lists HQ 5112 N Military Ave, Oklahoma City, phone (405) 586-4483 and email; marked Medium because cleaning is one of several home services (cleaning / organization / garden) and no ZIP list is published | Business's own website + contact page |

## Leads (1)

- Hive Helper — hello@yourhivehelper.com — https://www.yourhivehelper.com/contact

## Dedupe / exclusion notes

- **DUPLICATE — excluded:** King's Green Cleaning — name is an exact match in day68-dedupe-names.txt / live dump (already in directory as Deep cleaning, (405) 451-1219, ZIP 73118). The (405) 549-6862 number in current search listings for the same name does not override the name dedupe — same name = skip.
- **Already in directory (Day-12 Oklahoma City / Edmond / Norman cells), not repeated:** Thunder Cleaning Services OKC (405) 972-8473, Sweeping Beauty LLC (405) 916-5198, Home Maid Better (405) 754-5100, Beyond Cleaning (405) 653-9378, Clutter Free LLC (405) 779-0469, Pristine Cleaning Professionals (405) 373-6811, Maid OK (405) 447-4964, Blank Space Cleaning LLC (405) 418-6606, Picadilly Maids, Inc. (405) 341-3551, OKC Uptown Cleaning Services, LLC (405) 882-2863, 2 Green Chicks (405) 928-8535, and others in the dedupe files.
- **Get It Done Cleaning Service LLC** — (405) 431-6402, https://getitdonecleaningservices.com/ — EXCLUDED on category fit: its own site is "Commercial Cleaning • Oklahoma City, OK" and "specialize in reliable, professional commercial cleaning" for offices/facilities, with no residential house-cleaning offer. Its published email feliciahankins@getdonecleaningservice.com was therefore NOT recorded as a lead.
- **MaidPro** — no Oklahoma City location with a local verifiable phone was found this run (only the national 877 number / other cities' locations). Excluded — no local operator confirmed.
- **CarbonX Clean (405) 363-5000, Swift Services (405) 887-9438, Ore Clean Living (833) 545-8282, 360 Direct (888) 501-9477, Sapphire Window Cleaning (888) 881-8087** — commercial / pest / steam / window or toll-free-only on their own materials; no general residential house-cleaning offer verified. Excluded on category fit / toll-free rule.
- **K's Kreations (405) 503-6326, Nothings Too Dirty Cleaning Service's LLC (405) 921-7711, Pixie Dust Cleaners (405) 826-0989, Dusty Clean Service (405) 589-3672** — public listings with phones but no business-owned website/materials found to confirm residential house cleaning in 73108 from their own materials. Excluded (unverified own-materials confirmation).

## Cell-result summary

OK × Oklahoma City × 73108 × House cleaning: **4 insert-ready NEW businesses (2 High, 2 Medium), 1 email lead.** No ZIP expansion used.
