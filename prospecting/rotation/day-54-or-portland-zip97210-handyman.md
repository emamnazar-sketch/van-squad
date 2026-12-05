# Rotation Day 54 — Oregon: Portland × Handyman × ZIP 97210

- Researched: 2026-12-05 (nightly rotation, Day 54, Rotation 2)
- Cell note: ZIP 97210 is NW Portland (Pearl District / Nob Hill / NW 23rd). Handyman work is on-site at the customer's home by definition. No qualifying business with a verifiable own website was found physically based in 97210 itself, so the cell expanded to Portland operators whose own materials explicitly confirm they serve Portland homes (see expansion note below) — 97210 is kept as the sole service ZIP because none of them publish a ZIP-level service list.
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers were taken from public sources; never invented.
- Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| EVN Handyman & Co | (503) 422-0863 | Handyman | Portland | https://www.evnhandyman.com/ | handyman.info.portland@gmail.com — own website https://www.evnhandyman.com/ | High — own site: local Portland/Beaverton handyman, "We come to you," phone and email both in the site footer, serving Portland since 2021 | https://www.evnhandyman.com/ | No name/phone match in prospecting files or live DB |
| RiverCityDude | (503) 888-4597 | Handyman | Portland | http://www.rivercitydude.com/ | RiverCityDude@gmail.com — own website http://www.rivercitydude.com/ | Medium — own site prints "Google Voice 503-888-4597" and the email and offers project/to-do help wherever needed; Google listing places it in Portland as a Handyman, but its mailing address is Aloha, OR, so re-verify on claim | http://www.rivercitydude.com/ | No name/phone match in prospecting files or live DB |
| Woodland Home Services | (503) 515-5610 | Handyman | Portland | http://www.woodlandpdx.com/ | — none published | Medium — own site prints the phone and offers home-exterior preventative maintenance booked online/by phone at the customer's home; Google listing (6719 SE 74th Ave, Portland) categories it as Handyman / In-Home Service, but the own site is thin | http://www.woodlandpdx.com/ | No name/phone match in prospecting files or live DB |
| Portlandia Restoration and Home Maintenance | (971) 400-1509 | Handyman | Portland | https://www.portlandiahm.com/home | — none published | High — own site: licensed contractor (CCB# 219486 per its site) offering handyman repairs/punch lists in Portland homeowners' homes, phone (971) 400-1509 printed on the site; site body also calls it Portlandia Remodeling & Home Maintenance | https://www.portlandiahm.com/home | No name/phone match in prospecting files or live DB |
| Happy Home Maintenance | (503) 673-2034 | Handyman | Portland | https://www.happyhomemaintenance.net/ | — none published | High — own site (Portland handyman, NE 72nd Ave, Portland 97213 per its title): a technician meets the client "where the work is to be done," phone 503 673 2034 printed on the site | https://www.happyhomemaintenance.net/ | No name/phone match in prospecting files or live DB |
| Ace Handyman Services Portland | (503) 468-6805 | Handyman | Portland | https://www.acehandymanservices.com/offices/portland/city/portland_services | — none published | Medium — franchise with a local Tigard office (7350 SW Landmark Lane, Suite 112, Tigard, OR 97224 per its own page); its own Portland city page explicitly serves Portland homes with on-site craftspeople and prints (503) 468-6805; note its Google "Broadway" listing shows a different number, (503) 983-7625 — own-site-first applied | https://www.acehandymanservices.com/offices/portland/city/portland_services | No name/phone match in prospecting files or live DB; distinct from other cities' Ace locations already in the directory (different name suffix and phone) |

## Dedupe
- Grepped every candidate name and phone against all files in ~/workspace/van-squad/prospecting/ — no matches for the six included businesses.
- Live DB checked via vs_rest.py for each name (ilike) and each phone (ilike) on 2026-12-05 — all returned [].
- No dedupe skips among included businesses.

## Excluded (checked, did not pass the gates)
- Pro Handyman Services ((503) 472-7767, 499 SE 2nd Ave, Portland) — EXCLUDED: its listed website prohandymanservices.net now resolves to a parked GoDaddy page, so mobile/on-site service and the phone could not be confirmed from the business's own materials.
- Tru Handyman Services ((503) 741-0729, Portland) — EXCLUDED: only a Google/Instagram listing found, no own website to confirm on-site service from its own materials.
- 3 Guys Handyman (1135 NW 9th Ave, Portland, in 97210; (503) 498-5599) — EXCLUDED: its listing's website link points to an unrelated site (apecbeijingsummit.com/contact), so no verifiable own materials.
- Helpful Badger ((503) 985-2176 in its page body vs (503) 985-2716 in its page title, helpfulbadger.com) — EXCLUDED for this cell: its own site conflicts on its phone number, so no single verifiable phone could be recorded.
- Mr. Handyman of Lake Oswego and Tigard ((503) 966-5948, Tigard) — EXCLUDED for this cell: national franchise whose Portland coverage is run from Tigard/Lake Oswego; the Portland-specific Ace location above was preferred and one franchise slot was enough for this cell.
- Kaminskiy Care + Repair ((971) 571-5787, Hillsboro office) — EXCLUDED: multi-location chain operation; local-operator confirmation for 97210 was weaker than the included businesses.

## ZIP / expansion note
- In-ZIP (97210) bases: none verified — the only in-ZIP listing found (3 Guys Handyman, NW 9th Ave) failed verification (see Excluded).
- Expansion used, as allowed: all six included businesses are Portland-metro operators whose own sites explicitly confirm serving Portland homes / coming to the customer; 97210 lies inside that stated Portland service area. Their service_zips are ["97210"] only — no additional ZIPs were invented, because none publish a ZIP-level service list.

## Email leads
- 2 published emails collected: EVN Handyman & Co — handyman.info.portland@gmail.com (own website); RiverCityDude — RiverCityDude@gmail.com (own website). See the matching -leads.json. No other included business publishes an email on its own site or Google listing.
