# Day 68 — Jenks, OK · ZIP 74037 · Pressure washing

Cell: Oklahoma × Jenks × ZIP 74037 × "Pressure washing" (exact label verified in ~/workspace/van-squad/js/data.js — `{ name: 'Pressure washing', icon: 'sparkle', blurb: 'Driveways, siding and decks.' }`). Public information only; each business's own website first, then public listings (Google Business, LinkedIn, HomeAdvisor).

- Researched: 2026-12-19 (nightly rotation, Day 68, rotation 2)
- Cell note: ZIP 74037 is Jenks. Pressure washing is inherently on-site at the customer's home/business. No expansion to an adjacent ZIP was needed — 5 qualifying businesses were found: 3 headquartered in Jenks itself (Absolute, Hurricane, All-Home) and 2 Tulsa-metro operators whose own sites explicitly list Jenks in their service area with a dedicated Jenks listing/page (A Perfect Clean, Oklahoma ProWash).
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.

Insert-ready: 5 · Leads: 2

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Absolute Power Washing | (918) 810-6767 | Pressure washing | Jenks | http://www.absolutepowerwashing.com/ | — none published on its own website | High — own site gives its address as "107 North 6th Street, Jenks, Oklahoma 74037" and phone +1-918-810-6767 on the same page; site describes pressure washing all surfaces for private homeowners, churches, schools, retail and other customers at their properties, fully insured | Business's own website |
| Hurricane Power Washing | (918) 925-2750 | Pressure washing | Jenks | https://www.hpwtulsa.com/ | — none published on its own website | High — own site gives "11909 S Redbud St, Jenks, Oklahoma 74037" and (918) 925-2750, and describes itself as a residential & commercial power/pressure washing service for homes and offices; HomeAdvisor Jenks profile confirms locally owned | Business's own website |
| All-Home Exteriors | (918) 521-0439 | Pressure washing | Jenks | — none verifiable (LinkedIn company page only) | Allhomeharrison@gmail.com — published on its own LinkedIn company page launch post (2024-08-26), https://www.linkedin.com/company/all-home-exteriors | Medium — its own LinkedIn company page: headquarters Jenks, OK 74037 (primary location), specialties window cleaning / gutter cleaning / pressure washing, "Power Washing: High-pressure cleaning for driveways, sidewalks, building exteriors and more," phone 918-521-0439 and email published in its own post; Medium because no standalone own website was verifiable | Business's own LinkedIn company page |
| A Perfect Clean | (918) 872-0783 | Pressure washing | Jenks | https://aperfectclean.net/ | — none published on its own website (an apc.clean@gmail.com address appears only on a third-party ThreeBestRated listing, not on its own site/Google listing, so it was NOT recorded as a lead) | Medium — family-owned exterior cleaning based in Broken Arrow; its own service-area page explicitly serves Jenks (dedicated Jenks row/page) and lists "Pressure washing: house washing, driveways, sidewalks, patios, and other concrete surfaces" in every city it serves, phone (918) 872-0783 on its own site; Medium because base is Broken Arrow, not Jenks, and pressure washing is one of several exterior services | Business's own website (service-area page) |
| Oklahoma ProWash Window Cleaning and Pressure Washing | (918) 994-2004 | Pressure washing | Jenks | https://okprowash.com/ | service@okprowash.com — published on its own website (homepage / FAQ) | High — own site lists Jenks, OK in its service areas ("We serve Broken Arrow, Tulsa, Bixby, Jenks, Owasso…"), offers pressure washing for house washing, driveway washing and patio cleaning at the customer's home, and publishes phone (918) 994-2004 and email service@okprowash.com on the site itself; based in the Broken Arrow/Tulsa metro it serves | Business's own website |

## Dedupe
- Checked against day68-dump-opening.json (5,681 opening businesses), day68-dedupe-names.txt / day68-dedupe-phones.txt, every prior file under ~/workspace/van-squad/prospecting/, AND tonight's day-68-*-inserts.json — no name or phone match for any of the five included businesses.
- The Day-12 Tulsa ZIP 74105 pressure-washing cell already seeded AR Surface Solutions, 918 Pressure Pros LLC, H2O Tulsa, Oklahoma Pressure Washing, TNK Pressure Washing, and NEO Softwash — all six serve Jenks on their own sites but were excluded here as duplicates (see below).
- No name or phone is repeated within this batch. The coordinator still dedupes against the live database at insert time.

## Excluded (checked, did not pass the gates)
- AR Surface Solutions ((918) 289-4059), 918 Pressure Pros LLC ((918) 600-9391), H2O Tulsa ((918) 513-1085), Oklahoma Pressure Washing ((918) 268-9266), TNK Pressure Washing ((918) 229-3998), NEO Softwash ((918) 984-3577) — DUPLICATES: all already in the directory from the Day-12 Tulsa ZIP 74105 pressure-washing cell (same names, same phones), even though each serves Jenks.
- First In Response Exteriors ((918) 922-9366, firstinresponseexteriors.com) — NOT included, held as a backup: firefighter-owned Tulsa operator whose own site explicitly lists Jenks in its service area and offers soft/pressure washing of siding and concrete; clean dedupe, but the cell already had 5 qualifying businesses and this one is Tulsa-based with no Jenks address.
- Praise & Wash Powerwashing ((918) 233-8372, Tulsa address 5662 S Peoria Ave) — EXCLUDED: no verifiable own website found, Tulsa-based, could not be confirmed from the business's own materials.
- Preferred Pressure Washing Services ((918) 281-9325, Tulsa) — EXCLUDED: Tulsa-based fleet-washing focus, no Jenks service confirmation on its own materials.
- Pristine Power Washing Pros ((918) 200-9477) — EXCLUDED for this cell: its own site describes mobile commercial fleet washing across the Tulsa metro including Jenks — fleet/commercial-only focus, held out in favour of the residential/commercial operators above.
- Crystal Pressure Washing Services / Smooth Pressure Washers and similar netlify.app "Jenks" pages (all showing (206) 875-0451, a Seattle-area number) — EXCLUDED: templated lead-gen pages, not a local operator with a verifiable local phone.
- Elevated Lawn & Exterior (Yardbook, based in 74037) — EXCLUDED: lawn care is the primary business; pressure washing is a secondary add-on listing, and no public phone was verifiable on its own page.

## ZIP note
- Service ZIPs in inserts: ["74037"] for all five. None of the five publishes a ZIP-by-ZIP service list (they publish city/area service lists naming Jenks, or a Jenks 74037 address), so no ZIPs were invented and no adjacent-ZIP expansion was needed.

## Cell result summary
- Found: 5 qualifying Jenks pressure-washing businesses
- Insert-ready: 5 businesses + 5 listings
- Confidence: 3 High (Absolute Power Washing, Hurricane Power Washing, Oklahoma ProWash), 2 Medium (All-Home Exteriors, A Perfect Clean)
- Leads: 2 published emails — Allhomeharrison@gmail.com (All-Home Exteriors, its own LinkedIn company page) and service@okprowash.com (Oklahoma ProWash, own site); the other three publish no email on their own sites.
- Files: day-68-oklahoma-jenks-zip74037-pressure-washing.md / -inserts.json / -leads.json
