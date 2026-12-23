# Day 72 — Missouri / St. Louis / ZIP 63131 / House cleaning

Cell: MO | St. Louis | 63131 | "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-23
Status: PREPARED, NOT INSERTED
Area note: 63131 is Town and Country / Des Peres in West St. Louis County. Every included business confirms service to Town and Country and/or Des Peres from its own materials — no expansion to an adjacent ZIP was needed.

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Dazey House Cleaning | (314) 898-3524 | House cleaning | St. Louis | https://dazeyhousecleaning.com/ | None published found | High — own site is premium eco-friendly house cleaning for West St. Louis County, prints (314) 898-3524, and its own Areas Served list includes both Des Peres and Town & Country | Own website https://dazeyhousecleaning.com/ ; Google listing (Manchester, MO, same phone) |
| Dash Maids | (314) 450-7207 | House cleaning | St. Louis | https://dashmaids.com/ | info@dashmaids.com — https://dashmaids.com/ | High — own site offers House Cleaning, prints 314-450-7207 and info@dashmaids.com, and its own service-areas list includes Town And Country; locally owned St. Louis company founded 2017 (owner Scott Heaton on site). Previously only excluded from other cells on city-scope grounds, never included anywhere | Own website https://dashmaids.com/ |
| Extra Step Cleaning | (314) 365-3650 | House cleaning | St. Louis | http://www.extrastepcleaning.com/ | None published as an address found (own FAQ says "e-mail us" via form only, so no address was recorded) | High — own site custom-tailors house cleaning ("when we come to your home"), and its own FAQ service list includes Des Peres and Town and Country in West County and prints "call us at (314) 365-3650" | Own website http://www.extrastepcleaning.com/ and its own FAQ page https://www.extrastepcleaning.com/answers-to-frequently-asked-questions/ ; Google listing (14764 Manchester Rd, Ballwin, same phone) |
| Clean Town & Country | (314) 888-5325 | House cleaning | St. Louis | https://www.cleantownandcountry.com/service-areas/town-and-country-63131 | hello@cleantownandcountry.com — https://www.cleantownandcountry.com/service-areas/town-and-country-63131 | Medium — own site has a dedicated "Premium Service Area • ZIP 63131" Town and Country house-cleaning page printing (314) 888-5325 and hello@cleantownandcountry.com and naming Mason Valley/Thornhill/Mason Ridge; Medium because the wider site also claims a Fairview Heights, IL home base, so its local-operator footprint is less clear than the others | Own website https://www.cleantownandcountry.com/service-areas/town-and-country-63131 |
| Trusty Maid Service | (314) 576-5400 | House cleaning | St. Louis | https://www.trustworthyservices.net/ | None published found | Medium — own site: "Trusty Maid Service — A Comfortable Choice for West County Maid Service… Over a Decade of Maid Service to West County… 314-576-5400," BBB A+ per its own site; Google listing (as Trusty Maid Service of Chesterfield, 14340 S Outer Forty Rd — the Town and Country/Chesterfield corridor) agrees on phone. Medium because its own site does not name Town and Country/63131 explicitly | Own website https://www.trustworthyservices.net/ ; Google listing |

## Dedupe

- Every candidate name AND phone was grepped against ALL files in ~/workspace/van-squad/prospecting/ AND against ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (live DB dump, 5,985 rows).
- No included business matches by name or phone in either source.
- Near-checks: Dash Maids and Clean Town & Country appear in prior Day-18 St. Louis files only as EXCLUSIONS for other cells (63119 city scope; 63128 no South County service) — neither was ever included/inserted, and both explicitly serve Town and Country, this cell's area. The phone string "888-5325" in an old dump file is a UUID substring, not a phone record.
- Prior St. Louis house-cleaning businesses already in the directory (Better Life Home Cleaning, Cleaning Concepts Maid Service, Ezer Home Solutions, Two Ladies & A Bucket, Elsa's Cleaning Company, Olivia's Cleaning Services, St. Louis Cleaning Team, etc.) were not re-added; Two Ladies & A Bucket, which does serve Town & Country, is already in the directory and was skipped as a duplicate.

## Excluded

- Molly Maid, Merry Maids, MaidPro (incl. West County/Mid-County), The Maids in St. Louis, The Cleaning Authority — national franchises, excluded per brief.
- Homeaglow, Angi, Thumbtack, HomeAdvisor — lead-gen platforms, no single local operator.
- Two Ladies & A Bucket ((314) 229-1736) — serves Town & Country but already in the directory (Day-18 63119 cell); duplicate, skipped.
- Scrubby Dutch Cleaning ((314) 849-4666 / (636) 926-0555) — own site prints two different business phones; no single verifiable phone, not included rather than guessed (same finding as Day-18).
- Clarity Cleaning LLC (424 S Woods Mill Rd, Town and Country; (314) 282-5263) — Google listing only, no business-owned website/materials found to confirm house cleaning from its own materials.
- All About Cleaning Inc (Kirkwood; (314) 822-3851) — own site is a family-owned Kirkwood cleaner serving the St. Louis metro generally, but it does not name Town and Country, Des Peres, or 63131 in its own materials; left out in favor of businesses that confirm this cell explicitly.
- L and J Services LLC (Creve Coeur; (314) 949-3026) — cleaning service listing only; residential house cleaning for this cell could not be confirmed from its own materials.
- Window Crew / The Window Man, Power Wash Kings, Grateful Pressure Wash, Hydro-Clean — window/exterior cleaning only, not house cleaning.

## ZIP note

Target ZIP 63131 (Town and Country / Des Peres) yielded 5 qualifying businesses, above the 3-business floor, so no expansion to an adjacent ZIP was triggered. None of the five publishes a ZIP-code service list on its own site (they publish community names; Clean Town & Country's page is itself the 63131 page), so service_zips is ["63131"] for all entries — no ZIPs were invented.

## Count

- Qualifying businesses prepared: 5 (3 High, 2 Medium)
- Listings: 5
- Email leads: 2 (Dash Maids — info@dashmaids.com; Clean Town & Country — hello@cleantownandcountry.com, each from the business's own website)
- Files: day-72-mo-st-louis-zip63131-house-cleaning.md, -inserts.json (5 businesses + 5 listings), -leads.json (2 entries)
- Status: PREPARED, NOT INSERTED
