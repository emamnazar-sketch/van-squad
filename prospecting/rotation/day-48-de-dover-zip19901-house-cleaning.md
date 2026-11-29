# Day 48 — DE / Dover / ZIP 19901 / House cleaning

- Cell: State=DE, City=Dover, ZIP=19901, Category="House cleaning" (exact label)
- Date: 2026-11-29
- Expansion note: ZIP 19901 yielded only 2 qualifying businesses, so per the <3 rule adjacent Dover-area ZIPs were checked (Felton 19943 — Cannon Cleaning Company; Dover UENI listing for All Seasons Cleaning LLC). Neither could be confirmed from its own readable materials (see Excluded), so no expansion business was added. The honest count for this cell is 2 — not padded.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| KleaNeat LLC | (302) 306-6356 | House cleaning | Dover | https://www.kleaneatllc.com/ | KleaNeatLLC@gmail.com — https://www.kleaneatllc.com/ (own site CONTACT section) | High — own site: "Locally Owned & Serving: Dover, Smyrna, Middletown…", "Schedule regular cleaning services to keep your home looking great", recurring/deep/standard cleaning for homes, "Located in Dover, DE", phone (302) 306-6356 and email printed on own site | Business's own website | Checked against day-48 dedupe baseline (names+phones, updated through Wave 2) and grep of prospecting/: no name or phone match. service_zips = ["19901"] only — own site names service cities, not a ZIP list. Note: own site also shows a second number (302-342-4648) in a business block; the CONTACT phone (302) 306-6356, which matches its Google listing, is the one recorded |
| Kathleen Clean | (302) 222-5593 | House cleaning | Dover | https://blizzardnights.wixsite.com/kathleenclean | None published on own site checked (quote/contact form only, no address) | Medium — own site (Wix): "Serving all of Delaware and surrounding areas… residential and commercial cleaning services", a dedicated RESIDENTIAL CLEANING service for homes plus move-in/out cleaning, phone 3022225593 printed on own site; Medium because Dover is not named individually — service is claimed Delaware-wide, which includes Dover | Business's own website | Baseline + prospecting grep: no name or phone match. service_zips = ["19901"] only — no ZIP list published by the business |

## Excluded

| Name | Phone / Website checked | Reason |
|---|---|---|
| Shinosaur Professional Services | (302) 497-4463 / https://www.shinosaur.com | DEDUPE SKIP — already inserted in Day 48 (Middletown 19709 house-cleaning cell, Wave 2); same name and phone in the updated day-48 dedupe baseline, even though its own site explicitly lists Dover among the places it serves. Per task instructions: do NOT re-add |
| Bruna's Cleaning Service | (302) 500-9137 / https://brunascleaningservice.com/service-areas/delaware/dover/ | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington house-cleaning cell); same name and phone in the baseline, even though its own Dover page explicitly serves Dover ZIPs 19901–19906 |
| Sunshine Cleaning of Delaware | (302) 277-6948 / https://www.sunshinecleaningde.com/ | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington house-cleaning cell); same name and phone in the baseline |
| All Seasons Cleaning LLC | (302) 733-7610 / https://all-seasons-cleaning-llc.ueniweb.com/ | Own website could not be read (HTTP 402 on fetch), so house cleaning at customers' homes in Dover could not be confirmed from the business's own materials — excluded under the strict gate, not counted |
| Cannon Cleaning Company | (302) 988-4043 / http://cannoncleaningco.com/ | Expansion candidate (Felton, adjacent to Dover): own website returned no extractable content on fetch, so residential house cleaning could not be confirmed from its own materials — excluded, not counted |
| A-FAB Property Professionals | (302) 484-0436 / https://www.afabpropertyprofessionals.com/ | Own site (Dover, DE 19901 address) is estate clean-outs, staging, redesign, decluttering and property readiness — general house cleaning at customers' homes is not offered on its own materials |
| Merry Maids of Dover | (302) 246-5163 / https://www.merrymaids.com/dover/ | National franchise system — excluded per rules (no independent local operator) |
| The Cleaning Authority - Dover / The Maids in Kent County | (302) 313-0005 / (302) 580-2000 | National franchise systems — excluded per rules |
| Our Maids Franchise | (833) 525-7856 / https://www.ourmaidsfranchise.com/ | Franchise platform with a toll-free-only number — excluded per rules |
| Enviro-Master of Delaware / NEXClean Dover / MidAtlantic Hood Cleaning | (302) 257-3898 / (302) 526-2700 / (302) 526-4985 | Commercial restroom/janitorial, commercial cleaning, and commercial hood cleaning respectively — not house cleaning at customers' homes |
| Smell No Trash LLC / Cali Power Washing / P&T Dryer Vent and Air Duct Cleaning | (302) 687-6689 / (302) 358-8738 / (302) 481-1789 | Trash-bin cleaning / power washing / dryer-vent & duct specialty — not house cleaning |
| Capitol Cleaners / Ace Cleaners / A1 Cleaners | Dover dry cleaners | Storefront dry cleaners — not house cleaning at customers' homes |
| L and S Cleaning Company / Fresh Start Cleaning / Toe Joe Momseta Cleaning | directory listings only | No verifiable own website found in this run, so house cleaning at customers' homes in Dover could not be confirmed from the businesses' own materials |

## Leads summary

1 published email collected (see matching -leads.json): KleaNeat LLC — KleaNeatLLC@gmail.com (published in the CONTACT section of the business's own website, https://www.kleaneatllc.com/). Emails are leads only — never written to business profiles. No email address is published on the own site checked for Kathleen Clean — none recorded, none guessed.

## Counts

- Qualifying businesses: 2 (1 High, 1 Medium)
- Listings: 2 (one per business, title "House cleaning in Dover")
- Email leads: 1
- Dedupe skips: 3 (Shinosaur Professional Services, Bruna's Cleaning Service, Sunshine Cleaning of Delaware — all already inserted earlier on Day 48)
- Excluded candidates: 11 entries above (plus the 3 dedupe skips)
- ZIP expansion: Attempted — adjacent Dover-area ZIPs checked (Felton 19943 and the Dover UENI listing); no expansion business qualified because neither own site could be read/verified, so the cell stays at 2
