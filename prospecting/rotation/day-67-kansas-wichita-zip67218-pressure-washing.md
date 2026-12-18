# Rotation Day 67 — Kansas: Wichita × Pressure washing × ZIP 67218

- Researched: 2026-12-18 (nightly rotation, Day 67)
- Cell note: ZIP 67218 is east Wichita. Pressure washing is inherently on-site at the customer's home/business. The cell did NOT need to expand to an adjacent ZIP — 3 qualifying Wichita operators were found. All three are new: the four Wichita pressure-washing businesses already in the directory from Day 11 (Paradise Power Washing, Squeegee Squad of Wichita, Outshine Professional Window Cleaning, Window Genie of Wichita, all seeded for ZIP 67226) were excluded as duplicates.
- Category label: "Pressure washing" (exact label used in prior Van Squads batches / js/data.js).
- Sources: each business's own website first, then public listings (Google Business, LinkedIn company pages, ContractorsRanked/Google-review aggregations). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Thomas Brothers Mobile Wash | (316) 267-7310 | Pressure washing | Wichita | http://www.powerwashingks.com/ | — none published on its own site (free-estimate form only) | High — own site: "The Leader in Mobile Power Washing Services in Kansas… headquartered in Wichita, Kansas… leaders in mobile power washing services since 1980," address 116 N Ash St, Wichita, KS 67214 on the site; residential power washing of siding/driveways confirmed in its public listings; phone (316) 267-7310 agreed by its Google listing and multiple public listings — explicitly a mobile/on-site operator | Business's own website + Google Business / public listings |
| Wichita Exterior Cleaning | (316) 641-0208 | Pressure washing | Wichita | https://www.wichitaextcleaning.com | — none published found | Medium — its LinkedIn company page: "a locally owned and operated pressure washing business serving Wichita and surrounding cities," self-owned, founded 2021, specialty pressure washing, and lists its own website wichitaextcleaning.com; Google listing gives Wichita address 3315 Crystal Beach St, Wichita, KS and phone (316) 641-0208. Medium because its own website could not be fetched in this run, so on-site confirmation rests on its own LinkedIn company description + Google listing rather than its site text | Business's own LinkedIn company page + Google Business listing |
| Pink's Windows Wichita | (316) 364-7776 | Pressure washing | Wichita | https://pinkswindows.com/wichita/ | — none published on its Wichita page (quote form only) | Medium — its own Wichita location page: "power washing your walkways" and a chemical-free soft wash for the home, service list includes Power Washing and House Washing, "Proudly serving Wichita, Andover, Derby, Maize, Park City, Bel Aire…" with phone (316) 364-7776 on the page; locally operated franchise location page, so Medium rather than High (same treatment as Window Genie / Squeegee Squad in the Day-11 Wichita cell) | Business's own Wichita location page |

## Dedupe
- Every file under ~/workspace/van-squad/prospecting/ was grepped for each candidate name, phone, and domain — no matches for any of the three included businesses (the only "Pink's Windows" hits are exclusion notes for different locations in Utah and San Antonio, TX).
- Already-in-directory Wichita pressure washers from Day 11 (ZIP 67226) — Paradise Power Washing (316) 733-1911, Squeegee Squad of Wichita (316) 202-6020, Outshine Professional Window Cleaning (316) 554-4052, Window Genie of Wichita (316) 234-2432 — were NOT repeated here.
- No name or phone is repeated within this batch. The coordinator still dedupes against the live database at insert time.

## Excluded (checked, did not pass the gates)
- Clean Rite Pressure Washing, Wichita ((316) 655-5665) — EXCLUDED again (same finding as Day 11): its own website frames its work entirely around "commercial, retail, municipal or industrial property" (parking lots/garages, building/warehouse cleaning, sweeping); no residential on-site pressure washing at a customer's home confirmed.
- Superior Service Company, Wichita ((316) 264-2523) and Pressure Washer Sales & Service, Wichita ((316) 263-9833) — EXCLUDED: pressure-washer equipment sales/rentals/parts storefronts, not on-site washing crews.
- Mr. Handyman of the Wichita Metro Area — EXCLUDED for this cell: already in the directory from a prior Wichita handyman cell, and pressure washing is a secondary service of a handyman franchise, not its primary category.
- 1st Due Pressure Washing and Gutter Cleaning LLC ((316) 203-0349, 1st-due.com, published email 1stduepressurewashingandgutter@gmail.com on its own site) — EXCLUDED for this cell: its own site gives its base as 425 S Derby Ave, Derby, KS 67037 — city is Derby, not Wichita as this cell requires. Good candidate for a future Derby cell.
- Warsh Exterior Cleaning Pros (warshmywindows.com) — EXCLUDED for this cell: based in Bel Aire, KS (4615 N Cypress Dr, Bel Aire), not Wichita, and its published phones conflict across sources ((316) 669-4072 Google listing vs (316) 303-1203 on its own site).
- Cougar Window Cleaning, Wichita ((316) 494-5326) — EXCLUDED: no verifiable own website found (only review-aggregator pages), so on-site pressure washing could not be confirmed from the business's own materials.
- HD Clearview Services and RoyalView Window Cleaning & Pressure Washing, Wichita — EXCLUDED: found only in aggregator rankings with a phone; no own website could be verified.
- Eck Pressure Washing ((785) 639-2903) — EXCLUDED: based in Cheney, KS, not Wichita.
- Bin Busters LLC — EXCLUDED: based in Haysville, KS, and its verifiable own website belongs to a Delaware bin-cleaning business of the same name.
- Superior Pressure Washing — EXCLUDED: based in Park City, KS, not Wichita; no own website verified.
- Hydro Softwash (Wichita page) — EXCLUDED: lead-generation/booking network page with a toll-free (877) number, no local operator phone.

## ZIP note
- Service ZIPs in inserts: ["67218"] for all three. None of the three publishes a ZIP-by-ZIP service list (Pink's lists service cities by name only), so no ZIPs were invented and no adjacent-ZIP expansion was needed.

## Cell result summary
- Found: 3 qualifying Wichita pressure-washing businesses
- Insert-ready: 3 businesses + 3 listings
- Confidence: 1 High (Thomas Brothers Mobile Wash), 2 Medium (Wichita Exterior Cleaning, Pink's Windows Wichita)
- Leads: 0 published emails — none of the three publishes a business email on its own site/listing (contact/quote forms only), so the leads file is an empty array.
- Files: day-67-kansas-wichita-zip67218-pressure-washing.md / -inserts.json / -leads.json
