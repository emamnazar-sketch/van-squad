# Day 81 — Tennessee | Memphis | ZIP 38122 | Pressure washing

Cell: TN / Memphis / 38122 / "Pressure washing" (exact label verified in ~/workspace/van-squad/js/data.js). Date: 2027-01-01. 5 qualifying businesses found. One business (Memphis Clean Windows) is based in 38122 itself (3824 Faxon Ave); the other four are Memphis-based operators whose own materials confirm they perform pressure washing at customers' homes/properties across Memphis, including the 38122 area — no adjacent-ZIP expansion was needed for the count, and each included business's own stated ZIP (where published) is noted in service_zips. Each was checked from its own website first, then deduped against /tmp/vs81/db-names-phones.txt (name AND phone) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone matches in the live DB for any included business (see dedupe notes for two names that appear in an earlier prospecting file only as exclusions for a different category).

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Southern Power Wash | (901) 482-7031 | Pressure washing | Memphis | https://www.southernpowerwashtn.com/ | None published on own site (phone / quote contact only) | High — own site: Memphis pressure & soft washing company specialising in deck/fence, house, roof and concrete washing at customers' homes, towns-served list includes Memphis and East Memphis, phone 901-482-7031 and own address 263 Tilton St, Memphis, TN 38111 printed on the site | https://www.southernpowerwashtn.com/ |
| 901 Clean Sweep Pressure Washing | (901) 647-3011 | Pressure washing | Memphis | https://901cleansweep.com/ | 901cleansweep@gmail.com — own site footer contact block (https://901cleansweep.com/) | High — own site: Memphis family-owned since 2002 (Andy & Jennifer Messer), pressure washing of driveways, siding, roofs and decks at residential and commercial properties across Memphis, "Business: 901 Clean Sweep Pressure Washing" and phone 901-647-3011 on the site, Google listing address 5105 Rich Rd, Memphis | https://901cleansweep.com/ |
| Squeaky Clean of Memphis | (901) 830-6434 | Pressure washing | Memphis | https://www.squeakycleanofmemphis.com/ | squeakycleanofmemphis@gmail.com — own site contact block (https://www.squeakycleanofmemphis.com/) | High — own site: "locally owned Memphis crew — not a franchise call center", pressure/soft washing, house washing, driveway and pool-deck cleaning at homes and businesses across Greater Memphis, phone (901) 830-6434 and email on the site | https://www.squeakycleanofmemphis.com/ |
| Mid South Pressure Wash | (901) 826-3994 | Pressure washing | Memphis | https://midsouthpressurewash.com/ | austin@midsouthpressurewash.com — own site contact block (https://midsouthpressurewash.com/) | High — own site: premier exterior cleaning company in Memphis/Mid-South for commercial and residential locations (building exteriors, sidewalks, house washing), licensed/insured, phone 901-826-3994, email and own address 2067 Black Oak Dr, Memphis, TN 38119 on the site | https://midsouthpressurewash.com/ |
| Memphis Clean Windows | (901) 619-2124 | Pressure washing | Memphis | https://memphiscleanwindows.com | None verified published (own site sits behind a robot challenge; no email taken from any other source) | Medium — based IN the target ZIP: Google Business listing and Houzz profile give 3824 Faxon Ave, Memphis, TN 38122, phone (901) 619-2124, locally owned (founded 2018), and state it "provides residential Window Cleaning, Gutter Cleaning, and Pressure Washing" at customers' homes across Memphis/Shelby County; its own website could not be read directly (robot challenge), hence Medium | https://memphiscleanwindows.com + Google Business / Houzz listing (phone, address, pressure-washing service) |

service_zips notes: Southern Power Wash = [38122, 38111] (target ZIP + its own stated Memphis address ZIP); 901 Clean Sweep Pressure Washing = [38122] (no ZIP list published; Memphis-wide service stated); Squeaky Clean of Memphis = [38122] (no ZIP list published; Greater Memphis service stated); Mid South Pressure Wash = [38122, 38119] (target ZIP + its own stated Memphis address ZIP); Memphis Clean Windows = [38122] (its own address is in 38122).

## Dedupe / exclusion notes

- **No duplicates in the live DB:** none of the 5 included names or phones appears in /tmp/vs81/db-names-phones.txt. The DB does contain a different "Southern Power Washing" ((404) 845-6228, Atlanta) — a different business, not a match.
- **Not duplicates — prior mention only:** Southern Power Wash ((901) 482-7031) and Memphis Clean Windows ((901) 619-2124) appear in day-27-tn-memphis-zip38117-house-cleaning.md only in its exclusion list for the *house cleaning* category (they are pressure-washing/window specialists, not house cleaners); neither was ever inserted, so both are new for this category.
- **Powerhouse Pressure Washing and Lawn Care ((901) 502-7658, 695 Goodwyn St, Memphis, TN 38111, ppw901.com)** — EXCLUDED: its own website returned no readable text on fetch, so on-site service and phone could not be confirmed from its own materials.
- **Trident Pressure LLC ((901) 831-2800)** — EXCLUDED: based in Lakeland, TN (9190 Old Brownsville Rd, Lakeland, TN 38002 on its own site), not Memphis, though it serves Memphis.
- **Squeegee Squad of Memphis ((901) 205-9999, 38120)** — EXCLUDED: national franchise chain (many other cities' Squeegee Squad locations are already in the DB); skipped in favour of local Memphis operators.
- **Rhodes Pressure Washing ((901) 288-7836)** — EXCLUDED: listed as Olive Branch, MS-based in current rankings and its own-site/phone details could not be reconciled from its own materials.
- **Southeast Power Wash, LLC ((901) 231-9355)** — EXCLUDED: Cordova, TN address and conflicting websites (southeastpowerwash.com vs southeast-exteriors.com) — identity/site could not be reconciled cleanly.
- **Pro Exteriors Pressure Washing and Services ((901) 800-7625)** — EXCLUDED: based in Bartlett, TN, not Memphis.
- **Pressure World (2585 Lamar Ave, Memphis)** — EXCLUDED: storefront hand car wash / auto detailing, not on-site pressure washing.
- **Memphis Pressure Washing ((901) 713-4290)** — EXCLUDED: no verifiable own website found (listing only).

## Leads

3 published emails collected (see matching -leads.json): 901 Clean Sweep Pressure Washing (901cleansweep@gmail.com, own site), Squeaky Clean of Memphis (squeakycleanofmemphis@gmail.com, own site), Mid South Pressure Wash (austin@midsouthpressurewash.com, own site). Emails are leads only — never written to business profiles.

## Files

- day-81-tn-memphis-zip38122-pressure-washing-inserts.json — 5 businesses + 5 listings, exact coordinator shape.
- day-81-tn-memphis-zip38122-pressure-washing-leads.json — 3 leads.
