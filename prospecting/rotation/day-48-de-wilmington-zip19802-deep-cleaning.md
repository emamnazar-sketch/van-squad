# Day 48 — DE | Wilmington | ZIP 19802 | Deep cleaning

Cell: State=DE, City=Wilmington, ZIP=19802, Category="Deep cleaning" (exact label verified in ~/workspace/van-squad/js/data.js).
Date researched: 2026-11-29 (Day 48).
Expansion note: EXPANDED beyond 19802, as permitted. 19802 itself yielded no new qualifying business — the three Wilmington operators with explicit deep cleaning already in the directory from Wave 1 (Bruna's Cleaning Service, Sunshine Cleaning of Delaware, Partners & Grime Cleaning Services) were NOT re-added. The 3 businesses below are Wilmington-area operators reached via adjacent Wilmington ZIPs / the wider Wilmington service area: Onyx Cleaning Service is itself located in adjacent ZIP 19805 (113 Walls Ave, Wilmington) and explicitly serves Wilmington homes; H&G Pristine Cleaning Services (New Castle, DE) and Delaware Shine Cleaning Services serve the Delaware / New Castle County area that includes Wilmington. Both of those are graded Medium for that reason (see reasons). service_zips = ["19802"] for H&G and Delaware Shine (no ZIP list is published by either; none invented); Onyx = ["19802","19805"] (target ZIP plus its own published Wilmington address ZIP).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Onyx Cleaning Service | (302) 239-5768 | Deep cleaning | Wilmington | https://www.cleanwithonyx.com/ | Igor@CleanWithOnyx.com — https://www.cleanwithonyx.com/residential-cleaning (own site contact block) | High — own site: "residential cleaning services in Wilmington, Delaware", "From maid services to deep cleaning", "we also specialize in deep cleans to clean every nook and cranny in the house", booking "in Wilmington and New Castle County"; own site publishes its Wilmington address (113 Walls Ave, Wilmington, DE 19805), phone 302-239-5768 and email | Own website (residential-cleaning page) | No name/phone match in day-48-dedupe-baseline.json or prospecting/ grep (baseline "Onyx Auto Detailing", Louisville KY, (502) 797-6021 is a different business) |
| H&G Pristine Cleaning Services | (302) 533-8247 | Deep cleaning | Wilmington | https://hgpristinecleaning.wixsite.com/delaware | hgpristinecleaning@gmail.com — https://hgpristinecleaning.wixsite.com/delaware (own site) | Medium — own site: Residential Cleaning packages "tailored to homes, apartments" plus deep-cleaning services, "Proudly Serving The Delaware Area!", phone 302.533.8247 and email printed on own site; graded Medium because the own site names only the Delaware area (not Wilmington word-for-word) and the business is New Castle-based | Own website | No exact name/phone match in baseline or prospecting/ grep. Note: this business was excluded from the Day-48 19801 House cleaning cell for the same Wilmington-not-named caveat; it is included here at Medium under this cell's adjacent-area expansion, with the caveat stated plainly |
| Delaware Shine Cleaning Services | (475) 339-3902 | Deep cleaning | Wilmington | https://www.delmarvashine.com/ | info@delmarvashine.com — https://www.delmarvashine.com/ (own site) | Medium — own site (branded "Delmarva Shine", titled "Delaware Shine Cleaning Services \| New Castle County Residential Cleaning"): explicit "Deep Clean $320-$560 — A seasonal refresh for every corner of your home" for Delaware homes, "Serving the state of Delaware"; graded Medium because Wilmington is not named word-for-word (New Castle County / statewide service) and the published contact number is an out-of-state (475) text/voicemail line, not a 302 number — it is not toll-free | Own website | No name/phone match in baseline or prospecting/ grep |

## Excluded

- Bruna's Cleaning Service ((302) 500-9137), Sunshine Cleaning of Delaware ((302) 277-6948), Partners & Grime Cleaning Services ((302) 669-8453) — DEDUPE SKIPS: all three offer explicit deep cleaning in Wilmington and would otherwise qualify, but all three were already inserted in Wave 1 (Day-48 Wilmington 19801 House cleaning cell) and are in the updated dedupe baseline. Not re-added.
- Casa De Zen Cleaning, LLC ((302) 287-4081), Pink Hands Cleaning Services ((302) 747-9007), Yessica's House Cleaning ((484) 838-3618) — DEDUPE SKIPS: explicit deep cleaning confirmed, but all three are already in the dedupe baseline from the Day-48 Newark 19711 House cleaning cell.
- Supreme Cleanerz / Supreme Servicez 365 (2212 Kirkwood Hwy, Wilmington, (302) 660-0438) — EXCLUDED: deep cleaning appears only on its Google listing; its own GoDaddy site (supremeservicez3651.godaddysites.com) publishes no phone and no deep-cleaning-for-homes service text that could be verified from its own materials.
- Black Glove Cleaning Collective (1201 N Market St, Wilmington, (302) 407-0224) — EXCLUDED: its own BookingKoala site is a generic booking page; deep cleaning for homes is not confirmed from the business's own materials.
- Clean Home Experts (Wilmington) — EXCLUDED: phone conflict with no clear local operator — own website publishes (360) 644-7429 (Washington-state area code) while Google listings show (302) 394-7092 and (302) 364-2332; multi-state booking platform (same exclusion as the 19801 cell).
- TotalCare Cleaning (totalcarecleaning.com Wilmington page) — EXCLUDED: its own page is written in future tense ("TotalCare Cleaning will service Wilmington", "will offer three services") and publishes no public phone on the page checked; no verifiable public phone.
- Exclusive Cleaning / Exclusive Cleaning with Kay (Wilmington) — EXCLUDED: toll-free-only phone, (888) 297-9257.
- MoveTime 4U Enterprise (Wilmington) — EXCLUDED: toll-free-only phone, (801) 843-4633, and a moving-led business.
- First State Cleaning Services (Google Sites page) — EXCLUDED: own page confirms residential cleaning in Delaware but no explicit deep-cleaning service and no public phone published on the pages checked.
- Shining Clean LLC (shining-cleanllc.com) — EXCLUDED: own site is apartment/office/commercial cleaning across Delaware; no explicit deep cleaning for homes and no public phone published on the page checked.
- Bio-One of Delaware ((302) 893-3595) — EXCLUDED: national franchise system (Bio-One Inc) and a biohazard/hoarding cleanup operator, not a general home deep-cleaning business.
- ServiceMaster TBS - Delaware, SERVPRO of Brandywine/Wilmington, Stanley Steemer, Home Clean Heroes of North Delaware, The Maids, MaidPro, Merry Maids, Molly Maid, The Cleaning Authority, Homeaglow — EXCLUDED per rules: national franchise systems / national lead-gen platform.
- Janitol Cleaning Service & Moving ((302) 547-3685), Fran's Slam Cleaners ((302) 416-1146), Makala's Help ((302) 563-6561), Bravo cleaning ((302) 507-6085), Star Light Cleaners (Yelp owner text only) — EXCLUDED: listing-only / third-party-only names with no verifiable own website/materials confirming explicit deep cleaning for homes in this run.

## Leads

3 published business emails collected (see matching -leads.json), all from the businesses' own websites:
- Onyx Cleaning Service — Igor@CleanWithOnyx.com (own website contact block, https://www.cleanwithonyx.com/residential-cleaning)
- H&G Pristine Cleaning Services — hgpristinecleaning@gmail.com (own website, https://hgpristinecleaning.wixsite.com/delaware)
- Delaware Shine Cleaning Services — info@delmarvashine.com (own website, https://www.delmarvashine.com/)

Emails are leads only — never written to business profiles.

## Counts

- Qualifying businesses found and included: 3 (1 High, 2 Medium confidence)
- Listings in inserts file: 3 (one per business, title "Deep cleaning in Wilmington")
- Email leads: 3
- Duplicates skipped: 6 (Bruna's, Sunshine, Partners & Grime from Wave 1; Casa De Zen, Pink Hands, Yessica's from the Newark cell — all in the updated dedupe baseline)
- Excluded candidates: 11 entries above
- ZIP expansion: YES — 19802 itself yielded no new qualifying business; the cell was filled from adjacent Wilmington ZIP 19805 (Onyx, located there) and Wilmington-area / New Castle County operators (H&G, Delaware Shine), as noted at the top
