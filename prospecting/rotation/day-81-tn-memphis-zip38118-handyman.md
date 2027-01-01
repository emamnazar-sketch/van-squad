# Day 81 — Tennessee × Memphis × ZIP 38118 × Handyman

- **Cell:** TN | Memphis | 38118 | Handyman (exact label, verified in ~/workspace/van-squad/js/data.js — "Handyman")
- **Date:** 2027-01-01 (Day 81 run)
- **Expansion:** YES — noted per rule. ZIP 38118 proper yielded fewer than 3 qualifying businesses with a verifiable own website + public phone (most Memphis handymen are citywide operators, not 38118-addressed). The cell therefore expanded to adjacent Memphis ZIPs in the same city (38104 / 38112 / 38122 / Memphis-metro) — every business below is a Memphis-city business whose own materials confirm handyman work at customers' Memphis homes, including the 38118 area. No business from another city was used.
- **service_zips:** No business below publishes a ZIP-code service-area list, so every business gets ["38118"] only. City/neighbourhood service areas and office addresses in other ZIPs were NOT converted into ZIPs.
- **Mobile/on-site:** Each business's own website confirms handyman work performed at the customer's home in Memphis (site visits, in-home repairs/installations, crews arriving at the home).
- **Dedupe:** Every candidate name AND phone checked against /tmp/vs81/db-names-phones.txt (6,637 rows) AND grep across ~/workspace/van-squad/prospecting/. The 4 below had no name or phone match in either source.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Two Broke Bartenders | (901) 580-7488 | Handyman | Memphis | http://www.twobrokebartenders.com/ | — none published on its own site that could be verified | Medium — own site titled "Memphis Movers, Hauling & Handyman" lists a dedicated "Light Handyman" service ("Small repairs, mounting, installation, around-the-house tasks"), insured local Memphis crew that arrives at the home, serving Memphis/Midtown/East Memphis/Germantown/Cordova, and prints "Call (901) 580-7488"; same phone on its Google listing. Medium because handyman is one line alongside moving/hauling, not the sole trade. | http://www.twobrokebartenders.com/ |
| Neading Remodeling & Home Services, LLC | (901) 591-3762 | Handyman | Memphis | https://neadinghomeservices.com | — none published on its own site that could be verified | Medium — own site: local contractor at 6671 Hidden Fern Ln E, Memphis, TN, "focus is on residential projects geared towards homeowners", licensed/bonded/insured, serving parts of Memphis; its Houzz and HomeAdvisor profiles (both naming www.neadinghomeservices.com, Memphis, TN 38122) state "We specialize in handyman/carpentry work… no job is too small!" and "Call or text pictures of your project to (901)5913762". Phone was not in the fetched own-site About text, hence Medium. | https://www.houzz.com/professionals/general-contractors/neading-remodeling-and-home-services-llc-pfvwus-pf~941640839 |
| A to Z Construction Services LLC | (901) 399-4526 | Handyman | Memphis | https://www.atozconstructionservices.com/residential/residential-handyman | office@atozconstructionservices.com — published on its own handyman page, https://www.atozconstructionservices.com/residential/residential-handyman | Medium — own dedicated handyman page: family-owned Memphis company since 1991, "our reliable handyman services in Memphis TN", handyman visits the property for an on-site assessment then performs home repair/improvement/maintenance, and prints "Contact us at (901) 399-4526 or email us at Office@atozconstructionservices.com", office 581 Vandalia Street, Memphis, TN 38112. Medium because it is a general contractor with a dedicated handyman service line, not a handyman-only operator. | https://www.atozconstructionservices.com/residential/residential-handyman |
| ATM Electricinc | (901) 609-5444 | Handyman | Memphis | https://atmelectricinc.com/electrical-handyman-repairs-memphis/ | atmelectricinc@yahoo.com — published on its own handyman page, https://atmelectricinc.com/electrical-handyman-repairs-memphis/ | Medium — own page headed "ATM Electric Handyman — Small-Job Electrical Repairs · Memphis, TN Metro": "We built our handyman line specifically for that gap", small electrical repairs/fixtures/fans/troubleshooting fixed at the customer's home, most repairs done same visit, based in the Memphis, TN area, and prints "Call (901) 609-5444" plus atmelectricinc@yahoo.com. Medium because the handyman line is electrical-only. | https://atmelectricinc.com/electrical-handyman-repairs-memphis/ |

## Email leads

2 published addresses collected, both from the businesses' own websites:
1. office@atozconstructionservices.com (A to Z Construction Services LLC) — https://www.atozconstructionservices.com/residential/residential-handyman
2. atmelectricinc@yahoo.com (ATM Electricinc) — https://atmelectricinc.com/electrical-handyman-repairs-memphis/

Recorded in day-81-tn-memphis-zip38118-handyman-leads.json. Note: an email seen only for a dedupe-skipped business (handyman@handymanservicesmemphis.com, Handyman Services) was NOT collected.

## Dedupe skips (already in live DB / earlier prospecting)

- Handyman Services (Henry Mason's Handyman Services), (901) 612-2502 — already in DB (Day 27, seeded under Olive Branch, MS cell); same name + phone in /tmp/vs81/db-names-phones.txt
- Mr. Handyman of Memphis, (901) 479-1640 — already in DB (Day 27)
- Top Tier Repair Services, Inc., (901) 350-1804 — already in DB (Day 27, 38119 cell)
- Volunteer Home Services, (731) 694-6101 — already in DB (Day 27)
- Mike's Home Maintenance, (901) 690-6577 — already in DB (Day 27)
- East Memphis Handyman, (662) 205-6235 — already in DB (Day 27)

## Excluded

- **Ace Handyman Services East Memphis Suburbs, (901) 245-3706** — EXCLUDED for this cell on city/base, consistent with Day 27: its own office page states "Based in Collierville" (620 W. Poplar Ave, Collierville, TN 38017); a Collierville-based operator, not a Memphis-city business for this cell.
- **KMC Home Improvement LLC, (901) 479-3180, kmc247.com** — EXCLUDED as remodel-led, consistent with Day 27: its own site is headlined "Memphis Renovation & Repair" / complete renovations; handyman is only secondary. Its kmchomeimprovement@gmail.com (seen on a roundup site, not verified on its own site in this run) was NOT collected.
- **Need a Hand, (901) 249-5748** — EXCLUDED: its listed website needahand.vpweb.com now resolves to a "Webs.com has been shut down" page, so on-site handyman service could not be confirmed from the business's own materials.
- **Cransten Service All Stars, (901) 290-2046** — EXCLUDED (Day 27 precedent): national handyman platform/lead-gen operation; no local operator confirmed.
- **Andy On Call, (901) 547-9800** — EXCLUDED (Day 27 precedent): its own domain now presents only its Chattanooga location; Memphis phone not verifiable on its own site, and listing shows possibly temporarily closed.
- **Supreme Home Repairs, (901) 406-7131; Martin's Painting and Drywall services, (901) 462-4826; Dara's Home Services, (901) 282-1572; CTB Handyman Service, (901) 378-0535** — EXCLUDED: no own website whose materials could confirm on-site handyman service and phone together (listing/Instagram-only).
- **BMB Home Repair LLC, (901) 605-2187** — EXCLUDED: only site found is a contractor-template demo host (viktor.space subdomain), not a verifiable business website; remodel-led in any case.
- **Precision Remodeling LLC, (901) 519-3747** — EXCLUDED as remodel-led: own site is a home-remodeling contractor (kitchens/baths/whole-home); handyman is one secondary line in a services table.
- **A Head Above Home Repair, (901) 277-3600** — EXCLUDED: no own website verified in this run (Houzz profile only, remodel/deck-led).
- **Thumbtack / HomeAdvisor / Angi / Houzz / Airtasker listings as a source** — national lead-gen/marketplace listings, never used as the source for a business (Houzz/HomeAdvisor were used only to corroborate Neading's phone alongside its own site, as in Day 80 precedent).

## Files

- day-81-tn-memphis-zip38118-handyman.md (this file)
- day-81-tn-memphis-zip38118-handyman-inserts.json — 4 businesses + 4 listings, validated with python3 -m json.tool
- day-81-tn-memphis-zip38118-handyman-leads.json — 2 leads, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
