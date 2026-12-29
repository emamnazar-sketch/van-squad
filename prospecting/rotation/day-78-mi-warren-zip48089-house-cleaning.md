# Day 78 — Michigan × Warren × ZIP 48089 × House cleaning

- **Cell:** MI | Warren | 48089 | House cleaning (exact label)
- **Date:** 2026-12-29 (Day 78 run)
- **Expansion:** None needed — 7 qualifying businesses found serving Warren / 48089. No adjacent-ZIP expansion.
- **Dedupe:** Every candidate name AND phone checked against (a) `day78-dump-opening.json` (6,373 businesses) and (b) `grep -r` across all of `~/workspace/van-squad/prospecting/`, including tonight's earlier Day-78 Detroit cells. Duplicates found and excluded — see Excluded. Near-names checked and NOT duplicates: Maid Brigade of Oakland and Macomb Counties is a distinct local franchise/phone from Maid Brigade of Milwaukee/Indianapolis/Phoenix etc. in the DB; Two Maids of Clinton Township (586) 759-6990 is distinct from Two Maids of Rochester Hills, Livonia, Ann Arbor and other locations in the DB; Molly Maid of Macomb is distinct from Molly Maid of Troy, Lansing, Ann Arbor and other locations in the DB.
- **Phone rule:** All phones are Michigan local numbers — (248), (586); none is toll-free-only.
- **Mobile/on-site:** House cleaning is performed inside the customer's home; each business's own materials (or, for the two Medium grades, a corroborating public listing) confirm residential home cleaning in Warren.
- **service_zips:** No business below publishes a ZIP-code service list (they publish city/county lists), so service_zips = ["48089"] for every insert — no ZIPs were invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Broom Hilda's Cleaning Service | (248) 547-4525 | House cleaning | Warren | https://broomhildascleaning.net/warren | bhildacleaning@gmail.com — https://broomhildascleaning.net/warren (own site footer) | High — own Warren page: "House Cleaning Services in Warren, Michigan," recurring/deep/apartment/move cleaning for Warren homeowners, "Do you serve all of Warren? Yes," phone and email printed on the page | https://broomhildascleaning.net/warren |
| Maid Brigade of Oakland and Macomb Counties | (586) 286-6074 | House cleaning | Warren | https://oakland-macomb-county.maidbrigade.com/ | — none published on its own site that could be verified | High — own site: house cleaning in customers' homes, published service-area list includes Warren, phone (586)286-6074 printed on the site, local Clinton Township franchise | https://oakland-macomb-county.maidbrigade.com/ |
| D.O.L.L.S. Cleaning | (586) 981-0814 | House cleaning | Warren | https://dollscleaning.com/recurring-cleaning-services-in-macomb-county-mi/ | contact@dollscleaning.com — https://dollscleaning.com/recurring-cleaning-services-in-macomb-county-mi/ (own site contact block) | High — own site: recurring house cleaning in Macomb County homes, published coverage list includes Warren, phone (586) 981-0814 and main-office email printed on the page | https://dollscleaning.com/recurring-cleaning-services-in-macomb-county-mi/ |
| Two Maids of Clinton Township | (586) 759-6990 | House cleaning | Warren | http://twomaidscleaning.com/clinton-township | — none published on its own site that could be verified | High — own Clinton Township location site: residential maid/house cleaning, its locations page lists Warren among the areas this office serves, phone (586) 759-6990 printed on the site | http://twomaidscleaning.com/clinton-township |
| Clean Sweep Services LLC | (586) 500-5255 | House cleaning | Warren | https://bestcleansweep.com/services/residential-cleaning/ | contact@bestcleansweep.com — https://bestcleansweep.com/services/residential-cleaning/ (own site contact block) | High — own site: "Clean Sweep provides residential cleaning services throughout Macomb County, including … Warren," recurring/deep/move-in-out cleaning in homes, phone and email printed on the page | https://bestcleansweep.com/services/residential-cleaning/ |
| Molly Maid of Macomb | (586) 412-7207 | House cleaning | Warren |  | — none published that could be verified | Medium — BBB profile for Molly Maid of Macomb, LLC (Clinton Twp, in business since 2002) prints phone (586) 412-7207, and Molly Maid's own Warren, MI page confirms house cleaning in Warren homes by the locally owned franchise; graded Medium because no verifiable location-page URL/phone print was fetched from mollymaid.com in this run, so website left blank rather than guessed | https://www.bbb.org/us/mi/clinton-twp/profile/house-cleaning/molly-maid-of-macomb-llc-0372-49002151 |
| Final Touch Housekeeping | (586) 792-1441 | House cleaning | Warren | http://finaltouchhousekeepinginc.com/ | — none published that could be verified | Medium — Google listing and BBB profile agree on phone (586) 792-1441 and Clinton Township address, and Expertise's Warren list states it provides residential cleaning throughout Warren; graded Medium because its own website returned a hosting onboarding page when fetched in this run | http://finaltouchhousekeepinginc.com/ (website listing); https://www.bbb.org/us/mi/clinton-township/profile/house-cleaning/final-touch-housekeeping-0372-36013854 (phone) |

## Email leads

Published emails only, from the business's own website — kept separate, never on profiles:

| Business | Email | Source URL |
|---|---|---|
| Broom Hilda's Cleaning Service | bhildacleaning@gmail.com | https://broomhildascleaning.net/warren |
| D.O.L.L.S. Cleaning | contact@dollscleaning.com | https://dollscleaning.com/recurring-cleaning-services-in-macomb-county-mi/ |
| Clean Sweep Services LLC | contact@bestcleansweep.com | https://bestcleansweep.com/services/residential-cleaning/ |

3 leads — see `day-78-mi-warren-zip48089-house-cleaning-leads.json`.

## Excluded

- **Metro Maids** (Warren, (586) 983-8100, metromaidsmi.com) — DUPLICATE by name: "Metro Maids" is already in the live DB (`day78-dump-opening.json`, Boston operator, phone (617) 379-0039, ZIP 02118). Same-name rule = skip, noted here.
- **Dawn to Dusk Cleaning Service** ((586) 932-4090, dawntoduskcleaning.com) — DUPLICATE by phone (and near-identical name "Dawn to Dusk Cleaning Services"): already in the live DB from the Day-24 Troy cell, service_zips ["48084"], and in `day-24-mi-troy-zip48084-house-cleaning-leads.json`. Skipped.
- **A Clean House by Suzann LLC** ((586) 277-1123, acleanhousebysuzann.com) — DUPLICATE by name+phone in tonight's earlier Day-78 cell: already in `day-78-mi-detroit-zip48214-house-cleaning-inserts.json`. Skipped for this cell.
- **BloomBrite Cleaning** ((947) 465-4217) — already in the live DB as "BloomBrite Cleaning" with the same phone (service_zips include 48084/48083/48085/48098). Skipped.
- **Eastside Cleaning Group** (Warren, (586) 757-1440) — own site shows commercial cleaning (retail/mall/hospital, parking-garage, snow) in Detroit, not residential house cleaning in Warren homes; excluded.
- **SparklePro Cleaning / Homesheen / Uniform Cleaning Service** — national/lead-style operations with toll-free or out-of-area call numbers ((877)/(856)/(517)/(954)) and no verifiable local Warren operator phone; excluded by the toll-free-only / national call-center rule.
- **Prit T Clean** (Warren) — no verifiable public phone found on its own site or listings; excluded.
- **Steadfast Home & Business Services, All Restoration Cleaning Services, Done Right Maid Services / Prestige Carpet, Royal Extreme Clean, Magic Cleaning Services** — janitorial/restoration/carpet/air-duct focus or no own materials confirming residential house cleaning in Warren; excluded.
- **Homeaglow / Angi / Expertise lead-gen listings** — national marketplaces with no local operator; used only as discovery pointers, never as sources.

## Files

- `day-78-mi-warren-zip48089-house-cleaning.md` (this file)
- `day-78-mi-warren-zip48089-house-cleaning-inserts.json` — 7 businesses + 7 listings, validated with `python3 -m json.tool`
- `day-78-mi-warren-zip48089-house-cleaning-leads.json` — 3 leads, validated with `python3 -m json.tool`

No database inserts were made; no files outside this cell's batch files were edited.
