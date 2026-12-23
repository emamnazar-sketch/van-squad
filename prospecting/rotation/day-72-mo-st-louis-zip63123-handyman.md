# Rotation Day 72 — Missouri: St. Louis × Handyman × ZIP 63123

- Researched: 2026-12-23 (nightly rotation, Day 72, Rotation 2)
- Cell: St. Louis, MO × ZIP 63123 (Affton / South County) × category "Handyman"
- Count: 3 qualifying businesses
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| A Hired Hand Co | (314) 660-3172 | Handyman | St. Louis | https://ahiredhandco.com/ | Jfrisch@ahiredhandco.com — own website https://ahiredhandco.com/ | High — own site lists address 9449 Pancho Drive, St. Louis, MO 63123 (in cell ZIP), phone (314) 660-3172 and email on site; small repairs to remodels at customers' homes, licensed & insured | Business's own website | No match on name or phone in any prospecting file or in day72-dump-opening.json (5,985 rows) |
| Gateway Home Services | (314) 279-8300 | Handyman | St. Louis | https://gatewayrealtyandhome.com/ | — none found on own site | High — own site lists address 9701 Gravois Rd Ste 2, St. Louis, MO 63123 (in cell ZIP) and "CALL NOW (314) 279-8300"; full-service handyman / home repair at homes and businesses. Note: Google listing shows a different number, (314) 350-5171 — own-site number used per prefer-own-site rule | Business's own website + Google listing | No match on name or on any of its phones ((314) 279-8300, (314) 350-5171) in any prospecting file or in day72-dump-opening.json |
| Cudgel Maintenance & Handyman Services | (314) 791-5680 | Handyman | St. Louis | https://yourstlouishandyman.com/ | — none found on own site | High — own site shows phone 314-791-5680, owner-operated, repairs/installs at customers' homes across St. Louis City & County, based in South County near Crestwood/Kirkwood; Google listing address 10627 Tesshire Dr, St. Louis (adjacent ZIP 63128) | Business's own website + Google listing | No match on name or phone in any prospecting file or in day72-dump-opening.json |

## ZIP note
- In-ZIP (63123): A Hired Hand Co (9449 Pancho Drive, 63123) and Gateway Home Services (9701 Gravois Rd Ste 2, 63123) — 2 businesses.
- Adjacent-ZIP expansion: Cudgel Maintenance & Handyman Services is based in adjacent ZIP 63128 (10627 Tesshire Dr) and its own site confirms service across St. Louis City & County including the South County / 63123 area. Included to reach 3 qualifying businesses; all businesses carry service_zips ["63123"] only, as no business stated additional ZIPs in its own materials.

## Dedupe
- Grepped every name and phone above against ALL files in ~/workspace/van-squad/prospecting/ and against ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows, parsed as JSON): no matches. No dedupe skips in this cell.

## Excluded (checked, did not pass the gates)
- Cutters Concepts (10176 Squire Meadows Dr, Lakeshire, MO; (314) 403-0429) — EXCLUDED: no own website found, only a listing entry; own materials confirming on-site handyman service could not be verified.
- Improveit, STL, St Louis Handyman Services, Handy Jack, Tony's Handyman Services and other St. Louis handymen outside the 63123 / adjacent South County area — not in this cell's ZIP or adjacent ZIP, not included.
- National franchises / call-center / lead-gen listings (Mr. Handyman, Ace Handyman Services, Angi/Thumbtack profiles with no local operator) — excluded per gates, not individually listed.

## Email leads
- 1 published email collected, from the business's own website: A Hired Hand Co — Jfrisch@ahiredhandco.com (source https://ahiredhandco.com/). See matching -leads.json. No other business in this cell publishes a readable email on its own site.
