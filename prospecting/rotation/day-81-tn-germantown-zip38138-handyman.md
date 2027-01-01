# Day 81 — Tennessee × Germantown × ZIP 38138 × Handyman

- **Cell:** TN | Germantown | 38138 | Handyman (exact label "Handyman")
- **Date:** 2027-01-01 (Day 81 run)
- **Expansion:** YES — noted per rule. ZIP 38138 proper yielded fewer than 3 qualifying businesses with a verifiable own website + public phone (Germantown handyman coverage is dominated by Memphis-metro operators already in the directory). The cell therefore expanded to adjacent Germantown-serving operators in the Memphis metro (adjacent ZIPs 38119 / 38017 area) — the one business below has a dedicated Germantown, TN page on its own site confirming handyman work at Germantown homes. No other non-duplicate operator qualified after expansion.
- **Count:** 1 qualifying business. This is an honest thin-cell result — quality gates were not bent to pad the count.
- **service_zips:** The business below does not publish a ZIP-code service-area list, so it gets ["38138"] only. City service areas (Germantown, East Memphis, Collierville, etc.) and its Collierville office address were NOT converted into ZIPs.
- **Mobile/on-site:** The business's own Germantown page confirms craftspeople arriving at Germantown homes in a single visit to perform repairs.
- **Dedupe:** Every candidate name AND phone checked against /tmp/vs81/db-names-phones.txt AND grep across ~/workspace/van-squad/prospecting/. The business below had no name or phone match in the live DB (it appears in earlier prospecting files only as an *exclusion* for Memphis-city cells, never as an inserted business).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Ace Handyman Services East Memphis Suburbs | (901) 245-3706 | Handyman | Germantown | https://www.acehandymanservices.com/offices/east-memphis-suburbs/city/germantown_services | — none published on its own Germantown page that could be verified | High — own dedicated Germantown page: "delivers complete handyman services in Germantown, TN, covering everything from minor repairs to multi-trade home projects", background-checked craftspeople serve neighbourhoods throughout Germantown, gutter/door/painting/drywall work at Germantown homes in a single visit, one-year labor warranty, and prints "Reach our team at (901) 245-3706". Note on prior cells: this operator was excluded from Memphis-city cells (Day 27 / Day 81-38118) because its office is based in Collierville — for this Germantown cell its own Germantown-specific service page is the qualifying basis, and city is Germantown per this cell. | https://www.acehandymanservices.com/offices/east-memphis-suburbs/city/germantown_services |

## Email leads

None. The included business publishes no email address on its own Germantown page that could be verified in this run. `day-81-tn-germantown-zip38138-handyman-leads.json` is therefore an empty array. (An email seen only for an excluded business — info@tri-state-group.com, Tri-State Home Improvement, printed on its own site — was NOT collected, as that business is not in this cell.)

## Dedupe skips (already in live DB / earlier prospecting)

- **Handyman Services (Henry Mason's Handyman Services), (901) 612-2502** — SKIP: same name + phone in /tmp/vs81/db-names-phones.txt (already seeded). Its own site lists Germantown in its service area.
- **Mr. Handyman of Memphis, (901) 479-1640** — SKIP: already in DB. Its own site has a dedicated Germantown handyman page, but the business is already in the directory.
- **Top Tier Repair Services, Inc., (901) 350-1804** — SKIP: already in DB (Day 27, 38119 cell). Serves Germantown per its own site.
- **1 Handy Craftsman, (901) 907-1917; Oliver Home Repairs, (901) 871-3327; Desoto's On Call Handyman, (901) 485-2786** — SKIP: names + phones in the live DB file.
- **Two Broke Bartenders, (901) 580-7488; Neading Remodeling & Home Services, LLC, (901) 591-3762; A to Z Construction Services LLC, (901) 399-4526; ATM Electricinc, (901) 609-5444** — SKIP for this cell: already researched/inserted in tonight's Day 81 Memphis 38118 handyman cell (found via grep of ~/workspace/van-squad/prospecting/).

## Excluded

- **Andy On Call (Andy OnCall), Germantown listing (901) 737-9665, address 4554 Charity Glen Dr, Germantown** — EXCLUDED, consistent with Day 27/81 precedent: its own domain (andyoncall.com) now presents only its Chattanooga location (6701 Shallowford Road, Chattanooga, (423) 624-9800); the Germantown phone/address could not be verified on its own site for a Germantown operator.
- **Tri-State Home Improvement, (901) 327-2222, 8596 Farmington Blvd, Germantown, TN 38138, tri-state-group.com** — EXCLUDED as remodel-led: its own site is headlined "Kitchens, Baths, Basements & Exteriors" / "remodeled by one accountable crew" with no handyman service confirmed in its own materials (Google listing's secondary "Handyman" category alone is not confirmation).
- **KMC Home Improvement LLC, (901) 479-3180, kmc247.com** — EXCLUDED as remodel-led, consistent with Day 27/81: own site headlined "Memphis Renovation & Repair" / complete renovations; handyman is only secondary.
- **Helpful Heroes of Greater Memphis, 901-677-1170 / 1-866-243-7648, helpfulheroes.com/greater-memphis/germantown/** — EXCLUDED as a matching/lead-gen platform: its own Germantown page says it "connects homeowners in Germantown… we'll match you with a hero" (Belfor Franchise Group marketplace matching off-duty firefighters/EMTs), not a single local handyman operator.
- **Cransten Service All Stars, (901) 290-2046** — EXCLUDED: national handyman platform/lead-gen; listing shows possibly temporarily closed.
- **Dara's Home Services, (901) 282-1572; Supreme Home Repairs, (901) 406-7131** — EXCLUDED: no own website whose materials could confirm on-site handyman service and phone together (listing/Instagram only).
- **Thumbtack / HomeAdvisor / Angi / Houzz listings as a source** — national lead-gen/marketplace listings, never used as the source for a business.

## Files

- day-81-tn-germantown-zip38138-handyman.md (this file)
- day-81-tn-germantown-zip38138-handyman-inserts.json — 1 business + 1 listing, validated with python3 -m json.tool
- day-81-tn-germantown-zip38138-handyman-leads.json — [] (no published emails verified)

No database inserts were made; no files outside this cell's batch files were edited.
