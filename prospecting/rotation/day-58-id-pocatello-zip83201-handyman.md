# Day 58 — Idaho, Pocatello, ZIP 83201 — Handyman

Cell: ID | Pocatello | 83201 | Handyman (exact category label)
Date researched: 2026-12-09
Expansion note: 6 qualifying businesses found in the target ZIP/city, so no expansion to 83204 / Chubbuck 83202 was needed. One included business (Pocatello Handyman Services) lists a Chubbuck street address on its Google listing but operates under a Pocatello name, publishes a Pocatello handyman site, and serves Pocatello; it is counted in this Pocatello cell.

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Axiom Maintenance Services | (208) 234-0550 | Handyman | Pocatello | https://www.axiom-maintenance.com/ | info@axiom-maintenance.com — https://www.axiom-maintenance.com/contact | High — own site contact page lists Pocatello, ID 83201 address, phone, and email; site offers handyman repairs/installations at customers' properties | Own website (home + contact pages) |
| Pocatello Handyman Services | (208) 540-1458 | Handyman | Pocatello | http://www.pocatellohandymanservices.com/ | — none published | High — phone in the header of its own site; cabinetry, drywall repair, and installation work performed at the customer's location with free estimates | Own website |
| Busy Bee Handyman | (208) 380-6803 | Handyman | Pocatello | http://208busybeehandyman.com/ | — none published | High — own site lists phone (208) 380-6803, service area POCATELLO, and handyman/drywall/fence work at homes; licensed and insured per its site | Own website |
| Reformation Construction LLC | (208) 254-1009 | Handyman | Pocatello | https://www.reformidaho.com/ | jesiah@reformidaho.com — https://www.reformidaho.com/contact | Medium — own contact page lists phone and email and its site offers small repair services at homes in Pocatello/Chubbuck, though remodeling is its primary line | Own website (home + contact pages) |
| KJ Home Services LLC | (208) 915-7455 | Handyman | Pocatello |  | — none published | Medium — BBB listing gives Pocatello, ID 83201 address and phone; Pocatello home repair/remodeling (drywall, painting) described from its site by Local Service All-Stars; no own website could be verified directly | BBB listing (bbb.org Idaho Falls category page); Local Service All-Stars Pocatello handyman guide |
| Pocatello Handyman | (208) 546-4812 | Handyman | Pocatello |  | — none published | Medium — Google listing gives Pocatello address and phone; its listing description details handyman, home maintenance, installation and repair work for Pocatello homeowners; its stated website (pocatellohandyman.org) could not be loaded/verified, so website left blank | Google Business listing (via public places data) |

## Dedupe / exclusion notes

- Dedupe checked against day58-dedupe-names.txt, day58-dedupe-phones.txt, and a grep of all of ~/workspace/van-squad/prospecting/ for every included name and phone (both "(208) xxx-xxxx" and "208-xxx-xxxx" forms): zero matches for all 6 included businesses.
- Excluded — Barry's Property Restoration & Lawn Barber: listed phone (208) 251-8576, but its website returned 404, so no own-site verification; not included.
- Excluded — No Delay SVCS: conflicting phones across public sources ((208) 837-5334 vs. a differently masked number in directory data) and no verifiable own website; not included.
- Excluded — Home Freedom Maintenance: the only phone found on its HomeAdvisor pages ((208) 821-6393) is interleaved with another pro's bio on those pages, so attribution is ambiguous; not included.
- Excluded — Dan The Handyman LLC: its listed website is a Florida-domain site (danthehandymanfl.com) that does not verify as this Pocatello business's own site; not included.
- Excluded — Frank's Handyman Service: Facebook-only presence, focus described as small engine repair/welding/hauling rather than home handyman work; not included.
- Excluded — Gate City Handyman: named in a Pocatello guide as serving Pocatello/Chubbuck, but no verifiable public phone found; not included.
- Excluded — Always Done Right Handyman Service: HomeAdvisor/BBB presence only ((208) 820-8200 on BBB), no own website verified and BBB name variant differs ("Services"); held out in favor of own-site-verified businesses.
- No emails were guessed; the only emails recorded are the two published on the businesses' own contact pages (Axiom, Reformation).
- service_zips for every business = [83201] only: the target ZIP plus no additional ZIPs, because none of the businesses' own materials stated additional service-area ZIPs in a verifiable form.
