# Rotation Day 58 — Idaho: Boise × Pressure washing × ZIP 83709

- Researched: 2026-12-09 (nightly rotation, Day 58)
- Cell: Idaho × Boise × ZIP 83709 × "Pressure washing"
- Category label verified in ~/workspace/van-squad/js/data.js: "Pressure washing"
- Sources: each business's own website first, then public listings (Google Business / search listings). Public information only.
- Status: PREPARED, NOT INSERTED
- Note: Boise 83709 House cleaning was covered in rotation 1 (Day 4 file day-04-id-boise-zip83709-house-cleaning) — this cell is a different category; dedupe was run carefully against the full Day 58 dedupe files and all prospecting files.

## ZIP note
- ZIP 83709 (southwest Boise) yielded 4 qualifying businesses, so no expansion to adjacent ZIPs 83706/83713 was needed. All included businesses state Boise in their own service area. None publishes a service-area ZIP list on its own site, so service_zips in the inserts are ["83709"] only — no other ZIPs were invented or inferred from addresses.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Boise Power Clean, LLC | (208) 391-3267 | Pressure washing | Boise | https://boisepowerclean.com/ | contact@boisepowerclean.com — published on its own website https://boisepowerclean.com/privacy-policy | High — own site is a dedicated pressure washing site: house soft wash, concrete/driveway cleaning and commercial exterior washing in Boise, "Locally owned and operated", phone (208) 391-3267 on the site and in its privacy policy; crews wash at the customer's home/business | Business's own website | Not in day58-dedupe-names.txt or day58-dedupe-phones.txt; no match in grep of ~/workspace/van-squad/prospecting/ |
| Sol Pressure Washing Boise | (208) 514-5302 | Pressure washing | Boise | https://solpressurewash.com/ | kevin@solpressurewash.com — published on its own website https://solpressurewash.com/ | High — own site: "Sol Pressure Washing Boise is a trusted pressure washing company Boise homeowners and businesses rely on", pressure/power/soft washing for siding and driveways, Boise address 6150 W Villa Park St Suite 1, Boise, ID 83703 and phone/email on the site; work is done on-site at the property | Business's own website | Not in day58-dedupe-names.txt or day58-dedupe-phones.txt; no match in grep of ~/workspace/van-squad/prospecting/ |
| Reflekt Window Cleaning | (208) 453-6760 | Pressure washing | Boise | https://reflektwindowwashing.com/ | — none published on its own site | Medium — own site has dedicated Boise pressure washing pages (driveways, patios, walkways washed on-site with a surface cleaner, soft-wash for algae), "locally owned", serving Boise, Meridian, Eagle, Nampa and the Treasure Valley, phone (208) 453-6760 on the site; pressure washing is one service alongside window cleaning | Business's own website | Name "Reflekt Window Cleaning" is not in day58-dedupe-names.txt (a different listing, "Reflekt Mobile Auto Detailing", is — different name/service); phone (208) 453-6760 is not in day58-dedupe-phones.txt; no match in grep of ~/workspace/van-squad/prospecting/ |
| Advanced Window Cleaning | (208) 908-8549 | Pressure washing | Boise | https://advancedwindowid.com/ | dylan@advancedwindowid.com — published on its own website https://advancedwindowid.com/ | Medium — own site: owner-operated in Boise by Dylan Knapp, "Pressure Washing: soft washing and pressure washing for driveways, siding, patios, and decks" done at the customer's property, serving Boise/Meridian/Eagle/Treasure Valley, phone and email on the site; window cleaning is primary, pressure washing is an explicit named service | Business's own website | Not in day58-dedupe-names.txt or day58-dedupe-phones.txt; no match in grep of ~/workspace/van-squad/prospecting/ |

## Dedupe
- Every name and phone above was checked against ~/workspace/van-squad/prospecting/rotation/day58-dedupe-names.txt and day58-dedupe-phones.txt, and grepped (grep -ri) across all files in ~/workspace/van-squad/prospecting/ on 2026-12-09: no matches for Boise Power Clean / 391-3267, Sol Pressure Washing Boise / 514-5302, Reflekt Window Cleaning / 453-6760, or Advanced Window Cleaning / 908-8549.
- No name or phone is repeated within this batch. The coordinator still dedupes against the live database at insert time.
- Already-in-directory Boise-area pressure washers found again during research and SKIPPED as duplicates (all from the Day 4 Meridian 83646 cell, present in the Day 58 dedupe files): HIGHLINE Exterior Co (208) 260-0475, All Valley Mobile Detailing & Pressure Washing (208) 297-0333, Idaho Hydro Wash (208) 830-5980, Epic Exterior Services (208) 409-5528, Premier Cleaning Pro (208) 965-4285, All Purpose Cleaning & Pressure Washing (208) 371-1583, Sunshine Window Cleaning (208) 461-6985.

## Excluded (checked, did not pass the gates)
- Window Genie of Boise — EXCLUDED: national franchise chain; pressure washing is a secondary add-on to window cleaning (same exclusion applied to Window Genie of Meridian on Day 4).
- That 1 Painter Treasure Valley — EXCLUDED: painting company/franchise; pressure washing is pre-paint preparation only, not a standalone local pressure-washing operator.
- Grit & Gleam Powerwashing (Nampa) — EXCLUDED: its own site footer states "Demonstration website for a fictional business" and lists a (208) 555-0151 number — not a real, verifiable business.
- Poseidon Pressure Washing (Boise) — EXCLUDED: public listing shows phone (208) 353-9112 and a Boise address (1208 E Washington St), but no verifiable own website confirming on-site residential pressure washing from its own materials (same exclusion as Day 4).
- First Choice Pressure Washing (Boise) — EXCLUDED: listing marked "Possibly Temporarily Closed", no own website, no verifiable ongoing service.
- Pristine Exteriors / Idaho Drone Exterior Cleaning — EXCLUDED for this cell: based in Southeast Idaho (Idaho Falls, phone (208) 505-1824); its Boise offer is commercial drone exterior cleaning, not a local Boise residential pressure-washing operator.
- Roto-Rooter Plumbing & Water Cleanup (Boise) — EXCLUDED: national plumbing chain; high-pressure jetting is drain work, not exterior pressure washing.

## Files
- Batch table: day-58-id-boise-zip83709-pressure-washing.md (this file)
- Inserts: day-58-id-boise-zip83709-pressure-washing-inserts.json — 4 businesses + 4 listings
- Leads: day-58-id-boise-zip83709-pressure-washing-leads.json — 3 published emails (Boise Power Clean, LLC; Sol Pressure Washing Boise; Advanced Window Cleaning), each from the business's own website; leads are a separate store and are never written into the businesses table
