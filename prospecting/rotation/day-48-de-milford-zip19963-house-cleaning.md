# Day 48 — DE / Milford / ZIP 19963 / House cleaning

- Cell: State=DE, City=Milford, ZIP=19963, Category="House cleaning" (exact label, verified in js/data.js)
- Date: 2026-11-29
- Expansion note: ZIP 19963 itself yielded only 1 qualifying business (Aromatic Cleaning LLC). Per the <3 rule, the cell expanded to adjacent Milford-area ZIPs: Harrington 19952 (Melissa's Cleaning Services, whose own site says it serves Sussex and Kent Counties — Milford straddles both — and whose own Google description is about cleaning customers' homes). No third business passed the gates in Milford or the adjacent area (Felton 19943, Harrington 19952, Lincoln, Ellendale, Georgetown, Dover checked) — the honest count is 2, not padded.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Aromatic Cleaning LLC | (302) 249-5124 | House cleaning | Milford | https://aromatic-cleaning-llc.lovable.app/#services | Aromaticcleanllc@gmail.com — https://aromatic-cleaning-llc.lovable.app/ (own site contact block) | High — own site: "Professional Home Cleaning in Delaware", "Serving Milford, DE & surrounding areas", service areas list includes Milford, "real results from real homes", phone (302) 249-5124 and email printed on own site, Milford address (707 S E Front St) on its Google listing | Business's own website | Checked against day-48 dedupe baseline (names+phones, updated through Wave 2) and grep of prospecting/: no name or phone match. service_zips = ["19963"] only — own site names service cities, not a ZIP list |
| Melissa's Cleaning Services | (302) 922-1987 | House cleaning | Milford | http://www.melissascleaningservices.weebly.com/ | None published on own site checked | Medium — own site: "Maid to Clean Giving Back Your Family Time", "Serving the Sussex and Kent Counties in Delaware for the last seven years" (Milford straddles Sussex/Kent); its own Google description says customers are happy "with how fresh their homes look… taking care of your home"; phone (302) 922-1987 from its Google listing; Medium because its own site is thin and Milford is not named word-for-word | Business's own website + its Google listing | Baseline + prospecting grep: no name or phone match. Expansion business (home ZIP 19952, Harrington); service_zips = ["19963","19952"] |

## Excluded

| Name | Phone / Website checked | Reason |
|---|---|---|
| Bruna's Cleaning Service | (302) 500-9137 / brunascleaningservice.com | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington 19801 cell); same name and phone in the updated day-48 dedupe baseline |
| Sunshine Cleaning of Delaware | (302) 277-6948 / sunshinecleaningde.com | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington 19801 cell); same name and phone in the updated day-48 dedupe baseline |
| Delaware Shine Cleaning Services | (475) 339-3902 / delmarvashine.com | DEDUPE SKIP — already inserted in Day 48 (Wilmington 19802 deep-cleaning cell); same name and phone in the baseline |
| J and N Coastal Cleaning | (856) 676-4878 / facebook.com/JNCoastalCleaning | Milford address on its Google listing, but its only web presence is a Facebook page whose content could not be read to confirm house cleaning at customers' homes from the business's own materials; out-of-state (856, NJ) phone — held out rather than guessed |
| Cannon Cleaning Company | (302) 988-4043 / cannoncleaningco.com | Own website returned no readable content on fetch (also unreadable in the Day 48 Dover cell), so house cleaning at customers' homes near Milford could not be confirmed from its own materials |
| All Seasons Cleaning LLC | (302) 733-7610 / all-seasons-cleaning-llc.ueniweb.com | Own website could not be read (HTTP 402 on fetch; same result in the Dover cell), so house cleaning at customers' homes could not be confirmed from its own materials |
| Waves of a Feather Cleaning Service | (302) 481-6620, Harrington | No website of its own found — Google listing only, no own materials confirming house cleaning at customers' homes |
| D & M Cleaning Services | (443) 754-5601, Lincoln | No website of its own found; janitorial listing only, out-of-state (443) phone, no own materials confirming residential house cleaning |
| Shiny Cleaners | HomeAdvisor/Angi listings only | No own website or verifiable public phone found — only lead-gen platform profiles (HomeAdvisor/Angi) saying it serves Sussex/Kent Counties |
| Ecolistic Cleaning | (888) 432-6547 / ecolisticcleaning.com | Toll-free-only phone — excluded per rules |
| MaidPro of Southern Delaware / MaidPro Middletown | (302) 858-4236 / maidpro.com | National franchise system — excluded per rules (no independent local operator) |
| Merry Maids of Dover / The Maids (Felton) | merrymaids.com / maids.com | National franchise systems — excluded per rules |
| Hall's We Clean Service | (302) 422-7787 / wewashhomes.com | Exterior only on its own materials — mobile power washing and asphalt seal coating, not interior house cleaning |
| Fish Window Cleaning / The Gutter Guys / Ortiz Pro Wash / Clean Sweep Chimney | Milford-area listings | Window / gutter / exterior power washing / chimney services only — not house cleaning at customers' homes |
| Peninsula Cleaners / Conscientious Cleaners | Milford / Harrington | Storefront dry cleaners — excluded per rules |
| Open Heartz Care LLC | (302) 433-6613 / openheartzcare.com | In-home health care / home-health aide service (housekeeping incidental to care) — not a house-cleaning business |
| Coastal Cleanout LLC | (302) 858-6388 / coastalcleanoutllc.com | Junk removal / house cleanouts (contents removal) — its own site states deep cleaning is outside its scope |

## Leads

1 published email collected (see matching -leads.json): Aromatic Cleaning LLC — Aromaticcleanllc@gmail.com (published on the business's own website, https://aromatic-cleaning-llc.lovable.app/). Emails are leads only — never written to business profiles. No email address is published on the own site checked for Melissa's Cleaning Services — none recorded, none guessed.

## Counts

- Qualifying businesses: 2 (1 High, 1 Medium)
- Listings: 2 (one per business, title "House cleaning in Milford")
- Email leads: 1
- Dedupe skips: 3 (Bruna's Cleaning Service, Sunshine Cleaning of Delaware, Delaware Shine Cleaning Services — all earlier Day 48 inserts)
- Excluded candidates: 14 entries above (plus the 3 dedupe skips)
- ZIP expansion: Yes — 19963 yielded 1 qualifier, so the cell expanded to adjacent Milford-area ZIP 19952 (Harrington); Felton, Lincoln, Ellendale, Georgetown and Dover were also checked and yielded no further qualifier, so the honest total is 2
