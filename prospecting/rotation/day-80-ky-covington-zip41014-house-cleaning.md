# Day 80 — Kentucky | Covington | ZIP 41014 | House cleaning

Cell: KY / Covington / 41014 / "House cleaning". All businesses are Kentucky / Northern Kentucky operators serving Covington — no Cincinnati, OH-only operator was included. No adjacent-ZIP expansion was needed: 5 qualifying businesses found. Every business was checked from its own website first, then public listings, and deduped against /tmp/vs80/db-names-phones.txt (live DB + tonight's earlier inserts) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone match for any included business. No business below publishes a ZIP list, so service_zips = ["41014"] only; city/county service areas were not converted into ZIPs.

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Merry Maids of Covington | (859) 376-1753 | House cleaning | Covington | https://merrymaids.com/home-cleaners-covington-ky | None published in readable form | Medium — independently owned franchise; own Covington page: recurring/one-time/deep/move-in-out cleaning at Covington homes, service area "Covington", address 4329 Winston Avenue, Covington, KY 41015 and phone 859.376.1753 on the page. Medium because its Google listing shows a different number, (859) 328-1654 — own-site number used per brief | https://merrymaids.com/home-cleaners-covington-ky |
| Tailored Home Solutions | (859) 363-5546 | House cleaning | Covington | https://tailoredhomesolutions.net/ | consult@tailoredhomesolutions.net — own site contact block (also support@tailoredhomesolutions.net for existing clients) | High — local family-owned Fort Thomas, KY company; own site: recurring/deep/move house cleaning at customers' homes, Kentucky service area explicitly lists Covington, address 880 Alexandria Pike Unit 105, Fort Thomas, KY 41075 and phone (859) 363-5546 on the site | https://tailoredhomesolutions.net/ |
| Molly Maid of Northern Kentucky and Southeast Cincinnati | (859) 449-7159 | House cleaning | Covington | https://www.mollymaid.com/locations/northern-kentucky-southeast-cincinnati/?cid=LSTL_MLY000192 | None published in readable form | Medium — locally owned Fort Mitchell, KY franchise (2220 Grandview Dr Suite 115, Fort Mitchell, KY 41017); its own Neighborly location pages list Covington and Latonia in "Areas We Serve" and describe weekly/one-off house cleaning at homes, phone (859) 449-7159 consistent across Google/Birdeye/BBB. Medium because its own mollymaid.com page could not be fetched directly in this run — verification rests on its indexed own location pages plus listings | https://www.mollymaid.com/locations/northern-kentucky-southeast-cincinnati/?cid=LSTL_MLY000192 |
| Regal Maid | (859) 781-3300 | House cleaning | Covington | http://www.regalmaid.com/ | None — only a masked address appears in third-party lists, never guessed | Medium — family-owned Southgate, KY business since 1986; own site: regular-interval housekeeping, "we send two uniformed ladies to your home" with own equipment, serving Northern Kentucky & Cincinnati (Kenton County, which includes Covington). Medium because the phone comes from its Google listing / local press — the fetched own-site homepage publishes no phone | http://www.regalmaid.com/ |
| Disinfecting For You, Inc. | (859) 360-3910 | House cleaning | Covington | https://disinfectingforyou.wixstudio.com/disinfectingforyou | None published in readable form | Medium — woman-owned Park Hills, KY company (1522 Dixie Highway, Park Hills, KY 41011, immediately adjacent to Covington); own site: full-service residential cleaning (dusting, floors, kitchen, bathroom, bedroom) in Northern Kentucky / Tri-State, phone 859-360-3910 on the site. Medium because its own site names Northern Kentucky rather than Covington specifically | https://disinfectingforyou.wixstudio.com/disinfectingforyou |

## Dedupe skips

- **The Cleaning Authority - Northern Kentucky ((859) 903-5712)** — SKIP, duplicate: already in live DB (Day 26 Florence cell); its own service-ZIP list already includes 41014.
- **MaidPro Florence ((859) 282-6474)**, **Clean and Dusted ((859) 443-0941)**, **Big Blue Cleaning Crew ((859) 216-2114)**, **DustBusters Home Services ((859) 816-1386)** — SKIP, duplicates: already in live DB.
- **ecomaids of East Cincinnati-Fort Mitchell-Florence ((513) 506-2529)** — SKIP, duplicate by phone: already included in the Day 26 Florence cell in prospecting/DB; also branded from the Ohio side.

## Exclusions

- **Two Maids (Covington page, (859) 618-6718)** — EXCLUDED: the location behind that page is a Cincinnati, OH operator (6471 Cheviot Road, Cincinnati, OH) — fails the Kentucky-operator rule for this cell.
- **Braxton Cleaning Solutions ((859) 525-7575, Erlanger, KY)** — EXCLUDED for this category: own site is a carpet / floor / air-duct cleaning specialist; general house cleaning is not its confirmed service.
- **Jensen Cleaning Services ((859) 640-8931, Covington)** — EXCLUDED: LinkedIn page only, no own website confirming residential house cleaning from its own materials.
- **Mindfully Clean ((859) 307-2402, Covington)** — EXCLUDED: Facebook page only, no own website confirming house cleaning from its own materials.
- **City Wide Facility Solutions ((859) 331-6500, Covington)** — EXCLUDED: commercial facility / janitorial services, not residential house cleaning.
- **Kings of Clean ((513) 806-9077)**, **Coslett's Carpet & Upholstery Cleaning ((859) 431-1530)** — EXCLUDED: exterior / carpet-only specialties, not general house cleaning.
- **Squeaky Clean ((859) 818-2757, Florence)** — EXCLUDED: own site publishes no phone and no Covington service confirmation (already excluded on the same grounds in the Day 26 Florence cell).
- **Homeaglow / Thumbtack / Angi marketplace listings** — EXCLUDED as sources: national lead-gen platforms, no local operator.

## Leads

1 published email collected (see matching -leads.json): Tailored Home Solutions — consult@tailoredhomesolutions.net, from its own site. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-covington-zip41014-house-cleaning-inserts.json — 5 businesses + 5 listings, validated with python3 -m json.tool
- day-80-ky-covington-zip41014-house-cleaning-leads.json — 1 lead, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
