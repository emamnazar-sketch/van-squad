# Day 70 — Minnesota | St. Cloud | ZIP 56301 | House cleaning

Rotation 2. Target cell: St. Cloud, MN 56301, category "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js). Method: public information only — business's own website first, then public listings (Google Business, Minnesota Aging & Disability Resources / mn.gov, parent-company LinkedIn). No insertion performed by this worker.

## ZIP / expansion note

Only one included business is addressed in 56301 itself. Per the brief, the cell expanded to adjacent St. Cloud ZIPs in the same city/metro, noted per business below:
- St. Cloud Cleaning Service, LLC — PO Box 372, St. Cloud, MN 56302 (adjacent ZIP); its published service area is St. Cloud plus Foley, Waite Park, Sartell, Sauk Rapids, St. Joseph and surrounding areas, which includes 56301.
- HouseWorks — 250 Sundial Dr, Waite Park, MN 56387 (adjacent St. Cloud-metro ZIP); its Google listing describes it as providing "the St. Cloud & surrounding areas with professional residential cleaning service," which includes 56301.
No business publishes its own ZIP list, so service_zips is ["56301"] (target ZIP only) for all three — no ZIPs were invented from city names.

## Included businesses (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Kend Luxurious Cleaning LLC | (612) 562-4405 | House cleaning | St. Cloud | https://kendluxuriouscleaning.com/ | Tetadiabe5@gmail.com — https://kendluxuriouscleaning.com/ | High — Own site says "Trusted, detail-driven cleaning for homes and workspaces" by a "small, family-owned team," publishes phone 612-562-4405, the email, and "St. Cloud, MN," with testimonials for home and move-out cleans at customers' homes | Own website (homepage / Get In Touch section, fetched 2026-12-21); Google listing (20 15th Ave S #1008, St. Cloud; same phone and website) |
| St. Cloud Cleaning Service, LLC | (320) 259-0065 | House cleaning | St. Cloud | https://www.stcloudcleaningservicellc.com/home-cleaning | None found | Medium — mn.gov state resource listing lists it under "House Cleaning," gives phone (320) 259-0065, its own home-cleaning website, and a St. Cloud service area; a trade summary of its own site confirms home cleaning (dusting, kitchen, bathroom, vacuuming) in the greater St. Cloud area — but its own site returned no extractable text on fetch, hence Medium | mn.gov Aging & Disability Resources listing https://mn.gov/adresources/search/771b4651-638d-5db0-8901-2a38e7398f8f ; LinkedIn company page (HQ Saint Cloud, website stcloudcleaningservicellc.com) |
| HouseWorks | (320) 251-5229 | House cleaning | St. Cloud | https://www.buttweiler-environmental.com | None found | Medium — Google listing describes HouseWorks as professional residential cleaning for St. Cloud & surrounding areas with local phone (320) 251-5229, and its parent Buttweiler Environmental's own LinkedIn confirms HouseWorks is its home-cleaning division in Waite Park / Central Minnesota; no standalone HouseWorks website found, hence Medium | Google Business listing (250 Sundial Dr, Waite Park, MN 56387; same phone); Buttweiler Environmental LinkedIn (website https://www.buttweiler-environmental.com, HQ Waite Park, "HouseWorks provide … home cleaning services") |

## Email leads

1 lead collected: Kend Luxurious Cleaning LLC — Tetadiabe5@gmail.com, published on its own website https://kendluxuriouscleaning.com/ . See the matching -leads.json. No email was published by the other two on any source checked.

## Dedupe

- Grepped every candidate name AND phone against ALL files in ~/workspace/van-squad/prospecting/ (Day 16 Minnesota cells and tonight's Day-70 files included).
- Kend Luxurious Cleaning LLC / (612) 562-4405, St. Cloud Cleaning Service, LLC / (320) 259-0065, and HouseWorks / (320) 251-5229: no match by name or phone in any prior file.
- No duplicates were found to skip in this cell (the only "Merry Maids" hits in prior files were other states' dedupe baselines with different phones, and that business is excluded below on franchise grounds anyway).

## Excluded

- **Merry Maids of St. Cloud** ((320) 468-8325, 3900 Roosevelt Rd Ste 112, St. Cloud, MN 56301 — in the target ZIP, and its own location page confirms house cleaning) — national franchise; Day 16 / Day 70 Minnesota cells excluded national cleaning franchises (MaidPro, The Cleaning Authority) for consistency, so it is excluded here on the same precedent.
- **Apex Cleaning Services** ((320) 281-5166, St. Cloud) — own site is carpet / upholstery / tile & grout / mattress cleaning only, with no general house cleaning service; not this category.
- **River City Cleaning** ((320) 251-3249) — own site describes a commercial cleaning / janitorial company based in the Brainerd–Baxter area ("commercial cleaning services in Baxter Minnesota"); no residential house cleaning in St. Cloud confirmed from its own materials.
- **Smart Organizing Solutions (SOS)** ((320) 248-6694, St. Cloud; sosmn.net) — mn.gov lists it under House Cleaning, but its own site is estate liquidation / home organizing / thrift store with no house-cleaning service confirmed from its own materials; excluded under the own-materials gate.
- **Lovely Lotus Cleaning Services** ((320) 428-8753) — only evidence is an old (c. 2022) Wix flyer PDF stating St. Cloud service up to 30 miles; its published website lovelotusclean.com did not resolve on check, so no current verifiable own materials / website.
- **Queen B's Cleaning** ((320) 437-7525), **Sunrise Cleaning LLC** ((320) 292-8364), **Shiny Reflection Cleaning Services** ((651) 494-2368), **Humblee Cleaning and Restoration** ((320) 247-9291), **Revive & Restore Cleaning Services** ((320) 293-1315), **Jessica's Cleaning** ((231) 268-8077 — non-Minnesota area code) — Google/meta.ai listing entries only, with no website or own materials confirming residential house cleaning in customers' homes; excluded under the own-materials gate.
- **Stanley Steemer St. Cloud, SERVPRO, ServiceMaster Clean, Cintas** — national franchises / commercial-restoration or facility services, not independent house cleaning.
- **North Star Exterior Services, Vanguard Exterior Solutions, Edge Services, North Central Outdoor Services** — exterior / window / pressure-washing services, not house cleaning.
- **Homeaglow, Care.com** — national lead-gen / marketplace platforms with no local operator business to list.

## Count

**3 qualifying businesses** — 1 High, 2 Medium. St. Cloud's house-cleaning market is thin for independents with verifiable own materials: the in-ZIP operator is a national franchise (excluded on Minnesota precedent), and several listing-only cleaners could not confirm residential service from their own materials.

## Files

- Batch table: this file
- Inserts: day-70-mn-st-cloud-zip56301-house-cleaning-inserts.json (3 businesses, 3 listings — prepared, NOT inserted)
- Leads: day-70-mn-st-cloud-zip56301-house-cleaning-leads.json (1 published email)
