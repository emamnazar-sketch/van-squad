# Rotation Day 56 — Washington: Everett × Handyman × ZIP 98201

- Researched: 2026-12-07 (nightly rotation, Day 56, Rotation 2)
- Cell note: ZIP 98201 is downtown Everett (Everett Ave / Colby Ave corridor). 5 NEW qualifying businesses passed every gate — all are Everett-based local operators whose own websites confirm handyman work done on-site at customers' homes. Handyman work is on-site at the customer's home/property by definition, and each included business confirms in-home / on-property work in its own materials.
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers were taken from public sources; never invented.
- Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| One Call Home Repair | (425) 551-0353 | Handyman | Everett | https://onecallisall.net/ | info@onecallisall.net — https://onecallisall.net/ | High — own site: handyman/home-repair services (door/window, drywall, rot, cabinets, grab bars) in Everett with complimentary on-site estimates at the home; own address 1912 Everett Ave, Everett, WA 98201 and phone (425) 551-0353 printed on the site | https://onecallisall.net/ | No name/phone match in the Day-56 dedupe baseline (4,828 active businesses) or in any prospecting file, including tonight's Day-56 files |
| EverPeak Handyman LLC | (425) 583-0139 | Handyman | Everett | https://www.everpeakhandyman.com/ | contact@everpeakhandyman.com — https://www.everpeakhandyman.com/ | High — own site (styles the business "EVERPEAK Handyman"): owner-operated handyman based in Everett, WA doing repairs, maintenance and installations at homes in Everett and nearby communities; phone (425) 583-0139 printed on the site for call/text | https://www.everpeakhandyman.com/ | No name/phone match in baseline or prospecting files |
| NEZER Repair & Remodeling | (425) 287-4342 | Handyman | Everett | https://nezer.us/ | — none published | High — own site: Everett-based five-person crew bringing handyman/home-repair work "to your door across Everett" (minor plumbing/electrical, flooring, decks, home repairs in a single visit), licensed & insured in WA; phone +1-425-287-4342 printed on the site | https://nezer.us/ | No name/phone match in baseline or prospecting files |
| Pro South Handyman Services | (425) 545-6682 | Handyman | Everett | http://prosouth-handyman-services.com/ | — none published | High — own site (styles the business "ProSouth Handyman Services"): home and rental handyman repairs (patch/paint, doors & locks, trim, minor plumbing/electrical, punch lists) serving Everett and surrounding areas, work completed at the property with a final walkthrough; phone 425-545-6682 printed on the site, matching its Google listing (425) 545-6682 | http://prosouth-handyman-services.com/ | No name/phone match in baseline or prospecting files |
| RG Handyman | (425) 773-8054 | Handyman | Everett | https://www.rg-handyman.com/ | roberto@rg-handyman.com — https://www.rg-handyman.com/ | High — own site: local handyman services for homeowners in Everett, WA (drywall, window/door, painting, home maintenance) done at the home; main office 9931 18th Ave W, Everett, WA 98204 and phone (425)-773-8054 printed on the site | https://www.rg-handyman.com/ | No name/phone match in baseline or prospecting files |

## Dedupe
- Every included name AND phone was checked against (a) ~/workspace/van-squad/prospecting/rotation/day-56-dedupe-baseline.json (all 4,828 active businesses) and (b) a grep of all files in ~/workspace/van-squad/prospecting/, including tonight's Day-56 files (Bellevue, Seattle and Vancouver cells) — no matches for any of the five included businesses, by name or by phone. No dedupe skips in this cell.

## Excluded (checked, did not pass the gates)
- Mr. Handyman of Everett ((425) 292-6300, 12310 Highway 99 Ste 221, Everett) — EXCLUDED: national franchise (Neighborly) — franchise/dispatch model excluded under the cell rules.
- North Seattle Handyman ((206) 274-0195, own site northseattlehandyman.com) — EXCLUDED for this cell: Seattle-based (PO Box 33179, Seattle, WA 98133 on its own site); it serves Everett but is not an Everett operator, so the Everett-city gate fails.
- Zomg The Handyman (888-831-9664) — EXCLUDED: booking platform that confirms/assigns a pro after booking — lead-gen/dispatch model with no single local operator, and only a toll-free number.
- Remodeling Everett ((425) 366-8456, 3517 Colby Ave Ste 788, Everett, WA 98201) — EXCLUDED: its own About page says it "connects homeowners with independent local construction professionals" — a lead-gen connector, not a local operator; also primarily a remodeler, not a handyman.
- Bartlby Brothers Handy Man ((425) 232-2345, 1131 Grand Ave, Everett) — EXCLUDED: Google listing only, no own website found to confirm on-site service from its own materials.
- Syscam Handyman ((425) 445-2166, 3222 Kromer Ave, Everett) — EXCLUDED: Facebook page only, no own website to confirm on-site service from its own materials.
- EB Painting and Handyman Services ((206) 466-7737, 2304 60th St SE, Everett) — EXCLUDED: Google listing only, no own website found; painting-led with handyman secondary.
- Northwest handymanLLC ((425) 758-7053, 5020 College Ave, Everett) — EXCLUDED: Google listing only, no own website found.
- Elite Service and Design ((425) 404-1956, 3616 Colby Ave, Everett) / Francos Construction ((206) 944-8395, 2601 Rockefeller Ave, Everett) — EXCLUDED: Google listings only, no own website found.
- Fine Fix Handyman (13724 51st Dr SE, Everett, WA 98208; (425) 316-6823 per BBB) — EXCLUDED: BBB profile only, no own website found to confirm on-site service from its own materials.
- Credible Handyman LLC ((425) 508-6784 per its Google page) — EXCLUDED: Maltby-based and Google page only, no own website; Everett is only one of several service cities listed.

## ZIP / expansion note
- In-ZIP (98201) bases: 1 verified — One Call Home Repair, whose own site publishes its address as 1912 Everett Ave, Everett, WA 98201.
- Expansion used, as allowed: the other four included businesses are Everett-based operators whose own sites confirm serving/working at Everett homes; their published bases sit in adjacent Everett ZIPs (RG Handyman's own office address is in 98204) or publish city-level Everett service only. 98201 lies inside every included business's stated Everett service area, so the cell still closes at the 5-business minimum of the 5–9 target with no padding.
- service_zips: every business carries "98201" first. Only self-stated ZIPs were added: RG Handyman adds 98204 (its own published Everett office address ZIP). The other four publish city/metro-level Everett service only on their own sites, so no ZIP list was invented for them.
- Full set of ZIPs in this batch's service_zips: 98201, 98204.

## Email leads
- 3 published emails collected, all from the businesses' own websites: info@onecallisall.net (One Call Home Repair), contact@everpeakhandyman.com (EverPeak Handyman LLC), roberto@rg-handyman.com (RG Handyman). See the matching -leads.json. NEZER Repair & Remodeling and Pro South Handyman Services publish no email address on their own sites (contact forms / call-text only).
