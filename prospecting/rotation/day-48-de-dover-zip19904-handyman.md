# Day 48 — DE, Dover, ZIP 19904, Handyman

Cell: State=DE, City=Dover, ZIP=19904, Category=Handyman (exact label verified in js/data.js)
Date: 2026-11-29
Expansion note: Only 1 qualifying business is based in 19904 itself (Handii Services, LLC). To reach 3, the cell expanded to adjacent Dover ZIP 19901, as permitted — Universal Assembling Enterprise (738 N Dupont Hwy, Dover, DE 19901) and Dover Handyman (1518 E Lebanon Rd, Dover, DE 19901) are Dover operators in 19901 serving Dover homes. Both carry 19904 first in service_zips.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Handii Services, LLC | (302) 293-9874 | Handyman | Dover | http://handiiservices.com/ | — none found | High — own site gives address 639 N West St, Dover, DE 19904 (in cell ZIP) and phone (302) 293-9874, and lists handyman/general repair work at homes (ceiling fans, doors, drywall, plumbing, furniture assembly, odd jobs) | Own website |
| Universal Assembling Enterprise | (302) 543-3629 | Handyman | Dover | http://www.universalassembling.com/ | — none found | Medium — own site says "Provides Professional Handyman Services and Installations", "Local Company", licensed & insured, with hourly in-home services (curtain rods, blinds, picture/mirror hanging, shelving); Google listing and Delaware State Chamber directory corroborate phone (302) 543-3629 and address 738 N. DuPont Hwy, Dover, DE 19901 (adjacent ZIP, expansion) — phone not visible in homepage text extraction, hence Medium | Own website + Google listing + DSCC directory |
| Dover Handyman | (302) 309-9904 | Handyman | Dover | http://delhandyman.com/ | — none found | High — own site gives address 1518 E Lebanon Rd, Dover, DE 19901 (adjacent ZIP, expansion) and phone 302-309-9904, and describes a local Dover team doing home improvement/repair work in clients' homes (appliance, carpentry, flooring, plumbing, electrical, siding) | Own website |

## Excluded
- HandyManLand ((302) 535-3139, https://handymanland.pro/, matt@handymanland.pro) — DEDUPE SKIP: name and phone match day-48 dedupe baseline; already included in Day 48 Wilmington 19805 Handyman cell (Wave 1). Own site does list Dover in its service area, but same name OR phone = skip.
- Quality Ensure LLC ((302) 233-2156, http://qualityensurellc.com/, 233 Trafalgar Dr, Dover) — EXCLUDED: own website could not be verified (fetch returned no extractable content); only a Google listing showing "Handyman solutions" was available, so on-site handyman work could not be confirmed from the business's own materials.
- Handyman Humphries ((302) 943-7234, 131 W Loockerman St, Dover) — EXCLUDED: no own website found; Google listing only, own materials cannot confirm on-site work.
- Kennedy and Sons ((302) 632-7274, 25 Forest Creek Dr, Dover) — EXCLUDED: no own website found; Google listing only.
- Kenny's Handyman Service ((443) 786-5655, 2276 Sharon Hill Rd, Dover) — EXCLUDED: Facebook page only, no own website to confirm on-site handyman work from own materials.
- Home Services at The Home Depot / Walmart Home Services, Dover — EXCLUDED: national/storefront chains, not local operators.

## Leads
None — no included business publishes an email on its own website or Google listing found in this research. The dedupe-skipped HandyManLand email (matt@handymanland.pro) was already collected in the Wilmington cell and is NOT re-listed here.
- leads.json: []

## Counts
- Included: 3 (1 in-ZIP 19904, 2 via adjacent-ZIP 19901 expansion)
- Dedupe skips: 1 (HandyManLand)
- Excluded (other): 5 categories above
- Email leads: 0
- Dedupe check: all 3 included names and phones checked against day-48-dedupe-baseline.json (updated through Wave 2) and grep of ~/workspace/van-squad/prospecting/ — no matches.
