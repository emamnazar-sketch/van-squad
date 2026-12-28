# Day 77 — Mississippi, Olive Branch, ZIP 38654, House cleaning

**Cell:** MS × Olive Branch × 38654 × "House cleaning"
**Date researched:** 2026-12-28
**Expansion:** Not needed — 3 qualifying businesses found in 38654 itself, so adjacent Southaven 38671 was not used.
**Service ZIPs:** No business below publishes a ZIP-level service list, so every `service_zips` = ["38654"] only; no ZIPs were invented.
**Dedupe:** Every name and phone checked against day77-dump-after-w1.json (6,336 rows, includes Wave 1) and grepped against all files under ~/workspace/van-squad/prospecting/ — zero matches for the 3 included businesses (see skips below for the businesses that did match).

## Qualifying businesses (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) | Dedupe / notes |
|---|---|---|---|---|---|---|---|---|
| Home Cleaning Plus | (662) 932-0857 | House cleaning | Olive Branch | https://www.homecleaningplusms.com/ | talholland133@gmail.com — own website contact blocks, https://www.homecleaningplusms.com/ | High — own site (read in full): "house cleaning in Olive Branch", address 10711 Pecan View Drive, Olive Branch, MS 38654, a dedicated Residential Cleaning section ("Our thorough approach to house cleaning ensures that every room in your home will be spotless"), and phone (662) 932-0857 printed repeatedly on its own site | https://www.homecleaningplusms.com/ (own site) | No name or phone match in dump or any prospecting file |
| First Class Cleans | (662) 812-8505 | House cleaning | Olive Branch | https://www.firstclasscleans.com/ | map6967@gmail.com — own website contact blocks, https://www.firstclasscleans.com/ | High — own site (read in full): "Locally Owned · Olive Branch, MS", owner-operated by Marsha Pogue, Residential Cleaning / Deep Cleaning / Recurring Cleans for homes, service area "Based in Olive Branch… throughout DeSoto County", phone +1-662-812-8505 and email printed on its own site | https://www.firstclasscleans.com/ (own site) | No name or phone match in dump or any prospecting file ("First Class" hits in DB are unrelated detailing/finishes businesses with different names and phones) |
| A Touch Of Class Cleaning Service | (901) 521-1816 | House cleaning | Olive Branch | http://atoccleaning.com/ | — none published on its site | Medium — own site lists Residential Services ("regularly scheduled service… Leave the Cleaning to Us") and prints phone (901) 521-1816; its Google listing addresses it at 3730 Bonner Dr, Olive Branch, MS. Medium because its own site is thin and does not itself name Olive Branch — location rests on its Google listing. 901 number is the business's own number on its own site for an Olive Branch-addressed business | http://atoccleaning.com/ (own site, phone) + Google listing (Olive Branch address) | No name or phone match in dump or any prospecting file |

## Email leads (2)

See day-77-ms-olive-branch-zip38654-house-cleaning-leads.json — Home Cleaning Plus (talholland133@gmail.com) and First Class Cleans (map6967@gmail.com), both published by the businesses themselves on their own websites. Leads are kept separate from directory profiles.

## Skips / excluded

- **Merry Maids (Olive Branch)** — SKIPPED, dedupe: exact name "Merry Maids" already exists in day77-dump-after-w1.json (Fargo, ND location, phone (701) 847-4608, ZIPs 58102–58105) — same name = skip per cell rule, even though this is a different franchise location. Note for coordinator: its own Olive Branch location page (8820 College St, Olive Branch, MS 38654) prints local phone 662.200.5318, while its Google listing shows (662) 205-8528 — a phone conflict that was not resolved because the name dedupe already excludes it.
- **Connie's Custom Cleaning, Lupita's Cleaning Services, Clarity Care Cleaning Services** — SKIPPED, dedupe: all three name Olive Branch in their service areas, but all were already inserted on Day 23 under Southaven 38671 and are present in the dump with the same names/phones.
- **Steam Plus LLC** — (901) 751-1111, Olive Branch — EXCLUDED: own site is carpet/upholstery steam cleaning only, not house cleaning.
- **Kristal Kleer Residential & Specialty Cleaning** — (901) 930-3639, LinkedIn profile says it serves Olive Branch — EXCLUDED: no verifiable own website/materials could be read this run (its listed website did not resolve), confirmation rests on a LinkedIn profile alone; Covington, TN based.
- **Blessed Hands Landscaping and Cleaning Service** — (662) 314-7285, Olive Branch — EXCLUDED, listing-only: no own website/materials found confirming in-home house cleaning; phone rests on a listing alone.
- **Cleanliness is Next 2 Godliness** — (901) 531-0292, Olive Branch — EXCLUDED, listing-only: no own website/materials found confirming house cleaning at customers' homes.
- **Luxury Cleaning** (Southaven, (662) 850-6669) — NOT USED: Southaven 38671 expansion candidate whose own site confirms residential cleaning, but its phone rests on its Google listing and its own site does not name Olive Branch; expansion was not needed (3 qualifiers in 38654).
- **Memphis Pressure Wash, DeSoto Softwash, Memphis Drone Washing, CTA Products Group** — EXCLUDED: exterior/pressure/drone washing or chemical products, not house cleaning.
- **Homeaglow / HomeAdvisor / Angi / Thumbtack** — EXCLUDED: national lead-gen/marketplace platforms, no local operator taken from them.

## Files

- Batch: day-77-ms-olive-branch-zip38654-house-cleaning.md (this file)
- Inserts: day-77-ms-olive-branch-zip38654-house-cleaning-inserts.json — 3 businesses + 3 listings, fresh UUIDs, service_zips ["38654"] only
- Leads: day-77-ms-olive-branch-zip38654-house-cleaning-leads.json — 2 entries
- Nothing was inserted into any database; js/data.js was not edited; no git was used.
