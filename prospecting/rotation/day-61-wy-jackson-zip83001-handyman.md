# Day 61 — Wyoming, Jackson, ZIP 83001, Handyman

Cell: WY | Jackson | 83001 | Handyman (exact label verified in js/data.js)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: Partial — 2 businesses are Jackson/83001-serving from their own sites; a third, TAUT Wood, is based in adjacent Jackson ZIP 83002 (address published on its own site) and states it serves Jackson / Jackson Hole, so it is included with service_zips ["83001","83002"] and noted here. Jackson is a small market — only 3 businesses met all gates.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Jackson Hole Helpers | (307) 413-5995 | Handyman | Jackson | https://www.jhhelpers.com/ | none found | High — own site offers "Fix'em Up" help for general everyday household problems, installation and in-home help in Jackson, and publishes phone (307) 413-5995 repeatedly; Google listing primary category is Handyman, address 625 Deer Dr, Jackson, WY | Own website https://www.jhhelpers.com/ ; Google listing | No match in prospecting grep or live DB for name/phone |
| TAUT Wood | (720) 207-7557 | Handyman | Jackson | http://tautwood.com/ | contact@tautwood.com — http://tautwood.com/ | High — own site says it built its name as a carpentry, painting and handyman company serving Jackson, Wyoming and the surrounding Jackson Hole area, with everyday home repairs, and publishes phone (720) 207-7557 and email; address on site is Jackson, WY 83002 | Own website http://tautwood.com/ ; Google listing (1070 Maple Way, Jackson, primary category Handyman, same phone) | No match in prospecting grep or live DB; based in adjacent 83002 — see expansion note |
| Silver Handyman & Property Services | (484) 319-3821 | Handyman | Jackson | https://www.jacksonsilverproperties.com/ | btsilveri@gmail.com — https://www.jacksonsilverproperties.com/ | High — own site is titled Handyman Services & Property Care in Jackson Hole, lists drywall, faucet, trim, mounting, door and other small home repairs in Jackson homes, says "Serving Jackson, Wilson, Teton Village & the valley", and publishes phone (484) 319-3821 and email | Own website https://www.jacksonsilverproperties.com/ | No match in prospecting grep or live DB for name/phone |

## Service ZIPs note
- Jackson Hole Helpers: no numeric service-area ZIP list published beyond Jackson, so service_zips = ["83001"] only.
- TAUT Wood: own site address is Jackson, WY 83002 and it states serving Jackson / Jackson Hole, so service_zips = ["83001","83002"].
- Silver Handyman & Property Services: site names Jackson, Wilson and Teton Village in words, with no numeric ZIP list, so service_zips = ["83001"] only — no ZIPs invented.

## Dedupe-skipped
- None. Grepped all files under ~/workspace/van-squad/prospecting/ for each included name and phone (Jackson Hole Helpers / JH Helpers, 413-5995, TAUT Wood, 207-7557, Silver Handyman, 319-3821): no matches. Live DB checks (vs_rest.py) for Jackson/TAUT/Silver Handyman/Helpers names and for phones 413-5995 and 319-3821 returned no matching Jackson, WY businesses (Jackson-named hits were Jackson, MS / Jacksonville, FL businesses with different phones).

## Excluded
- Nicolas Handyman ((307) 690-9220, 555 Pine Dr, Jackson) — EXCLUDED: no business website found; phone appears only in a listing aggregator, so handyman service at customers' homes could not be confirmed from the business's own materials.
- Teton Inspection Services LLC ((307) 314-3399, Jackson, WY 83001, https://tetoninspections.com/home-renovation) — EXCLUDED: primary business is home inspection / renovation contracting; its own site mentions handyman repair services only as a secondary complement to renovation, not a general handyman/small-job offer.
- Ace Handyman Services Idaho Falls — EXCLUDED: Idaho Falls-based franchise location, not a Jackson local operator; Jackson Hole mentioned only as a seasonal service mention on its blog.
- Handy Plumbing / Veterans Plumbing, Jackson — EXCLUDED: plumbing specialists, not general handyman.
- Sourcetech Services Inc, Jackson — EXCLUDED: home-improvement products/services headquarters description on listing, no confirmed local handyman/small-job offer from own materials.
- Christensen Stucco & Exteriors — EXCLUDED: Utah-based exterior contractor travelling to Jackson Hole, specialist stucco/siding/windows, not a local handyman.

Count: 3 businesses, 3 listings, 2 published-email leads.
Thin note: Jackson, WY is a very small, high-end market — most property care is bundled into large caretaking/property-management firms and general contractors that fail the handyman gate. Only 3 local operators publish a verifiable phone and confirm handyman/small-job work at homes from their own materials.
