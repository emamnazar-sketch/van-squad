# Day 74 — Louisiana | Kenner | ZIP 70065 | House cleaning

Date: 2026-12-25. Cell target ZIP 70065, category exactly "House cleaning" (label verified in ~/workspace/van-squad/js/data.js). Businesses verified from their own websites first, then public listings; cleaning in customers' homes confirmed from the business's own materials.

Expansion note: ZIP 70065 itself yielded 1 business based inside it (NolaMaid Services LLC, 27 Forstall Ave, Kenner, LA 70065). To reach 3+ qualifying businesses the cell expanded to the adjacent Kenner ZIP 70062 in the same city (Affordable House Cleaning, 601 Veterans Blvd, Kenner, LA 70062; All American Cleaning Service, 2323 Helena St, Kenner, LA 70062), as permitted by the cell rule. All American's own site also explicitly lists Kenner 70065 in its service-area ZIPs.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| NolaMaid Services LLC | (504) 517-0333 | House cleaning | Kenner | https://www.nolamaid.com/faqs/ | mail@nolamaid.com — https://www.nolamaid.com/faqs/ | High — own site gives its address as 27 Forstall Ave, Kenner, LA 70065 (inside target ZIP), offers Maintenance/Initial/Deep cleaning of homes, and publishes phone 504-517-0333 and email mail@nolamaid.com on its own FAQ page | Own website https://www.nolamaid.com/faqs/ |
| Affordable House Cleaning | (504) 201-7628 | House cleaning | Kenner | https://ahousecleaning.com/ | None published | Medium — Google listing gives its address as 601 Veterans Blvd, Kenner, LA (70062, adjacent ZIP) with phone (504) 201-7628 and website ahousecleaning.com; Expertise describes it as providing professional cleaning services for homes, apartments and offices plus move-in/move-out cleaning; Medium because its own site returned no extractable text in this run, so home-cleaning confirmation rests on its listing + Expertise description | Google listing + https://www.expertise.com/business/office-cleaning/louisiana/metairie |
| All American Cleaning Service | (504) 305-2641 | House cleaning | Kenner | http://allamericancleaningservice.webstarts.com/ | allamericancleaningservice45@yahoo.com — https://www.instagram.com/explore/locations/294477940584230 | High — own website lists "House Cleaning" and "Residential Cleaning" among its services, lists Kenner LA 70062, 70063, 70064, 70065, 70097 in its service areas, and prints "CALL US FOR APPOINTMENTS 504-305-2641"; Kenner address 2323 Helena St, Kenner, LA 70062 and email published in its business listing description | Own website http://allamericancleaningservice.webstarts.com/ |
| Fresh Start Cleaning Services | (504) 229-2792 | House cleaning | Kenner | https://sites.google.com/view/freshstartcleaningla/home | freshstartcleaningla@gmail.com — https://sites.google.com/view/freshstartcleaningla/home | Medium — own site (Google Sites) says "professional cleaning services in Metairie, Kenner, West Bank, and East Bank areas," family-run, and publishes phone (504) 229-2792 and email on the page; its in-home work in Kenner is cleaning of homes/rentals (Airbnb cleaning: changing linens, cleaning and sanitizing all rooms, vacuuming/mopping floors); Medium because its own page lists office/Airbnb/event cleaning rather than a named standard recurring house-cleaning package, and states no street address or ZIP list, so service_zips is ["70065"] only | Own website https://sites.google.com/view/freshstartcleaningla/home |

## Dedupe / exclusion notes

- Deduped by grep of ~/workspace/van-squad/prospecting/ (all .md, -inserts.json and -leads.json files, dump files excluded) for every included name and phone — no matches for any included business; no duplicates skipped among the included set.
- NolaMaid note: NolaMaid Services LLC / Nola Maid Cleaning LLC, (504) 517-0333, appeared in Day-20 files only as an EXCLUSION from two Metairie cells (its own address is Kenner 70065, not Metairie) — it was never inserted in any prior cell, so it is correctly taken here in its home Kenner cell.
- Duplicate — The Ready Maids, (504) 421-0504: already in Day-20 Metairie ZIP 70002 deep-cleaning inserts (2955 Ridgelake Dr, Metairie) — same name + phone, skipped.
- Duplicate — Elite Touch Cleaners, (504) 249-8571, book@elitetouch-cleaners.com: already in Day-20 Metairie ZIP 70002 deep-cleaning inserts — same name + phone, skipped, even though its own Kenner page lists ZIPs 70062/70065.
- Excluded — Five stars house cleaning, (504) 435-0198, 3001 Emory St, Kenner: its listed website fivestarscleaning.net now serves an unrelated cleaning business in Ankara, Türkiye — no verifiable own materials for the Kenner operator.
- Excluded — Stanley Steemer, (504) 468-8290, 2612 Lexington Ave, Kenner: national chain, carpet/upholstery cleaning specialist, not house cleaning; no distinct local house-cleaning operator.
- Excluded — CG Maintenance LLC, (504) 237-7660, Kenner, and Clean Pro Restoration, (504) 443-0009, Kenner: commercial janitorial / carpet & restoration specialists on their own materials, not house cleaning.
- Excluded — The Ready Maids' and Geaux Maids' Kenner service pages notwithstanding, Geaux Maids, (504) 475-4823: based in New Orleans (1116 Felicity St) on its own site and already covered in a prior New Orleans cell.
- Excluded — 504 Maid, (855) 504-6243: only phone is toll-free 855 — toll-free-only excluded by rule; also Metairie-based.
- Excluded — Elite Maid Services, (504) 858-2270, 2327 Veterans Memorial Blvd Ste E, Kenner; Sanchez housecleaning, (504) 462-6065, Kenner; NextGen Cleaning, (504) 252-7519, Kenner; Maid In Your City, (504) 221-8859, Kenner; EJ Flawless Cleaning Services LLC, (504) 655-5978, Kenner: listing/social-only records with no verifiable own website confirming house cleaning in customers' homes from the business's own materials.
- Excluded — TotalCare Cleaning / Homesheen Kenner pages: toll-free-only phones ((888) 378-7451 / (877) 549-4411) and templated multi-city lead-gen style pages — excluded by rule.
- No toll-free-only phones were included; all included phones are local (504) numbers.

## Count

- Qualifying businesses prepared: 4 (2 High, 2 Medium)
- Email leads: 3 (see -leads.json)
- Files: day-74-la-kenner-zip70065-house-cleaning.md, -inserts.json (4 businesses + 4 listings), -leads.json (3 entries)
- Status: PREPARED, NOT INSERTED (coordinator inserts centrally)
