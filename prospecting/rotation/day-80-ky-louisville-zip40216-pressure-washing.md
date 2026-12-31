# Day 80 — Kentucky | Louisville | ZIP 40216 | Pressure washing

Cell: KY / Louisville / 40216 (Shively area) / "Pressure washing" (exact label verified in ~/workspace/van-squad/js/data.js). 5 qualifying businesses found — no adjacent-ZIP expansion was needed for the count; all five serve Louisville city-wide (including 40216) from their own materials. Each was verified from its own website first (pressure/soft washing performed at customers' homes/properties in Louisville), then deduped against /tmp/vs80/db-names-phones.txt (name AND phone checked) and a grep of ~/workspace/van-squad/prospecting/rotation/*.md — no name or phone matches for any included business.

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| All in 1 Pressure Washing | (502) 627-0761 | Pressure washing | Louisville | http://allin1washing.com/services/commercial-pressure-washing/ | allin1washing@gmail.com — own site contact block (http://allin1washing.com/services/commercial-pressure-washing/) | High — own site: family-owned (twin brothers Chad and Cory Berger) exterior cleaning serving Louisville metro; soft washes roofs/siding and pressure washes driveways, sidewalks, decks, patios and fences at residential and commercial properties; phone (502) 627-0761 and email printed on the site | http://allin1washing.com/services/commercial-pressure-washing/ |
| HurriClean Pressure Washing & Sealing | (502) 664-1589 | Pressure washing | Louisville | https://hurricleanlouisville.com/ | None published on own site (quote form / phone only) | High — own site: Louisville pressure washing, soft washing and sealing for residential, commercial and multi-unit clients since 2005, performed at customers' properties (house washing, driveways, sidewalks); phone 502-664-1589 printed repeatedly on the site; own address on site: 14816 Taylorsville Rd, Fisherville, KY 40023 | https://hurricleanlouisville.com/ |
| Green Goose Exterior Cleaning Inc | (502) 386-5961 | Pressure washing | Louisville | https://www.greengoosecleaning.com/ | None published on own site (message form only) | High — own site: exterior cleaning and pressure washing company for Louisville, KY homes (house washing, pressure washing, roof and gutter cleaning at the customer's home); phone 502-386-5961 printed on the site as its primary number (a second 812 number also appears); Louisville address 11131 Remembrance Ln, Louisville, KY 40229 from its public listing / KY SOS record | https://www.greengoosecleaning.com/ |
| Squeegee Squad of Louisville, KY | (502) 576-1463 | Pressure washing | Louisville | https://squeegeesquad.com/louisville-ky/residential/pressure-soft-washing/ | None published on own site (quote form only) | Medium — own Louisville location page: pressure/soft washing for Louisville homeowners' siding, patios, driveways and decks at their homes, local phone 502-576-1463 and Louisville address 400 W Market St, Louisville, KY 40202 on the page; Medium because it is a franchise location (distinct name + phone from the Squeegee Squad locations already in the DB in other cities) | https://squeegeesquad.com/louisville-ky/residential/pressure-soft-washing/ |
| Derby Pressure Wash | (502) 966-2564 | Pressure washing | Louisville | http://www.dpwservices.com/ | None published on own site (call-for-quote only) | Medium — own site: Louisville company offering residential exterior house, driveway and deck cleaning and commercial cleaning performed at customers' properties, phone (502) 966-2564 on the site, Louisville address 901 Ulrich Ave, Louisville, KY 40219 from its public listing; Medium because the business also sells/services pressure-washing equipment, though its cleaning service is a stated, separate line | http://www.dpwservices.com/ |

service_zips notes: All in 1 = [40216] (no ZIP list published; Louisville-wide service stated, ~80-mile area); HurriClean = [40216, 40023] (target ZIP + its own stated Fisherville address ZIP); Green Goose = [40216, 40229] (target ZIP + its listed Louisville address ZIP); Squeegee Squad of Louisville, KY = [40216, 40202]; Derby Pressure Wash = [40216, 40219].

## Dedupe / exclusion notes

- **Prestige Exterior Services ((502) 663-1858)** — DUPLICATE, skipped: name and phone both present in /tmp/vs80/db-names-phones.txt.
- **Already in the live DB (from earlier Louisville cells, incl. tonight's Wave 1 ZIP 40208 cell):** Hydro Solutions Power And Soft Washing LLC ((502) 599-0987), HydroCleanerz ((502) 416-3276), Powell's Pressure Washing ((502) 888-7100), TLC Pressure Washing ((502) 645-5810), Longevity Power Wash ((502) 276-6309), EasyPro Property Services ((502) 732-6363), Island Exterior Services ((502) 676-8469), Louisville Housewash ((502) 777-8024), ShineBrite Solutions ((502) 799-5074) — all present by name and phone in the dedupe file; not re-included.
- **Freeman's Pressure Washing ((502) 314-9009, housewashky.com)** — EXCLUDED: its own site again returned HTTP 404 on fetch (same result as Day 26 and tonight's 40208 cell), so services/phone could not be confirmed from its own materials, despite its Louisville address near 40216 in public listings.
- **Eco Friendly Pressure Washing ((859) 721-1005)** — EXCLUDED: its own site returned a service-provider error page on fetch; not verified from its own materials, and its published number is an 859 area code.
- **Performance Pressure Washing ((502) 221-5093, performancepressurewashing.us)** — EXCLUDED: its own site again returned a service-provider error page on fetch (same exclusion as Day 26); not verified from its own materials.
- **Garrett's Pressure Washing ((502) 767-3236)** — EXCLUDED: public listings conflict on its phone and its base is split Louisville/Shelbyville; phone could not be reconciled from its own materials (same exclusion as earlier Louisville cells).
- **Derby City Pressure Washing LLC ((502) 830-9091)** — EXCLUDED: although its KY SOS / BBB records give a 40216 address (5609 Ree Dr, Louisville, KY 40216), no verifiable business website of its own was found, so mobile/on-site service could not be confirmed from its own materials.
- **Presley's Pressure Washing Services LLC** — EXCLUDED: Louisville 40216 headquarters on LinkedIn, but no verifiable public phone found.
- **Jackson Pressure Washing ((850) 661-2933)** — EXCLUDED: no own website found (listing only) and its published number is an 850 area code inconsistent with a Louisville operator.
- **Mid-South Pressure Washers ((502) 368-5500)** — EXCLUDED: no own service website verified; appears to be an equipment/contractor listing, not a confirmed mobile washing service.
- **Men In Kilts / Perfect Power Wash / Rolling Suds** — EXCLUDED: national franchises with toll-free-only contact numbers ((888) 292-1176 / (888) 860-9274 / national franchise system), no local Louisville number.
- **Advance Pressure Washing and Lawn Care ((812) 510-5335)** — EXCLUDED: based in Jeffersonville, IN, not Louisville.
- **Window Gang of Louisville ((502) 532-2843)** — NOT INCLUDED (held as reserve): franchise location page verified with a local number, but its stated address is Bardstown, KY 40004, and the cell already reached 5 with Louisville-based operators.

## Leads

1 published email collected (see matching -leads.json): All in 1 Pressure Washing (allin1washing@gmail.com, from its own website contact block). Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40216-pressure-washing-inserts.json — 5 businesses + 5 listings, exact coordinator shape.
- day-80-ky-louisville-zip40216-pressure-washing-leads.json — 1 lead.
