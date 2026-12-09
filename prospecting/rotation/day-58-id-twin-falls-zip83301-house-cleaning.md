# Day 58 — Idaho, Twin Falls, ZIP 83301 — House cleaning

Cell: ID | Twin Falls | 83301 | House cleaning
Date: 2026-12-09
Count: 4 businesses

Expansion note: No expansion to adjacent ZIP 83303 was needed — 4 qualifying businesses were found in 83301 itself.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| The bRIGHT Cleaning Company | (208) 329-1447 | House cleaning | Twin Falls | https://www.thebrightcleaningco.com/ | — none published on its own site that could be verified | High — own site: "Cleaning Services for Twin Falls..." and "Homes & Air Bnb's" service, phone 2083291447 printed on own site as "Phone: 2083291447" | Business's own website + Google Business listing (749 Campus Dr, Twin Falls) | No match on name or phone in day58 dedupe files or prospecting grep |
| RPCC - Royal Pro Cleaning Co. | (208) 320-4754 | House cleaning | Twin Falls |  | — none published that could be verified | Medium — Google listing (241 4th Ave N Suite 200, Twin Falls) describes residential & commercial cleaning, "enjoy a fresh home", fully bonded and insured; phone from that listing, not own site — its listed website rpcc-idaho.com now resolves to a domain-for-sale page, so website left blank | Google Business listing | No match on name or phone in day58 dedupe files or prospecting grep |
| Accessible House Cleaning | (208) 421-1670 | House cleaning | Twin Falls |  | — none published that could be verified | Medium — business name itself is House Cleaning; Google listing at 3927 N 2600 E, Twin Falls with this phone; kept Medium because no own website was found to confirm further | Google Business listing | No match on name or phone in day58 dedupe files or prospecting grep |
| Keeping Clean Corp | (888) 639-3023 | House cleaning | Twin Falls |  | — none published that could be verified | Medium — Google listing at 1243 Filer Ave E, Twin Falls; its own listing description: "Get the best possible cleaning service for your home or business in Twin Falls, ID"; phone from that listing, no own website found | Google Business listing | No match on name or phone in day58 dedupe files or prospecting grep |

## Dupes skipped
- Dani's House Cleaning — (208) 404-3925 — DUPLICATE: name in day58-dedupe-names.txt and phone in day58-dedupe-phones.txt; already in prospecting (Day 4 Nampa cell). Its own site does list dani@danishousecleaning.org, but the business was skipped entirely, so no lead was recorded for it here.
- Happy Housekeepers — DUPLICATE: name in day58-dedupe-names.txt; already in prospecting (Day 4 Boise cell, (208) 378-8700). The Twin Falls listing shows a different phone, (208) 736-6200, but same-name rule = skip.

## Excluded
- Blue Cleaning Services LLC — (208) 490-1880, Twin Falls — EXCLUDED: only a generic "Cleaning Service" Google listing with no website and no description confirming house/home cleaning on-site.
- T&A Cleaning — (208) 320-8426, Twin Falls — EXCLUDED: same as above, generic cleaning listing only, no home-cleaning confirmation from its own materials.
- Maide 2 Order — (208) 944-0734, Twin Falls — EXCLUDED: generic cleaning listing only, no website/description confirming house cleaning; name alone was not treated as confirmation.
- Don Asletts Cleaning Center — (208) 734-2404 — EXCLUDED: storefront retail household-supplies store ("visit their store"), not an on-site house cleaning service.
- Surefire Janitorial Services — (208) 731-0977 — EXCLUDED: commercial janitorial, not house cleaning.
- Shimmer LLC, PureClean Windows, Pressure Washing Solutions - Twin Falls, Valiant Bins — EXCLUDED: window/exterior/bin/pressure services, not house cleaning.
- Maverick Commercial Cleaning, Northwest Commercial Sanitation LLC, Apex Floor Care and Janitorial — EXCLUDED: commercial-only.

## Emails / leads
None. No included business publishes a business email on a source that could be verified, so the matching -leads.json is an empty array.

## Dedupe method
Checked every included name/phone against ~/workspace/van-squad/prospecting/rotation/day58-dedupe-names.txt and day58-dedupe-phones.txt (exact-match grep) AND grep -ri across ~/workspace/van-squad/prospecting/ — no matches for the 4 included businesses.
