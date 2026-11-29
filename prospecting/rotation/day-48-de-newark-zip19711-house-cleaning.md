# Day 48 — DE / Newark / ZIP 19711 / House cleaning

- Cell: State=DE, City=Newark, ZIP=19711, Category="House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
- Date: 2026-11-29
- Note: This is Newark, DELAWARE — not Newark, NJ (Day 47). Only Delaware businesses were researched.
- Expansion note: No expansion needed — 6 qualifying businesses found serving ZIP 19711. All service_zips = ["19711"] only; no service ZIPs were invented (businesses' own sites confirm Newark, DE service generally, but do not publish a ZIP list).

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| G & G Cleaning Services | (302) 203-9157 | House cleaning | Newark | https://www.gandgcleaningservice.com/ | None published on own site checked | High — own site: local family/woman-owned, based in Newark, DE (35 Salem Church Rd), "comprehensive building cleaning services for homes and businesses throughout Newark, DE", deep/move-in cleaning at homes, phone (302) 203-9157 printed on own site | Business's own website | Checked against day-48 dedupe baseline (names+phones) and grep of prospecting/: no name or phone match |
| Pink Hands Cleaning Services | (302) 747-9007 | House cleaning | Newark | https://pinkhandscleaningservices.com/ | pinkhandscleaning@gmail.com — https://pinkhandscleaningservices.com/ | High — own site: "Locally owned and operated in Newark, DE", "specialize in residential, office, deep, and move-in/move-out cleaning for homes", phone and email printed on own site | Business's own website | Baseline + prospecting grep: no name or phone match |
| TC Clean | (302) 547-2966 | House cleaning | Newark | https://tcclean.net/ | None published on own site checked (site says "call or email" but no address shown in fetched text) | High — own site: "Professional Cleaning Service … Newark, DE", dedicated House Cleaning page, "one-time house cleaning services… weekly maid services" for homes in Newark, DE, phone 302-547-2966 printed on own site | Business's own website | Baseline + prospecting grep: no match (a Day 16 MN note mentions "TC Cleaners" dry cleaners — different name/business, not a duplicate) |
| ACS Cleaning Service, Inc. | (302) 998-7844 | House cleaning | Newark | http://www.acscleaningservice.com/ | None published on own site checked | High — own site: "full service cleaning company located in Newark, DE… residential, commercial and office cleaning", Residential Cleaning section for homes, based in Newark since 2012, phone 302-998-7844 printed on own site | Business's own website | Baseline + prospecting grep: no name or phone match |
| Casa De Zen Cleaning, LLC | (302) 287-4081 | House cleaning | Newark | https://casadezencleaningllc.jobbersites.com/ | None usable — own site shows a masked "[email protected]" link only, so no address was recorded | High — own site (Jobber site) titled "House Cleaning Newark DE & Tri-State Area", regular/deep/move-in cleaning for residential properties, "primary coverage in Wilmington, Newark, New Castle, Bear", locally owned, phone (302) 287-4081 printed on own site | Business's own website | Baseline + prospecting grep: no name or phone match |
| Yessica's House Cleaning | (484) 838-3618 | House cleaning | Newark | https://www.yessicashousecleaning.com/ | None published on own site checked | Medium — own site: "Based in Newark Delaware", family-owned, standard/deep/move-in house cleaning for homes; phone was not printed on the fetched own-site pages, so the phone is taken from its public Google listing, hence Medium | Business's own website + Google listing for phone | Baseline + prospecting grep: no name or phone match |

## Excluded

| Name | Phone / Website checked | Reason |
|---|---|---|
| The Maids in Wilmington | (302) 992-0231 / https://www.maids.com/28/ | National franchise system — excluded; also name "The Maids" is already in the dedupe baseline |
| The Cleaning Authority | (302) 407-0593 / https://www.thecleaningauthority.com/newark | National franchise system — excluded; also name already in the dedupe baseline |
| Power Clean Pros | (302) 715-1199 / https://powercleanpros.net/ | Own website returned HTTP 403 and could not be read, so house cleaning at customers' homes in Newark, DE could not be confirmed from its own materials |
| Cleaning Frenzy LLC | (302) 453-8800 / ZenMaid booking page only | No verifiable own website found in this run — only a third-party ZenMaid booking page and directory descriptions — so service could not be confirmed from the business's own materials |
| VIP Cleaning LLC | (302) 766-1666 / Facebook page only | No verifiable own website found — Facebook page only — house cleaning in Newark, DE not confirmed from own website materials |
| Joe Cleaning Services | (732) 640-8886 / http://joecleaningservices.com/ | Own site emphasises commercial cleaning for offices, schools, churches and medical facilities with generic nationwide copy; residential house cleaning at Newark, DE homes not confirmed from its own materials |
| Aaron's Cleaning Services / Total Care Cleaning Services / Jojo's All Hands On Deck Cleaning Services | (302) 357-2325 / (302) 607-8491 / (724) 370-3952, directory listings only | No verifiable own website found in this run, so house cleaning at customers' homes could not be confirmed from the businesses' own materials |
| MidAtlantic Hood Cleaning / Shine Bright Exterior Cleaning | (302) 318-8530 / (302) 660-1578 | Commercial hood cleaning / exterior cleaning only — not house cleaning at customers' homes |

## Leads

1 published email collected (see matching -leads.json): Pink Hands Cleaning Services — pinkhandscleaning@gmail.com (published on the business's own website). Emails are leads only — never written to business profiles. Casa De Zen Cleaning, LLC shows only a masked email link on its own site, so no address was recorded for it. No email was published on the own sites checked for G & G Cleaning Services, TC Clean, ACS Cleaning Service, Inc., or Yessica's House Cleaning.

## Counts

- Qualifying businesses: 6
- Listings: 6 (one per business, title "House cleaning in Newark")
- Email leads: 1
- Excluded / skipped: 8 entries above, including 0 dedupe skips (The Maids / The Cleaning Authority were franchise exclusions that are also baseline name matches; no Delaware business was skipped solely for a Day 47 Newark, NJ name match)
