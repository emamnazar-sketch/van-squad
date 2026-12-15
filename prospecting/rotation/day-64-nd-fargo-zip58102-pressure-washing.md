# Day 64 — North Dakota, Fargo, ZIP 58102 — Pressure washing (Rotation 2)

Researched 2026-12-15 (public sources only; business's own website first, then Google Business / directory listings). Cell rules: exact name, public phone (own site preferred), on-site service at the customer's property confirmed from the business's own materials, no storefront-only, no national lead-gen/call-center, no invented data.

**Expansion note:** 58102 alone yielded only 1 new qualifying business — the other established Fargo pressure washers are already in the live directory (see dedupe skips). The cell therefore expanded within Fargo to adjacent ZIP 58104 and to Fargo-serving metro operators, as permitted. 3 businesses qualify.

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Home Revival USA | (701) 360-1191 | Pressure washing | Fargo | https://homerevivalusa.com/pressure-washing-service-fargo/ | homerevivalsupport@gmail.com — published in the footer/contact block of its own pressure-washing page (same URL) | High — locally owned Fargo-Moorhead operator; own site has a dedicated Fargo pressure-washing page (driveways, siding, rooftops, commercial) with the phone repeated throughout and states it is licensed/insured in ND & MN; service performed at the customer's property | Own website |
| Hermanson Exterior | (701) 253-0533 | Pressure washing | Fargo | http://hermansonexterior.com/ | None published found | Medium — veteran-owned local operator since 2007; own site is titled for Fargo, ND and has a dedicated Pressure Washing service (roof/siding, at the customer's home) with phone (701) 253-0533 on the site; Google place record also lists it in Fargo, ND with the same phone. Note: its printed street address is in Casselton, ND (Fargo metro), so confidence is Medium, not High | Own website; Google place record; HomeAdvisor business-authored copy (cleaning/restoration of decks, fences, houses, roofs, concrete in Fargo/Moorhead) |
| A & B Window Cleaning, LLC | (701) 261-0494 | Pressure washing | Fargo | http://www.aandbwindowcleaning.com/ | None published found | Medium — family-owned Fargo company (base in adjacent ZIP 58104 — expansion ZIP); its Google Business description states it specializes in "residential, commercial, powerwashing and more," and directory profiles of the business list Power Washing as a named service (building exteriors, sidewalks) with phone (701) 261-0494 in Fargo, ND 58104; service is performed on-site. Window cleaning is its lead trade, hence Medium | Google Business profile; own website; Cleanerin / BusinessesUp business profiles |

service_zips: Home Revival USA [58102] (no service ZIPs stated numerically on its site; serves Fargo by name); Hermanson Exterior [58102] (no Fargo service ZIPs stated); A & B Window Cleaning, LLC [58102, 58104] (58104 = its stated Fargo base ZIP).

## Email leads (1)
- Home Revival USA — homerevivalsupport@gmail.com — source: https://homerevivalusa.com/pressure-washing-service-fargo/ (published in the business's own site footer/contact block). See the matching -leads.json. Hermanson Exterior and A & B Window Cleaning, LLC publish no email on their sites/profiles found.

## Dedupe skips (already in the live DB — opening_dump.json, name AND phone match)
- Steamatic of the Red River Valley — (701) 232-4707 — already listed as Pressure washing, service_zips 58102/58103/58104 (added Day 8, ZIP 58104 cell). SKIP.
- Squeegee Squad of Fargo — (701) 412-8633 — already listed as Pressure washing, service_zips 58102/58103/58104 (Day 8). Its published email brad@squeegeesquad.com was therefore NOT collected as a new lead for this cell. SKIP.
- Elite Home Cleaning and Power Washing Services — (218) 227-9094 — already listed as Pressure washing (Day 8). SKIP.
- Dakota Detail & Powerwash — (701) 793-9676 — already listed as Pressure washing (Day 8). SKIP.
- Ace Handyman Services Fargo Moorhead — (701) 428-1019 — already listed (Handyman, 58104); also handyman-primary. SKIP.
- Super Cleaning — (701) 205-9849 — already listed (House cleaning, 58103); its site also offers power washing. SKIP (duplicate).

All three included businesses were also checked against every file in ~/workspace/van-squad/prospecting/ — no name or phone collisions.

## Exclusions
- Redline Exterior Cleaning (Fargo page) — national lead-gen/crew-booking model, (877) toll-free number, "Coverage in 50 States," no local operator. Excluded.
- Hydro Softwash / pressurewashingservice.co Fargo pages — national lead-gen template sites using (877) numbers. Excluded.
- Red River Home Services (Fargo, owner Brian Klimek) — own Google Site lists pressure washing for Fargo homeowners but publishes NO phone anywhere found. Fails the verifiable public phone rule. Excluded (same near-miss as Day 8).
- FM Power Cleaning LLC / FM Power Wash (Fargo) — real local pressure-washing business (Angi reviews, contact named Gavin), but no public phone, own website, or Google profile with a phone was found; platform-only. Excluded.
- Elite Cleaning Solutions — (808) 349-2549 — unverified Google business-site listing with a Hawaii area code for Fargo/Moorhead; not verifiable as a local operator. Excluded.
- Careful Clean — (218) 849-5696 — real pressure-washing company but based in Detroit Lakes, MN (~50 mi away); Fargo is one of many "areas served" pages, not its city. Excluded for this Fargo cell.
- Apex Pressure Washing (West Fargo entity listing) — appears only in a city-data business-entity list; no phone or website for the West Fargo business could be verified (search results resolve to unrelated CA/WA/FL companies of the same name). Excluded.
- Malone's Cleaning — painting/handyman-primary business appearing in HomeAdvisor pressure-washing roundups for many MN/ND towns; no Fargo base or pressure-washing offer on its own materials verified. Excluded.

## Files
- day-64-nd-fargo-zip58102-pressure-washing-inserts.json — 3 businesses + 3 listings, exact Day-63 shape.
- day-64-nd-fargo-zip58102-pressure-washing-leads.json — 1 lead.
- No insert performed; no js/data.js edits; no git.
