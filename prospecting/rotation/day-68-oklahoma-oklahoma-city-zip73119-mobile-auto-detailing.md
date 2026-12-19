# Rotation Day 68 — Oklahoma: Oklahoma City × Mobile auto detailing × ZIP 73119

- Researched: 2026-12-19 (nightly rotation, Day 68, rotation 2)
- Cell: Oklahoma City, OK 73119 (southwest Oklahoma City — airport / S Meridian Ave corridor). No business below is based in 73119 itself; all are Oklahoma City operators whose own materials confirm mobile, come-to-the-customer detailing across the Oklahoma City metro, which includes 73119. No adjacent-ZIP expansion was needed — 5 qualifying businesses were found.
- Category label "Mobile auto detailing" verified present in ~/workspace/van-squad/js/data.js.
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones were taken from public sources (preferring the business's own site); never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| ARC Mobile Detailing | (405) 833-6121 | Mobile auto detailing | Oklahoma City | https://arcmobiledetailing.com/ | aaroncobra33@gmail.com — https://arcmobiledetailing.com/ | High — own site: "Premium mobile auto detailing… Professional detailing brought directly to your driveway," "Oklahoma City metro — We come to you," owner-operated by Aaron Cummings; phone and email printed on its own site | Business's own website https://arcmobiledetailing.com/ |
| Pristine Touch | (405) 414-9802 | Mobile auto detailing | Oklahoma City | https://pristinetouchco.lovable.app/ | None published found | High — own site: "Oklahoma City's Premium Mobile Detailing… Professional-Grade Detailing Delivered To Your Door," "We Come To Your Home, Office, Or Anywhere In OKC & Surrounding Areas"; phone (405) 414-9802 printed on its own site | Business's own website https://pristinetouchco.lovable.app/ |
| CR Mobile Detailing | (405) 651-2805 | Mobile auto detailing | Oklahoma City | https://crmobiledetailing.com/ | None published found | Medium — own site: "Mobile Car Detailing in Tulsa and Oklahoma City, OK," "we offer flexible scheduling and come to you, whether at home or work," "fully mobile services, bringing our expertise directly to your home or workplace"; marked Medium because it is a dual-market (Tulsa + OKC) operation and its own site lists two numbers — the Oklahoma City number (405) 651-2805 is used | Business's own website https://crmobiledetailing.com/ |
| Showroom Detailing | (405) 496-5988 | Mobile auto detailing | Oklahoma City | https://www.showroomdetailingokc.com/ | None published found | High — own site FAQ: based in South Oklahoma City (73170, just north of Moore), "Do you offer mobile service? Yes, for detailing. We'll do interior and exterior work at your home or office, up to a full detail," vans carry their own water and generator, serves Oklahoma City and the surrounding metro; phone on its own site. Note: its Yelp/Google presence also appears as "Mobile Showroom Detailing LLC" — same business, same phone/site | Business's own website https://www.showroomdetailingokc.com/faq |
| D&D Auto Detailing | (405) 802-2553 | Mobile auto detailing | Oklahoma City | https://dd-mobile-auto-boat-detailing.square.site/ | None published found | Medium — own Square site is titled "D&D MobileAuto & Boat Detailing" (mobile confirmed in its own business name/title); marked Medium because its Square site is a sparse price-list/checkout page and the phone comes from its Google listing for Oklahoma City, not the Square page | Own Square website https://dd-mobile-auto-boat-detailing.square.site/ ; Google listing |

## Dedupe
- Checked every name and phone against day68-dump-opening.json, day68-dedupe-names.txt, day68-dedupe-phones.txt, and all prior files under ~/workspace/van-squad/prospecting/: no matches for any business in this batch.
- Specifically avoided Oklahoma City detailers already seeded on Day 12 (ZIPs 73132 / 73139): Elite Mobile Wash Systems (405) 971-4750, ShinePro Mobile Detailing OK (405) 939-1550, All Hands on Dash (405) 866-3684, OK Let's Detail (405) 989-9344, Revive405 Mobile Car Detailing OKC (405) 437-1693, Frogman Detailing (405) 444-8111, Prestige Mobile Detailing OKC (405) 534-4496, Exclusive Detail and Restyling (405) 679-7615), Bickett's Auto Detailing (405) 589-6833, Detail Daddy OKC (214) 250-4789, Infinite Detailing (572) 522-7777, Michie Auto (405) 295-5189, John's Mobile Car Detailing OKC (405) 673-1101 — all already in the directory, so duplicates for this cell.

## Excluded (checked, did not pass the gates)
- DriftNShine Mobile Car Detailing OKC ((405) 516-7111, driftnshineokc.com) — EXCLUDED, same grounds as the Day-12 Oklahoma City cells and the Day-12 Tulsa cell: that OKC-branded site lists a Tulsa number and a Tulsa-domain email while its Google listing shows a different phone — conflicting identity/phone evidence for an OKC operator.
- Exclusive Detail ((405) 823-2961, exclusivedetailokc.com) — SKIPPED on dedupe/identity: same website/business as the already-seeded "Exclusive Detail and Restyling" (Day 12, 73132, (405) 679-7615); its Google listing shows a different number from its own site, as noted on Day 12.
- Premier Mobile Detailing, Oklahoma City ((405) 531-7788) — SKIPPED on dedupe, same as Day 12 (73139): a different business with the exact same name, "Premier Mobile Detailing" (Seattle), is already in the directory — same name = skip. Also listing/Instagram-only, no own website found.
- Mint Mobile Detail (833-600-MINT) — EXCLUDED: toll-free-only number (833) published; multi-market (Stillwater / OKC / Tulsa) operation; no local Oklahoma City phone verified.
- Platinum Finish Detailing ((239) 224-2106, platinumfinishdetailing.com) — EXCLUDED: out-of-state (239, Florida) phone for an Oklahoma City listing; mobile service not cleanly confirmed from its own materials.
- Oh Wow Mobile Detailing ((405) 256-4447) — EXCLUDED for this cell: Google-listing-only name with no own website/materials found to confirm mobile service from the business's own materials.
- Mobile Detail Solutions ((405) 992-4517) — EXCLUDED for this cell: Facebook-page-only presence; no own website/materials found to confirm mobile service from the business's own materials.
- The AutoSpa LLC, Five Star Auto & Detail, Southside Detail, Shine My Ride LLC, J'S Auto Detailing — EXCLUDED: shop-based operations in Oklahoma City; no mobile/come-to-you service confirmed from their own materials.
- Exclusive Touch Details ((405) 441-9060, exclusivetouchdetails.com) — EXCLUDED: fixed-location shop (817 SE 88th St) focused on PPF/ceramic/paint correction; mobile come-to-you detailing not confirmed from its own materials (its site could not be read in this run).
- Mirage Mobile Detailing (Moore), Southern Mobile Detailing (Norman) — EXCLUDED for this cell: based in Moore / Norman, not Oklahoma City (the cell's required city).

## ZIP note
- Target ZIP 73119 (Oklahoma City). No business below publishes 73119 as a named ZIP in its own materials; each confirms Oklahoma City metro-wide mobile service. All businesses therefore carry service_zips = ["73119"] only; no other ZIPs were invented.

## Leads
1 published email collected (see -leads.json): ARC Mobile Detailing — aaroncobra33@gmail.com, taken from the business's own website contact section. No email was written into any business record.
