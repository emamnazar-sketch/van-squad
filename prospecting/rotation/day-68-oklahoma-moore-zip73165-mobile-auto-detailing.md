# Rotation Day 68 — Oklahoma: Moore × Mobile auto detailing × ZIP 73165

- Researched: 2026-12-19 (nightly rotation, Day 68, rotation 2)
- Cell: Moore, OK 73165 (southern Moore / south Oklahoma City border area). No adjacent-ZIP expansion was needed — 4 qualifying businesses were found for the cell. Individual base ZIPs vary inside Moore (73160) and the wider OKC metro; every business below confirms mobile, come-to-the-customer service covering Moore, so all carry service_zips = ["73165"] only — no other ZIPs were invented or assumed.
- Category label "Mobile auto detailing" verified present in ~/workspace/van-squad/js/data.js.
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones were taken from public sources (preferring the business's own site); never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Chase Mobile Auto Detailing | (405) 458-4444 | Mobile auto detailing | Moore | https://chasedetailing.com/ | Nick@ChaseDetailing.com — https://chasedetailing.com/ | High — own site: "Mobile detailing that comes to your home, office, or wherever works best for you," "We Come to You," plus a dedicated Moore page ("We bring professional interior and exterior auto detailing directly to your home, office, or wherever you need us throughout Moore"); phone (405) 458-4444 and email printed on its own site; its Google listing places it in Moore, OK | Business's own website https://chasedetailing.com/ and https://chasedetailing.com/moore-auto-detailing/ ; Google listing |
| Shine Mobile Car Detailing | (405) 568-6390 | Mobile auto detailing | Moore | https://shineokc.com/ | None published found | High — own site (brand "Shine"): "We bring car care to you," "We come to you, work around your schedule… Whether at your home or workplace"; phone appears as tel:4055686390 on its own site and matches its Google listing, which gives its address as 920 SW 13th St, Moore, OK | Business's own website https://shineokc.com/ ; Google listing |
| Mirage Mobile Detailing | (405) 738-7852 | Mobile auto detailing | Moore |  | None published found | Medium — no own website found; its Google Business profile (the business's own description) says "we offer high-quality, convenient auto detailing services right at your doorstep," with its location at 1009 NE 23rd St, Moore, OK 73160 and phone (405) 738-7852 on the listing; marked Medium because the phone and mobile confirmation come from its Google profile rather than a standalone website | Google Business profile https://business.google.com/v/mirage-mobile-detailing/013846040825408973351/6ed6/_ |
| TCG Detail Services | (405) 881-3035 | Mobile auto detailing | Moore | https://tcgdetails.com/ | None published found | Medium — its Google listing at 321 SE 5th St, Moore, OK carries the business's full listing title "TCG Detail Services \| Paint Correction \| Ceramic Coating \| Full Service Detailing \| Mobile Services" (mobile services in its own listing title) and links its own website tcgdetails.com; marked Medium because its website's fetched homepage text did not itself spell out the mobile offer or print the phone — the phone (405) 881-3035 comes from its Google listing | Business's own website https://tcgdetails.com/ ; Google listing |

## Dedupe
- Checked every name and phone against day68-dump-opening.json, day68-dedupe-names.txt, day68-dedupe-phones.txt, all prior files under ~/workspace/van-squad/prospecting/, AND tonight's wave-1 day-68 inserts: no matches for any business in this batch.
- Specifically avoided the wave-1 Oklahoma City 73119 cell businesses — ARC Mobile Detailing (405) 833-6121, Pristine Touch (405) 414-9802, CR Mobile Detailing (405) 651-2805, Showroom Detailing (405) 496-5988, D&D Auto Detailing (405) 802-2553 — none is re-listed here. Showroom Detailing does serve Moore, but it is already taken in wave 1, so it is a duplicate for this cell.
- Name-similarity notes (checked, NOT duplicates): "Shine Mobile Car Detailing" (Moore, (405) 568-6390, shineokc.com) is a different business from the already-seeded ShinePro Mobile Detailing OK ((405) 939-1550) and from "Shine Mobile Car Detailing Jackson MS" in the dedupe names list — different phone, website, and city. "Superior Mobile Detail" was NOT used (see Excluded), so no conflict with the dedupe-list name "Superior Mobile Detailing."

## Excluded (checked, did not pass the gates)
- Superior Mobile Detail ((405) 436-6613, superior-mobile-detail.ueniweb.com) — EXCLUDED: conflicting location evidence — its own UENI site says "based in Oklahoma City" with an Edmond/Oklahoma City 73170 address, while its Moore Google listing uses 501 S Broadway Ave, the same address as Broadway Auto Detail's shop listing; Moore base could not be cleanly verified.
- Moore Than Detailing ((240) 626-1777, moorethandetailing.com) — EXCLUDED: name trap — despite the name and a genuine "Mobile Details… we bring everything to you!" services page, this business is in Frederick, Maryland, not Moore, Oklahoma.
- Kris's Elite Luxury Mobile Detailing ((405) 482-2140, Moore address 3519 Ellis Ave) — EXCLUDED for this cell: Facebook-page-only presence; no own website/materials found to confirm mobile service from the business's own materials beyond its Facebook/Google description.
- Richie's Mobile Detailing ((405) 227-5403), Howell Auto Detailing ((405) 549-4970), Dual Detail ((405) 308-2948) — EXCLUDED for this cell: listing/social-only presence; no own website/materials found to confirm mobile service from the businesses' own materials.
- Broadway Auto Detail ((405) 735-5055), Patriot Shine Detailing ((405) 301-0838), The Ceramic Lab ((405) 317-2770), BigBro Ceramic Coatings ((405) 760-8864) — EXCLUDED: shop/fixed-location operations in Moore; no mobile come-to-you service confirmed from their own materials.
- Tidal Wave Auto Spa ((706) 558-6500) and Okie Express Auto Wash ((572) 910-7007), Foam Brite Car Wash ((405) 369-5317) — EXCLUDED: fixed-location car-wash chains/facilities in Moore, not mobile detailing operators.
- Panda Hub (pandahub.com, Moore page) — EXCLUDED: national lead-gen/marketplace platform, not a local Moore operator.
- Infinite Detailing ((572) 522-7777) — EXCLUDED on dedupe: already seeded in the directory (Day 12, Oklahoma City 73139); also Norman-based, not Moore.
- Revive405 Mobile Car Detailing OKC ((405) 437-1693) and ShinePro Mobile Detailing OK ((405) 939-1550) — EXCLUDED on dedupe: both already seeded in the directory (Day 12, ZIP 73132), even though both serve Moore.

## ZIP note
- Target ZIP 73165 (Moore). No business below publishes 73165 as a named ZIP in its own materials; each confirms mobile service in/covering Moore. All businesses therefore carry service_zips = ["73165"] only.

## Leads
1 published email collected (see -leads.json): Chase Mobile Auto Detailing — Nick@ChaseDetailing.com, taken from the business's own website. No email was written into any business record.
