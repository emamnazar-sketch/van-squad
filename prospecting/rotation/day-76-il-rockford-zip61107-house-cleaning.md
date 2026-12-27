# Day 76 — Illinois × Rockford × ZIP 61107 × House cleaning

Researched 2026-12-27, Day 76
Cell: Illinois | Rockford | ZIP 61107 | House cleaning
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Sparkle Squad | (815) 977-8528 | House cleaning | Rockford | https://sparklesquad.shop/ | info@SparkleSquad.shop — own site https://sparklesquad.shop/ | High — own site gives address 1643 N. Alpine Road Suite 104, 61107 (in the target ZIP itself), phone (815) 977-8528, and explicitly lists Rockford 61107 among the ZIP codes it serves for house cleaning / maid service in customers' homes | Business's own website https://sparklesquad.shop/ ; Google listing: 1643 N Alpine Rd #104, Rockford, same phone |
| Personal Touch Professional Maid Service | (815) 229-3199 | House cleaning | Rockford | http://www.rockfordcleaners.com/ | None published found | High — own site says family-owned and operated in the Rockford area since the 1980s, cleaning homes weekly/bi-weekly/monthly, deep and move-in/out, with phone 815-229-3199 and address 7210 E. State Street, Rockford, IL 61108 (adjacent ZIP, same E. State St corridor serving 61107) | Business's own website http://www.rockfordcleaners.com/ |
| Cleaning Gals | (815) 222-3543 | House cleaning | Rockford | https://www.cleangals.net/ | Hello@cleangals.net — own site https://www.cleangals.net/ | High — own site says "Locally Owned" in Rockford, IL, provides cleaners in Rockford for one-time and regular home cleaning, phone 815-222-3543, address 4855 E. State St, Rockford | Business's own website https://www.cleangals.net/ |
| JaneAnn's Custom Cleaning | (779) 537-2200 | House cleaning | Rockford | https://janeannscustomcleaning.com/ | janeannscustomcleaning@yahoo.com — own site https://janeannscustomcleaning.com/ | High — own site offers maid service / scheduled residential house cleaning throughout the Rockford, IL area (one-time, weekly, biweekly), phone (779) 537-2200 printed on the site; Rockford address 221 South London Avenue, Rockford, IL 61104 on the site | Business's own website https://janeannscustomcleaning.com/ |
| Les' Cleaning Services | (815) 995-0491 | House cleaning | Rockford | http://www.lescleaningservices.com/ | cs@lescleaningservices.com — own site http://www.lescleaningservices.com/ | High — own site is a professional residential cleaning company whose title states it services clients 10 miles or less from its office at 7910 Scott Lane, Machesney Park, IL 61115 — 61107 (northeast Rockford) is within that radius; phone 815-995-0491 on the site; listing description says it seeks clients throughout the Rockford area to clean homes | Business's own website http://www.lescleaningservices.com/ |
| Merry Maids of Rockford | (815) 305-1343 | House cleaning | Rockford | https://merrymaids.com/home-cleaners-machesney-park-il | None published found | High — own location page says "Merry Maids® of Rockford is a locally owned and operated business," lists Rockford in its service areas, offers routine housekeeping and move-in/out cleaning in homes, with local phone 815.305.1343 and base 5032 Willow Creek Rd Unit #A, Machesney Park, IL 61115 | Business's own website https://merrymaids.com/home-cleaners-machesney-park-il |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json (including Day-76 waves 1–2 files) and against /tmp/day76-opening.json (6,241 live businesses). None of the six included businesses' phones appear anywhere prior, and no included exact name + phone pair exists in the live DB or prior files.
- Name-similarity notes (NOT duplicates — different cities, different phones): other "Sparkle Squad," "Personal Touch," and "Merry Maids of <other city>" franchise/location businesses exist in the live DB (e.g., Merry Maids of Evanston & Skokie, (847) 449-6941); the Rockford operators included here have distinct local names/phones and were never inserted.
- Excluded — Maiderella Residential Cleaning, (224) 558-8863: Google listing showed a Rockford address, but its own site states it is "located in Mount Prospect, IL" — not a Rockford operator for this cell.
- Excluded — Midy Tidy Cleaning Co, (815) 988-7096: own site specializes in small office / janitorial cleaning only, not house cleaning.
- Excluded — Kelce And Company, (815) 207-8125: own site is carpet/upholstery cleaning and restoration, not general house cleaning.
- Excluded — RPW ProWash, (779) 348-3135: pressure washing / exterior house washing, not house cleaning.
- Excluded — Peterson Cleaning / Kleen-Tech, (866) 385-0672: toll-free-only number and commercial/industrial janitorial markets per its own description.
- Excluded — Wash Away Pros, (800) 643-9680: toll-free-only number.
- Excluded — Darby Clean, (815) 348-7731, and Krystal Klean 815, (815) 919-1141: listing-only confirmation in this run, no verifiable own website/materials confirming residential in-home service — held out rather than padded in.
- No toll-free-only numbers were used; every included phone is a local 815/779 number found on a public source, preferring the business's own site.

## ZIP note

- No adjacent-ZIP expansion was needed: the cell yielded 6 qualifying, non-duplicate businesses, one (Sparkle Squad) based in 61107 itself and the rest explicitly serving Rockford homes including the 61107 area.
- service_zips: Sparkle Squad's inserts list all Rockford ZIPs its own site publishes as served (61107 first). For the other five, service_zips is ["61107"] only — they publish Rockford-wide service but no specific ZIP list, so no ZIPs were invented beyond the target ZIP.
- Published emails: 4 of the 6 included businesses publish a business email on their own websites (see leads file); Personal Touch and Merry Maids of Rockford publish none (contact form / no email found).
