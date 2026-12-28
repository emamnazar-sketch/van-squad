# Rotation Day 77 — Mississippi: Flowood × Mobile auto detailing × ZIP 39232

- Researched: 2026-12-28 (nightly rotation, Day 77)
- Cell: Flowood, MS 39232. Target ZIP 39232 alone yielded only one qualifying Flowood-based operator (Royal Touch Auto Detail), so the cell was expanded to adjacent Brandon ZIP 39047 as permitted — SuperShine Mobile Car Detailing is based in Brandon (101 Holly Ct, in 39047). A third qualifying operator, King of Clean Mobile Automotive Detailing, is based in nearby Pearl and carries a mobile-service name with no storefront contradiction. All three are listed with city Flowood (the cell city they serve); actual base locations are noted per row.
- Sources: each business's own website first, then public listings (Google Business via public listing pages, BBB). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones were taken from public sources; never invented. No included business's only phone is toll-free.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.
- Mobile-confirmation standard used: (a) the business's own website explicitly says it comes to the customer = High; (b) the business's own published listing name itself is a mobile-service name, with a local phone, a nearby local base, and no storefront/shop contradiction = Medium.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source URL (phone) | Dedupe / notes |
|---|---|---|---|---|---|---|---|---|
| Royal Touch Auto Detail | (813) 230-4799 | Mobile auto detailing | Flowood | https://www.theroyaltouchdetail.com/ | royaltouchdetail2go@gmail.com — published on its own site https://www.theroyaltouchdetail.com/ | High — own site: "We are a mobile detailing service. We come to you" in Flowood, MS, with phone (813) 230-4799 and email printed on its own site; BBB profile for Royal Touch Auto Detailing LLC, Flowood, confirms the same phone | https://www.theroyaltouchdetail.com/ | No exact-name or phone match in day77-dump-opening.json or any prospecting file (dump contains different-state businesses named "Royal Touch Auto Pro" / "Royal Touch Mobile Detailing" — different names and phones). Own site names service-area cities only (Madison, Brandon, Pearl, Ridgeland, MS), no ZIPs stated, so service_zips = [39232] only. Phone is an 813 area code as published by the business itself — not toll-free. |
| King of Clean Mobile Automotive Detailing | (601) 278-6796 | Mobile auto detailing | Flowood | — none verifiable | — none found | Medium — business's own published listing name says "Mobile Automotive Detailing," Google listing at 28 Teasley Dr, Pearl, MS with local 601 phone, no storefront contradiction found | https://meta.ai?place_id=247980358038505 | No name or phone match in day77-dump-opening.json or any prospecting file. Pearl base adjacent to Flowood; no service-area ZIPs stated in its listing, so service_zips = [39232] only. |
| SuperShine Mobile Car Detailing | (601) 830-2768 | Mobile auto detailing | Flowood | — none verifiable (the supershinedetails.com domain named on its Google listing now resolves to a domain-for-sale page, so it is NOT recorded as a verifiable website) | — none found | Medium — business's own published listing name says "Mobile Car Detailing," Google listing at 101 Holly Ct, Brandon, MS with local 601 phone, no storefront contradiction found | https://meta.ai?place_id=471388565984949 | No name or phone match in day77-dump-opening.json or any prospecting file. Expansion cell: Brandon base address 101 Holly Ct is in adjacent ZIP 39047, so service_zips = [39232, 39047]. |

## Dedupe
- Checked every included name and formatted phone against day77-dump-opening.json: no exact-name matches, no phone matches.
- Grepped every file in ~/workspace/van-squad/prospecting/ for every included name and phone: no matches in any batch .md or -inserts.json.
- Internal check: no two included businesses share a name or a phone.

## DEDUPE SKIPS (already in the live DB — skipped, not re-added)
- Professional Touch Mobile Detailing — (601) 238-5122 — already in day77-dump-opening.json (added Day 23, Jackson cell).
- TheDetailMediq — (601) 607-9994 — already in day77-dump-opening.json (Day 23); its own site lists Flowood in its service area, but it is already in the DB.
- Detail Plus Mobile Car Wash — (769) 232-2397 — already in day77-dump-opening.json (Day 23).
- Bigbee Mobile Detailing — (601) 500-4538 — already in day77-dump-opening.json (Day 23).
- Elite Mobile Detailing Llc — (601) 920-9655 — already in day77-dump-opening.json (Day 23).
- Shine Mobile Car Detailing Jackson MS — (601) 202-8427 — already in day77-dump-opening.json (Day 23).
- Professional Detail Mobile Service — (601) 238-4337 — already in day77-dump-opening.json (Day 23).

## EXCLUDED (checked, did not pass the gates)
- Car Genie Mobile Car Wash and Detail (Brandon, MS; https://www.cargeniemobiledetail.com/) — EXCLUDED: its only published phone is toll-free (877) 339-3133, which the cell rules bar; its own site also describes a multi-state operation (MS, TN, AR, GA, TX, AZ) with no local Flowood operator number.
- Magnolia Mobile Detail (11 Cedar Cove, Brandon, MS; (769) 572-1338) — EXCLUDED: its Google listing status is "Possibly Temporarily Closed," so it does not pass as an active qualifying business.
- Accurate Shine Detailing (1697 US-80, Flowood, MS; (601) 940-8849) — EXCLUDED: fixed-location detailing/car-wash listing; mobile come-to-you service not confirmed from its own materials (its only web link is a TikTok page).
- Auto Armour (4400 Mangum Dr, Flowood, MS; (601) 260-0858) — EXCLUDED: fixed-location auto repair/detailing shop in Flowood; no mobile service confirmed, and the website on its listing is an unrelated domain.
- Mister Car Wash (3510 Lakeland Dr, Flowood, MS; (769) 230-4099) — EXCLUDED: national chain fixed car-wash location, not a local mobile operator.
- Relentless Detailing LLC (130 Baker Ln, Brandon, MS; (601) 212-4922), E and J Detail Service (Brandon; (601) 918-9584), J and S Detailing Services (Brandon; (601) 591-3886), Moore Detailing & Autoglass LLC (Brandon; (662) 571-7367) — EXCLUDED: fixed-location shops/listings; mobile come-to-you detailing not confirmed from the businesses' own materials.

## ZIP note
- Target ZIP 39232 (Flowood). Royal Touch Auto Detail is Flowood-based and states city-name service areas only, so service_zips = [39232].
- Expansion: SuperShine Mobile Car Detailing is based in adjacent Brandon ZIP 39047 (101 Holly Ct, Brandon) and carries service_zips = [39232, 39047]. King of Clean Mobile Automotive Detailing is based in Pearl (adjacent to Flowood) and states no service-area ZIPs, so service_zips = [39232] only; no ZIPs were invented.
