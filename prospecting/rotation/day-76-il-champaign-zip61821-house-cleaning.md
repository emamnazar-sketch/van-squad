# Day 76 — Illinois × Champaign × ZIP 61821 × House cleaning

Researched 2026-12-27, Day 76
Cell: Illinois | Champaign | ZIP 61821 | House cleaning
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| We Keep It Kleen | (217) 250-2887 | House cleaning | Champaign | http://wekeepitkleen.net/ | None published found | High — own site gives its address as 1002 Parkland Ct, Champaign, IL 61821, in the target ZIP itself, with a dedicated "House Cleaning Services" section and the phone (217) 250-2887 on its own site; locally owned, in-home residential cleaning confirmed | Business's own website http://wekeepitkleen.net/ |
| A+ Residential Cleaning Services | (217) 331-6990 | House cleaning | Champaign | https://cleaningcu.com/ | residentialcleanerscu@gmail.com — published on its own website https://cleaningcu.com/ | High — own site says "locally family-owned and operated," offers recurring housekeeping, deep cleaning and move-in/out cleaning in Champaign-Urbana, and prints (217) 331-6990 and its email on its own homepage | Business's own website https://cleaningcu.com/ |
| Maid to Perfection of Champaign County | (217) 398-1881 | House cleaning | Champaign | http://mtpchampaign.com/ | None published found | High — own site is titled "Maid to Perfection of Champaign County," says it provides homeowners in Champaign County with cleaning services by trained, insured and bonded cleaners, prints 217-398-1881 prominently, and gives its Champaign address (2702 Hundman Drive, Unit 8, Champaign, IL 61822, adjacent ZIP) | Business's own website http://mtpchampaign.com/ |
| Chambana Cleaning LLC | (217) 766-2432 | House cleaning | Champaign | http://chambanacleaningllc.net/ | None published found | High — own site offers weekly/bi-weekly/monthly house cleaning plans "in Champaign, IL, and Urbana, IL," lists Champaign first in its service areas, and prints 2177662432 on its own site; Google listing address 1411 Farley Ln, Champaign | Business's own website http://chambanacleaningllc.net/ |
| Magical Cleaning Services | (217) 419-6477 | House cleaning | Champaign | http://www.magicalcleaningservices.net/ | None published found | High — own site says it is a "locally owned and operated Commercial & Residential cleaning service located in Champaign, Illinois," with housekeepers with over 10 years of experience, and prints its Champaign address (4514 Lindsey Road, Champaign, IL 61822, adjacent ZIP) and (217) 419-6477 on its own site | Business's own website http://www.magicalcleaningservices.net/ |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json (including Day-76 waves 1-2 files) and against /tmp/day76-opening.json (6,241 businesses). None of the five included businesses' names (in their full forms above) or phones appear in any prior inserts file or in the opening DB dump.
- Name-collision note — Maid to Perfection: the live DB contains a different business named simply "Maid To Perfection," (503) 968-6243, in Portland, OR (ZIP 97219). The Champaign business is a separate local operation whose own website names it "Maid to Perfection of Champaign County" with a different phone, (217) 398-1881, and a Champaign address — that full own-site name is used here so the two are not conflated. No phone match exists.
- Excluded — Excel Eco Clean, (217) 345-9595: own site confirms it is an exterior soft-washing / pressure-washing business based in Charleston, IL, not house cleaning.
- Excluded — RamClean, (217) 693-4963, 2513 W Springfield Ave, Champaign, IL 61821: own site confirms commercial janitorial cleaning for businesses only, not house cleaning.
- Excluded — KleenRite, (217) 351-4930: primarily carpet / rug / duct cleaning and restoration, not house cleaning.
- Excluded — Steam Specialists, (217) 352-4096: carpet, rug, upholstery and tile cleaning only, not house cleaning.
- Excluded — Cleaning All, (217) 310-7670: own site also prominently prints a second, conflicting number, (217) 766-6011, so the public phone could not be verified cleanly in this run.
- Excluded — The Cleaning Queen, (217) 418-6881: its own website fetch did not return its own house-cleaning content or phone in this run (an unrelated local-business page was returned), so own-materials confirmation was insufficient.
- Excluded — Merry Maids of Urbana, (217) 909-9440: locally owned franchise serving Champaign from Urbana (61802), but its own location page also prominently carries a national toll-free number and Champaign coverage is via a metro-area list rather than Champaign-based materials; held back in favour of the five Champaign-based locals above.
- No toll-free-only numbers were used; every included phone is a local 217 number found on the business's own website.

## ZIP note

- No formal adjacent-ZIP expansion was needed: the cell yielded 5 qualifying, non-duplicate businesses serving Champaign homes, including one based in 61821 itself (We Keep It Kleen, 1002 Parkland Ct, Champaign, IL 61821). Two included businesses are based in the adjacent Champaign ZIP 61822 (Maid to Perfection of Champaign County and Magical Cleaning Services) and one is based in Mahomet while explicitly offering house cleaning in Champaign (Chambana Cleaning LLC) — all serve Champaign, including 61821, from their own materials.
- service_zips in the inserts file is ["61821"] for every business: no included business published a specific list of service-area ZIPs on its own materials, so no ZIPs were invented beyond the target ZIP.
- Published emails: only A+ Residential Cleaning Services publishes a business email (on its own website); it is recorded in the leads file only, never on the profile.
