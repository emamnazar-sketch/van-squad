# Day 61 — Wyoming, Evanston, ZIP 82930, House cleaning

Cell: WY | Evanston | 82930 | House cleaning (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: NOT used — Evanston is a small market; only 1 business qualified in 82930 and no adjacent-ZIP expansion was padded in. Honest thin count reported.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Ofelia's Cleaning Service | (307) 677-0689 | House cleaning | Evanston | https://ofeliacleaning.com/ | ofeliascleaningservice@gmail.com — https://ofeliacleaning.com/contact-us/ | High — own homepage headline "Precision Commercial & Residential Cleaning in Southwest Wyoming" with a dedicated Residential Cleaning section (regular house cleaning, deep cleaning, move-in/move-out); own contact page gives 700 Main St STE D, Evanston WY 82930, office 307-677-1453 and owner cell 307-677-0689 (the number used here, also the Google listing number) | Business's own website (homepage + contact page); Google Business listing | No match in prospecting files or live DB for name or either phone — see Dedupe |

## Service ZIPs note
- Target ZIP 82930 is the only service_zip: the business's own site names service towns (Evanston, Kemmerer, and Uintas, WY; Park City, Garden City, Coalville, Kamas, Tollgate Canyons, and Heber, UT) but publishes no ZIP-coded service-area list, so no ZIPs were invented from town names.

## Dedupe-skipped
- None. Grepped ~/workspace/van-squad/prospecting/ for "Ofelia", "677-0689", "677-1453", "708-3629", and "789-3878": no matches for this Wyoming business (earlier "Evanston" hits in prospecting are Evanston, IL — a different city/state). Live DB check via vs_rest.py: `businesses?select=name,phone&name=ilike.%Ofelia%` returned [] and `phone=ilike.%677-0689%` returned [].

## Excluded
- Dustbusters ((307) 789-3878, 108 Meadow Dr, Evanston) — EXCLUDED: its listed website dustbustersinc.com resolves to EnviroTech Services (road dust control, de-icing, soil stabilization for public works/industrial clients) — not residential house cleaning; no own materials confirming house cleaning.
- Hygienic clean ((307) 708-3629, 479 Miller Ave, Evanston) — EXCLUDED: appears only in listing data with no website or own materials found, so residential house cleaning could not be confirmed from the business's own materials.
- Chet's Carpet Cleaning ((307) 789-5356, Evanston) — EXCLUDED on category fit: carpet/upholstery cleaning and flood service, not general house cleaning.
- Bear River Carpet Care ((307) 679-6985, Evanston) — EXCLUDED on category fit: carpet care only, not general house cleaning.
- Real Kleen Janitorial Supply & Service ((307) 789-5243, Evanston) — EXCLUDED: janitorial supply / commercial janitorial, not residential house cleaning.
- Modern Cleaners ((307) 444-5637, Evanston) — EXCLUDED: dry cleaner / laundromat, not house cleaning.
- GillTeq ((866) 447-2496, Evanston listing) — EXCLUDED: national/toll-free listing, tools/equipment positioning, no local residential house-cleaning confirmation from own materials.
- Walmart Home Services (Evanston) — EXCLUDED: national chain / lead-gen, no local operator.
- Olivia's Cleaning Service (Square booking page found in search) — EXCLUDED: booking page lists residential cleans but publishes no phone and no Evanston, WY location could be verified — fails the verifiable public phone + city requirement.
- Hansen Services ((307) 679-7837, Evanston) — EXCLUDED on category fit: property management/maintenance and handyman, not house cleaning.

Count: 1 business, 1 listing, 1 published-email lead (see -leads.json). Thin cell — Evanston, WY (82930) has very few residential house-cleaning operators with verifiable public phones and own-material confirmation; the count was not padded.
