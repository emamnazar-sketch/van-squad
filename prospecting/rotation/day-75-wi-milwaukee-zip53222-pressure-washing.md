# Van Squads — Day 75 Cell Research

- Researched: 2026-12-26
- Day: 75
- Cell: Wisconsin × Milwaukee × ZIP 53222 × Pressure washing
- Category label verified in ~/workspace/van-squad/js/data.js: "Pressure washing"
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally
- Sources: each business's own website first, then public listings. Public information only. No phones, ZIPs, or emails invented. All City values are Milwaukee per this cell's assignment; bases outside Milwaukee are noted where they apply.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Property Prep LLC | (414) 375-0852 | Pressure washing | Milwaukee | https://propertyprepllc.com/ | info@propertyprepllc.com — published on its own website, https://propertyprepllc.com/commercial-pressure-washing/ | High — own commercial pressure washing page: washes building exteriors, sidewalks, patios and dumpster areas at the customer's Milwaukee property; own footer gives Milwaukee address 1051 E. Ogden Ave, Milwaukee, WI 53202, phone and email | Business's own website |
| Affordable Power Washing | (414) 405-8500 | Pressure washing | Milwaukee | https://affordable-powerwashing.com/ | — none published (quote form only) | High — own site: residential and commercial driveway/sidewalk and house pressure washing performed at the customer's property, with a dedicated Milwaukee service page and Milwaukee listed in its service areas; phone (414) 405-8500 on the site (base Brookfield, WI) | Business's own website |
| Every Detail LLC | (414) 301-2440 | Pressure washing | Milwaukee | https://www.everydetailwi.com/ | matt@everydetailwi.com — published on its own website (contact block), https://www.everydetailwi.com/ | High — own site: residential and commercial pressure/soft washing, house and concrete washing for homes and businesses throughout Milwaukee, service from its Milwaukee location within ~30 miles (covers 53222); phone and email on the site; BBB confirms Milwaukee base 12021 W Brown Deer Rd, Milwaukee, WI 53224 | Business's own website + BBB listing |
| Milwaukee Power Washing | (414) 807-0257 | Pressure washing | Milwaukee | https://milwaukeepowerwashing.com/ | — none published (site states: "There is no street address to visit and no email form to fill out. Milwaukee Power Washing is reached by phone or text.") | High — own site: cleans houses, driveways/sidewalks, decks, patios and commercial buildings across greater Milwaukee, with Wauwatosa (the city for ZIP 53222) named in its service-area list; work is done at the customer's home/building from photos/texted estimate; phone 414-807-0257 on every page | Business's own website |
| OCS Contracting Services | (414) 376-9769 | Pressure washing | Milwaukee | https://ocscontractingservices.com/ | — none found on a public source | Medium — own site has a dedicated Pressure Washing service and a Milwaukee/Oak Creek pressure-washing page covering siding, patios, decks, driveways and fences at the customer's home, and its Areas We Serve list includes Wauwatosa and West Allis; phone (414) 376-9769 on the site (base Oak Creek, WI); Medium because pressure washing is one service line of a broader painting/contracting company, not its sole trade | Business's own website |
| Wash Warriors | (262) 300-5937 | Pressure washing | Milwaukee | https://washwarriorswi.com/ | — none found on a public source | Medium — own site: family-owned power washing company offering residential and commercial pressure washing, house washing, concrete and deck cleaning at the customer's property, based in Menomonee Falls, WI "and surrounding areas" (Menomonee Falls borders Milwaukee/Wauwatosa); phone +1 (262) 300-5937 on its own homepage; Medium because its site does not name Milwaukee or 53222 explicitly | Business's own website |

## Dedupe / exclusion notes

- Dedupe: every candidate name AND phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json. No name or phone matches for any of the six included businesses, and no name or phone is repeated within this batch.
- Near-name check: "Every Detail LLC" (Milwaukee, (414) 301-2440, everydetailwi.com) is a different business from "Every Detail" in Bozeman, MT (day-05, (406) 551-5677, everydetail365.com) — different full name, phone, state and website. Flagged here for the coordinator's live-DB dedupe.
- Near-name check: "Property Prep LLC" hits in prior files were only the unrelated phrase "Main Line Property Prep" (a different PA handyman, day-39) — no match on name or phone.
- Excluded — DUPLICATE: Wiscon Power Washing ((262) 358-6337, wisconpowerwash@gmail.com) — already included in day-21 Racine ZIP 53403 pressure-washing cell; same name and same phone, skipped per dedupe rule.
- Excluded — DUPLICATES from the day-21 Milwaukee ZIP 53219 pressure-washing cell: Vista Pro Exterior Cleaning (262) 675-4102, DeMark's Window & Pressure Cleaning (262) 894-2057, Squeegee Squad of Milwaukee (262) 437-0384, Moxie Pressure Washing LLC (414) 852-9992, Midwest Fleet Wash (414) 323-5610 — all already in the rotation files.
- Excluded — Pristine Pressure Washing ((262) 443-7218, Waukesha): own site states its service area is "Across Waukesha County and into Lake Country" (21 towns, Waukesha County) and does not state Milwaukee/Wauwatosa coverage — held out rather than assumed.
- Excluded — Power Wash Store Milwaukee ((414) 236-5460): storefront equipment sales/rentals/repairs in Menomonee Falls, not an on-site pressure washing service (also excluded in day-21).
- Excluded — Enviro-Master of Milwaukee: national franchise cleaning/restocking service; pressure washing is an add-on line, not a local pressure-washing operator (also excluded in day-21).
- Excluded — Redline Exterior Cleaning (Wauwatosa pages, (877) 358-5047): national lead-gen/booking service ("Coverage in 50 States", "we book a crew"), toll-free-only number, no local operator.
- Excluded — Goose (goose.pm, Milwaukee): a platform that dispatches "vetted local contractors" — lead-gen/marketplace, not a local operator itself.
- Excluded — OneSource National: national multi-location facilities brand, no local Milwaukee operator phone verified on its own site.
- Excluded — JK Pressure Washing of Milwaukee, Diamond Pressure Washing (West Allis/Brookfield), Brew City Power Wash LLC, Spotless Pressure Washing (New Berlin), Mkeprowash: no verifiable own website with a public phone could be found (Google/aggregator listings only).
- Excluded — Jansen's Pressure Washing (Brookfield/New Berlin): only a LinkedIn page found; no own website with a verifiable public phone.
- Excluded — MKE Property Detailing & Pressure Washing ((414) 399-1595, LinkedIn only): its listed website address is malformed/unverifiable, so no own-site confirmation.

## ZIP note

- Target ZIP 53222 is Wauwatosa / west Milwaukee. No included business is based inside 53222 itself; the cell was filled with Milwaukee-area operators whose own materials state Milwaukee, Wauwatosa, or surrounding-area service covering 53222 — no expansion to a different target ZIP was needed, and the target ZIP was not changed.
- Service ZIPs in the inserts: ["53222"] for all six businesses. No additional service ZIPs were added: none of the six publishes a ZIP-by-ZIP service list naming other ZIPs (they state city/county-level service areas), so no ZIPs were invented.

## Files

- Batch table: day-75-wi-milwaukee-zip53222-pressure-washing.md (this file)
- Inserts: day-75-wi-milwaukee-zip53222-pressure-washing-inserts.json — 6 businesses + 6 listings
- Leads: day-75-wi-milwaukee-zip53222-pressure-washing-leads.json — 2 published emails (Property Prep LLC, Every Detail LLC), each taken from the business's own website; leads are a separate store and are never written into the businesses table
