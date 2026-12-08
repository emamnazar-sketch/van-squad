# Rotation Day 57 — Nevada: Las Vegas × Pressure washing × ZIP 89147 (Rotation 2)

- Researched: 2026-12-08 (nightly rotation, Day 57, Rotation 2)
- Cell note: ZIP 89147 is Spring Valley (west Las Vegas — Rainbow Blvd / Flamingo Rd corridor). Pressure washing is inherently mobile — crews bring a rig/equipment to the customer's home or business and wash driveways, siding, patios, sidewalks and buildings on site — confirmed from each business's own materials below.
- Adjacent-ZIP note: no expansion was needed to reach 3+ businesses. Two of the five (ASMR Cleaning, Silver State Pressure Washing Solutions) name Spring Valley explicitly in their own published service areas. The other three serve Las Vegas valley-wide on their own materials; their bases are elsewhere in the valley (89128, North Las Vegas 89081, 89118), noted per business. No business below publishes a ZIP-by-ZIP list, so no ZIP was invented for any business — every service_zips is just the target ZIP.
- Category label verified: "Pressure washing" (exact label used in prior verified cells / ~/workspace/van-squad/js/data.js category set).
- Sources: each business's own website first, then public listings (Google Business, BBB). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data for the Van Squads directory. Phone numbers were taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Preston Pressure Washing LLC | (702) 907-2297 | Pressure washing | Las Vegas | http://prestonpressurewash.com/ | None found — own site offers phone / quote contact only | Medium — own site: local Las Vegas pressure washing company (owner Kayden), reviews on the site describe him pressure washing driveways, back patios and pavers at customers' homes, phone (702) 907-2297 printed on the site; based at 451 Crestdale Ln, Las Vegas. Medium because its own site states Las Vegas coverage without a Spring Valley / 89147-specific list | http://prestonpressurewash.com/ | No name/phone match in the refreshed dedupe baseline (5,013 active, incl. tonight's waves 1–2) or any prospecting file. |
| Patriot Power Washing | (702) 344-9040 | Pressure washing | Las Vegas | https://patriotpowerwashinglv.com/ | None found — own site offers phone / quote form / social links only | Medium — own site: veteran-owned Las Vegas pressure washing company, core service is pressure washing driveways, sidewalks and exteriors at customers' homes and businesses, phone (702) 344-9040 and address 1808 Luxor Lights Ave, North Las Vegas, NV 89081 printed on the site. Medium because its own site frames coverage as Las Vegas generally, with no Spring Valley / 89147-specific list | https://patriotpowerwashinglv.com/ | No name/phone match in the refreshed dedupe baseline or any prospecting file (the baseline's other "Patriot …" businesses are unrelated out-of-state firms with different phones). |
| ASMR Cleaning | (725) 999-6117 | Pressure washing | Las Vegas | https://residentialpressurewashinglasvegas.com/ | None found — own site offers phone / social links only | High — own site: family-owned, locally owned Las Vegas power washing company; residential driveways and commercial facilities washed on site with its own equipment, "Proudly Serving" list explicitly names Spring Valley and Summerlin, phone (725) 999-6117 printed on the site, Las Vegas, NV 89129 base | https://residentialpressurewashinglasvegas.com/ | No name/phone match in the refreshed dedupe baseline or any prospecting file. (A Google listing snippet showed a second number, 702-776-9777, for a mobile-cleaning description; the business's own website prints (725) 999-6117 consistently, so that is the number recorded.) |
| APO Power Washing Services | (702) 355-1774 | Pressure washing | Las Vegas | https://apopowerwashing.com/ | info@apopowerwashing.com — published on the business's own website (page footers, e.g. its restaurant pressure-washing page) | High — own site: professional residential and commercial exterior cleaning across the Las Vegas metro — pressure washing, concrete cleaning, storefront cleaning at customers' properties — address 5725 S Valley View Blvd Suite 7, Las Vegas, NV 89118 (immediately east of Spring Valley), phone 702-355-1774 and email both printed on the site's own pages | https://apopowerwashing.com/restaurant-pressure-washing/ | No name/phone match in the refreshed dedupe baseline or any prospecting file. Email is a LEAD only — recorded in the leads file, never on the profile. |
| Silver State Pressure Washing Solutions, LLC | (702) 577-5985 | Pressure washing | Las Vegas | https://www.silverstatepressurewashingsolutions.com/ | Giovani@silverstatepw.com — published on the business's own website (footer, site-wide) | High — own site: dedicated pressure washing company (hot water pressure washing for driveways, patios, pool decks, houses, buildings, sidewalks per its BBB profile), its own "Areas We Serve" list explicitly names Spring Valley, phone 702-577-5985 and email both printed on the site; BBB rating A+ | https://www.silverstatepressurewashingsolutions.com/commercial/hotel-pressure-washing | No name/phone match in the refreshed dedupe baseline or any prospecting file. Email is a LEAD only. |

## Dedupe

- Refreshed dedupe baseline (/tmp/all_active.json, 5,013 active businesses, including tonight's waves 1–2 and the 89115 Las Vegas pressure-washing cell): name and phone check for every included business (Preston Pressure Washing LLC / 907-2297, Patriot Power Washing / 344-9040, ASMR Cleaning / 999-6117, APO Power Washing Services / 355-1774, Silver State Pressure Washing Solutions, LLC / 577-5985) returned no matches.
- Prospecting folder grep (all of ~/workspace/van-squad/prospecting/) for every included name and phone: no matches.
- No name or phone is repeated within this batch.

## Dedupe skips

- Pressure Washing Express — (702) 848-2222 — SKIPPED: already in the live DB from tonight's 89115 pressure-washing cell (service_zips ['89115']). Same name + same phone = skip.
- Power Wash America — (702) 518-0503 — SKIPPED: already in the live DB from tonight's 89115 pressure-washing cell. Same name + same phone = skip.
- Vegas Premiere Pressure Cleaning — (725) 254-2670 — SKIPPED: already in the live DB from tonight's 89115 pressure-washing cell. Same name + same phone = skip.

## Excluded (checked, did not pass the gates)

- Element Pressure Washing — EXCLUDED: no own website found, and its public phone could not be verified cleanly — the Google listing shows (702) 884-2832 while the Clark County business-license record (July 2022) shows (702) 343-9257. Based at 6997 Westbrook Ave, Las Vegas (89147), but with two conflicting numbers and no own materials confirming on-site service, it fails the verifiable-phone gate.
- Just Windows — (702) 731-6752 — EXCLUDED: window cleaning is the primary trade by name and materials (serving Las Vegas since 1982); pressure washing is a secondary line.
- Busy B Groundskeeper & Floor Care — (702) 330-1300 — EXCLUDED: commercial janitorial / grounds / floor-care company by name and primary trade; pressure washing is one specialty line among many.
- NV Landscapes LLC — (702) 817-0213 — EXCLUDED: a licensed landscape contractor by name and primary trade; its own pressure-washing page states it is "not a mobile wash truck."
- MintBin — (702) 996-6468 — EXCLUDED for this category: trash-bin cleaning/sanitizing is the primary business; pressure washing is a secondary add-on page.
- Clean Advantage Pressure Washing — (909) 204-8052 — EXCLUDED: no own website found (Google/Instagram only) and the only public phone is an out-of-state (909) number; the name also collides with an unrelated Maryland cleaning corporation.
- HustleMusclePressureWashingCo — (832) 417-8258 — EXCLUDED: Houzz-only profile with an out-of-state (832) phone and no own website or verifiable local Las Vegas phone.
- Power Wash Las Vegas Pros — EXCLUDED: generic valley-wide marketing copy on its own About page and no verifiable local phone confirmed from its own materials in this pass.
- Pressure Washer Repairs Unlimited — (702) 848-7250 — EXCLUDED: a pressure-washer repair / equipment-supplier listing, not an on-site washing service operator.

## ZIP note

- 89147 is the target ZIP for all five businesses.
- None of the five publishes a ZIP-by-ZIP service list (ASMR Cleaning and Silver State publish community-name lists that include Spring Valley), so each service_zips contains only "89147" — no ZIP was invented for any business.
- Email leads: 2 of the 5 businesses publish an email address on their own websites (APO Power Washing Services, Silver State Pressure Washing Solutions, LLC), so the matching leads file contains 2 entries. Preston Pressure Washing LLC, Patriot Power Washing and ASMR Cleaning publish no email.
- Count: 5 businesses, 5 listings, 2 published-email leads. Inside the 5–9 target; no adjacent-ZIP expansion was needed.

## Files

- Batch table: day-57-nv-las-vegas-zip89147-pressure-washing.md (this file)
- Inserts: day-57-nv-las-vegas-zip89147-pressure-washing-inserts.json — 5 businesses + 5 listings, exact Day-56 shape, fresh UUIDs
- Leads: day-57-nv-las-vegas-zip89147-pressure-washing-leads.json — 2 published emails, each taken from the business's own website; leads are a separate store and are never written into the businesses table
