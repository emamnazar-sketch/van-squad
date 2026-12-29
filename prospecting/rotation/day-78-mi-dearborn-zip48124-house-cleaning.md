# Day 78 — Michigan × Dearborn × ZIP 48124 × House cleaning

- **Cell:** Michigan | Dearborn | 48124 | House cleaning (exact category label verified in js/data.js)
- **Date:** 2026-12-29
- **Expansion:** None needed — 5 qualifying businesses serve Dearborn / 48124. No adjacent-ZIP expansion used.
- **Dedupe:** Every candidate name AND phone checked against (a) `day78-dump-opening.json` (6,373 businesses) and (b) `grep -r` across all files in `~/workspace/van-squad/prospecting/`, including tonight's Day-78 files. No matches for any included business. One same-night duplicate was caught and skipped: MIG Cleaning Organization (see Excluded). Two unrelated "Beacon Cleaning Services" businesses in Alabama and Connecticut (different names/phones, both previously excluded in their own cells) are not this Dearborn Beacon Cleaning.
- **Service ZIPs:** All businesses get `service_zips = ["48124"]` only. None publishes a ZIP list on its own site — they publish city/county names only (Dearborn, Wayne County, SE Michigan, Metro Detroit), so no ZIPs were added or invented.
- **Mobile/on-site:** House cleaning is performed in the customer's home for every business below, confirmed from the business's own website/materials.

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Beacon Cleaning | (313) 247-0556 | House cleaning | Dearborn | https://beacon-cleaning.com/ | beaconclean@gmail.com — https://beacon-cleaning.com/ | High — own site: "Based in Dearborn, MI," featured House Cleaning (Routine • Deep • Move-In/Out), and its own areas page says "Beacon Cleaning Service is proud to call Dearborn home" with recurring/deep/move-in-out house cleaning throughout Dearborn; phone and email on own site | https://beacon-cleaning.com/ |
| KlearKlean | (313) 888-8130 | House cleaning | Dearborn | https://www.klearkleaner.com/ | info@klearkleaner.com — https://www.klearkleaner.com/ | High — own site: "Commercial and Residential Cleaning Services," homes from "a cozy 1-bedroom condo or a large family house"; Dearborn address (2823 Grindley Park St) on its public listing; phone and email on own site | https://www.klearkleaner.com/ |
| Michigan Maids | (313) 743-6187 | House cleaning | Dearborn | http://www.michigan-maids.com/ | info@michigan-maids.com — http://www.michigan-maids.com/ | Medium — own site: 12+ years cleaning homes in SE Michigan, weekly/bi-weekly/monthly, deep and move-in/move-out residential cleaning, all products/equipment provided; based in adjacent Dearborn Heights (4470 Huron St listing) serving SE Michigan homes; phone (printed 313.743.6187) and email on own site, but no Dearborn-specific page | http://www.michigan-maids.com/ |
| Verde Luxe Cleaning | (734) 892-0931 | House cleaning | Dearborn | https://verdeluxecleaning.com/ | contact@verdeluxecleaning.com — https://verdeluxecleaning.com/service-areas/dearborn/standard-home-cleaning | High — own dedicated Dearborn page: standard/deep/move-in-out home cleaning in Dearborn homes, insured/background-checked, crews bring own supplies and clean in the home; phone and email in that page's contact block | https://verdeluxecleaning.com/service-areas/dearborn/standard-home-cleaning |
| Femme Alliance Cleaning Services | (586) 372-8772 | House cleaning | Dearborn | https://femme-alliance-cleaning.wholebox27.chatgpt.site/ | femmealliancecleaning@gmail.com — https://femme-alliance-cleaning.wholebox27.chatgpt.site/ | Medium — own site: woman-owned, residential cleaning (regular/deep/move-in-out) for homes across metro Detroit, and its "Where we work" list explicitly includes Dearborn (Wayne County); phone and email on own site, but the site is a hosted one-page site with no street address | https://femme-alliance-cleaning.wholebox27.chatgpt.site/ |

## Email leads

Published emails are leads only — never written to a business profile. 5 leads in the matching `-leads.json`:

| Business | Email | Source URL |
|---|---|---|
| Beacon Cleaning | beaconclean@gmail.com | https://beacon-cleaning.com/ |
| KlearKlean | info@klearkleaner.com | https://www.klearkleaner.com/ |
| Michigan Maids | info@michigan-maids.com | http://www.michigan-maids.com/ |
| Verde Luxe Cleaning | contact@verdeluxecleaning.com | https://verdeluxecleaning.com/service-areas/dearborn/standard-home-cleaning |
| Femme Alliance Cleaning Services | femmealliancecleaning@gmail.com | https://femme-alliance-cleaning.wholebox27.chatgpt.site/ |

## Excluded

| Candidate | Reason |
|---|---|
| MIG Cleaning Organization — (313) 690-1078 | Dedupe skip: already researched tonight in the Day-78 Troy 48083 house-cleaning cell (same name + phone in `day-78-mi-troy-zip48083-house-cleaning-inserts.json`) |
| TotalClean and Maintenance — (313) 903-5630 | Same operator as included Beacon Cleaning: its own site says "you may know us from our roots as Beacon Cleaning," same 3421 Grindley Park St, Dearborn 48124 address — duplicate operator, not a separate business |
| Divine Shine Cleaning INC. — listed (248) 761-2555 | Its own website is a Twin Cities (Minnesota) company — phone (763) 363-1880, service areas Minneapolis/St. Paul suburbs only; no Michigan service confirmed from its own materials |
| Adam's Cleaning Services — (313) 561-3303 | Own website adamscleaningservices.com is a parked GoDaddy "Coming Soon" page — house cleaning / on-site service not confirmed from the business's own materials |
| Michigan Prime Shine — (734) 892-0696 | Own site's service-location list is Canton/Plymouth/Northville/Novi/Southfield/Ann Arbor/Ypsilanti/Brighton/Brownstown — Dearborn not listed; service to Dearborn not confirmed from its own materials |
| Lady Like Cleaning LLC — (248) 905-1181 | No own website found; house cleaning in homes not confirmed from the business's own materials — only directory/Google listing data |
| Momma Knows Cleaning LLC, A Single Mop LLC, T & T Cleaning Services | No own website found; residential house cleaning not confirmed from the business's own materials — only social/Google listing data |
| SparklePro Cleaning | Own Dearborn page shows two inconsistent out-of-area phones ((517) 227-5653 and (954) 417-6793) — no verifiable local Dearborn operator/phone |
| Dearborn House Cleaning Services (detroithousecleaningservices hostinger site) | Generic lead-gen-style site, no local operator identity verified |
| Homeaglow, The Maids, Merry Maids, Molly Maid | National lead-gen platform / national franchises with no Dearborn local operator and local phone verified for 48124 |

## Files

- `day-78-mi-dearborn-zip48124-house-cleaning.md` — this file
- `day-78-mi-dearborn-zip48124-house-cleaning-inserts.json` — 5 businesses + 5 listings, validated with `python3 -m json.tool`
- `day-78-mi-dearborn-zip48124-house-cleaning-leads.json` — 5 email leads, validated with `python3 -m json.tool`

No database inserts were made; no files outside this batch were edited.
