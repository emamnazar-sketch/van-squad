# Day 68 — Oklahoma City, OK · ZIP 73142 · Pressure washing

Cell: Oklahoma × Oklahoma City × ZIP 73142 × "Pressure washing" (exact label verified in ~/workspace/van-squad/js/data.js — `{ name: 'Pressure washing', icon: 'sparkle', blurb: 'Driveways, siding and decks.' }`). Public information only; each business's own website first, then public listings (Google Business, BBB, LinkedIn).

- Researched: 2026-12-19 (nightly rotation, Day 68, rotation 2)
- Cell note: ZIP 73142 is northwest Oklahoma City. Pressure washing is inherently on-site at the customer's home/business. No expansion to an adjacent ZIP was needed — 3 qualifying Oklahoma City businesses were found.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.

Insert-ready: 3 · Leads: 2

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Matt's Pressure Washing Service LLC | (405) 570-2158 | Pressure washing | Oklahoma City | https://mattspressurewashing.com/ | mattspws@gmail.com — published on its own website (homepage and location pages) | High — own site: "Professional Pressure Washing Services for Oklahoma City Area Homes & Businesses… pressure washing Oklahoma City property owners rely on," local, fully insured, soft-wash house washing, driveway/sidewalk/patio cleaning at the customer's property; phone (405) 570-2158 and email mattspws@gmail.com both printed on its own site; service area stated in words (OKC metro, Guthrie to Norman), no ZIP-by-ZIP list published | Business's own website |
| KJ Power Washing | (405) 760-5834 | Pressure washing | Oklahoma City | https://kjpowerwashing.com/ | info@kjpowerwashing.com — published on its own website | High — own site ("Pressure Washing Services in OKC | KJ Power Washing OKC"): house washing, roof washing, and residential cleaning of driveways, siding, windows and patios at the customer's home, plus commercial cleaning; its own site footer gives its address as 6101 S Eastern Ave Ste #3, Oklahoma City, OK 73149, phone 405-760-5834, and email info@kjpowerwashing.com — all on the site itself | Business's own website |
| Squeegee Squad of Oklahoma City & Edmond | (405) 456-9298 | Pressure washing | Oklahoma City | https://squeegeesquad.com/oklahoma-city-edmond/residential/pressure-soft-washing/ | — none published on its location page (quote form only) | Medium — its own Oklahoma City & Edmond location page: pressure washing / power washing / soft washing of siding, patios, driveways and decks at the customer's property, "Call us today at 405-456-9298," location address 200 N Walker Ave, Oklahoma City, OK 73102 printed on the page; Medium because it is a locally operated franchise location page (same treatment as Squeegee Squad of Wichita and Pink's Windows Wichita in prior cells) | Business's own location page |

## Dedupe
- Checked against day68-dump-opening.json (5,681 opening businesses), day68-dedupe-names.txt / day68-dedupe-phones.txt, every prior file under ~/workspace/van-squad/prospecting/, AND tonight's wave-1 day-68-*-inserts.json (Edmond pet grooming, Midwest City / Norman / OKC 73108 house cleaning, OKC 73119 auto detailing, OKC 73129 handyman) — no name or phone match for any of the three included businesses.
- The Day-12 Oklahoma City ZIP 73116 pressure-washing cell already seeded Chrome Pressure Washing, Rolling Suds of Oklahoma City, Squeegee Tech Window Cleaning, Sasqwash Pressure Washing, and Diamond Pressure Washing — all five were excluded here as duplicates (see below).
- No name or phone is repeated within this batch. The coordinator still dedupes against the live database at insert time.

## Excluded (checked, did not pass the gates)
- Chrome Pressure Washing ((405) 633-3673, chromepressurewashing.com, 8208 Lakehurst Dr, Oklahoma City, OK 73120) — DUPLICATE: already in the directory from the Day-12 Oklahoma City ZIP 73116 cell (same name, same phone).
- Rolling Suds of Oklahoma City (8210 N Classen Blvd, Oklahoma City, OK 73114) — DUPLICATE: already in the directory from Day 12 with phone (405) 477-3118 (the number on its main site). Its other public numbers also conflict — Google listing (405) 254-4449 vs its location subdomain (405) 246-9874 — so it would have failed the phone-consistency check anyway.
- Squeegee Tech Window Cleaning ((405) 921-0288) and Sasqwash Pressure Washing ((580) 310-8932, Moore, OK) — DUPLICATES: both already seeded in the Day-12 ZIP 73116 cell; Sasqwash is also based in Moore, not Oklahoma City.
- Diamond Pressure Washing ((405) 365-4924, edmondpowerwashing.com) — DUPLICATE: already seeded in the Day-12 ZIP 73116 cell.
- J&R Pressure Washing (jnrpw.com, (405) 808-0823) — EXCLUDED as a name duplicate: a different "J&R Pressure Washing" (Pittsburgh, PA, (724) 813-0519, jrpressurewashingpgh.com) is already in the directory, and the dedupe rule is same name = skip. The Oklahoma J&R is locally owned and serves Oklahoma City per its own About page ("Reach Us Directly 405-808-0823"); flagged here so the coordinator can override deliberately if a distinct-name treatment is ever wanted — it was NOT included.
- OKC Pressure Washing (okc-pressurewashing.com, (405) 407-3053) — EXCLUDED for this cell: its own homepage gives its address as 1824 Greenway Avenue, Yukon, OK — base city is Yukon, not Oklahoma City. Good candidate for a future Yukon cell.
- Urban Cleaning Pros LLC ((405) 440-3027, Edmond, OK) and Archer Property Services (Guthrie/Edmond-based) — EXCLUDED: based in Edmond/Guthrie, not Oklahoma City.
- American Precision Pressure Washing, LLC ((405) 633-0745) — EXCLUDED: based in Blanchard, OK per its own LinkedIn company page.
- KJ Power Washing's Google listing renders its address as "Valley Brook, OK" — NOT an exclusion: the business's own website footer states the address as Oklahoma City, OK 73149, and its own materials govern.
- 24/7 Power Washer (247powerwasher.com, (405) 635-7480) — EXCLUDED: its Google listing flags it "Possibly Temporarily Closed," and its own site's fetched content is gutter-cleaning SEO text rather than a verifiable pressure-washing service offer, so current operation and on-site pressure washing could not be confirmed from its own materials.
- Pressure Washers of Oklahoma ((405) 949-9538, 5229 NW 5th St, Oklahoma City) — EXCLUDED: no verifiable own service website confirmed (name suggests pressure-washer equipment sales/service rather than an on-site washing crew).
- Hometown Painting LLC ((405) 400-1619) and That 1 Painter OKC ((405) 308-4888) — EXCLUDED: painting contractors; pressure washing is only a secondary/prep service, not the primary category.
- 360 Direct ((888) 501-9477) — EXCLUDED: toll-free-only number and commercial fleet-washing focus, no local operator phone.
- The oklahomacity.com "pressure washers" profiles (High Plains Power Washing, Easy Clean, Kennedy Restorations, Champion Pressure Washing, Splash And Dash, 405 Power Washing, 405 Clean Can, ProWash, Arc Power Washing) — EXCLUDED: aggregator-generated profiles with no verifiable own website or public phone found for any of them, so none could be confirmed from the business's own materials.

## ZIP note
- Service ZIPs in inserts: ["73142"] for all three. None of the three publishes a ZIP-by-ZIP service list (Matt's and Squeegee Squad state service areas by city/area name only; KJ publishes no service-area list), so no ZIPs were invented and no adjacent-ZIP expansion was needed.

## Cell result summary
- Found: 3 qualifying Oklahoma City pressure-washing businesses
- Insert-ready: 3 businesses + 3 listings
- Confidence: 2 High (Matt's Pressure Washing Service LLC, KJ Power Washing), 1 Medium (Squeegee Squad of Oklahoma City & Edmond)
- Leads: 2 published emails — mattspws@gmail.com (Matt's, own site) and info@kjpowerwashing.com (KJ Power Washing, own site); Squeegee Squad publishes no email (quote form only).
- Files: day-68-oklahoma-oklahoma-city-zip73142-pressure-washing.md / -inserts.json / -leads.json
