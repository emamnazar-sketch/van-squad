# Rotation Day 72 — Missouri: Ballwin × Pressure washing × ZIP 63021

- Researched: 2026-12-23 (nightly rotation, Day 72, Rotation 2, Missouri)
- Count: 5 businesses
- Category label: "Pressure washing" (exact label as assigned for this cell)
- Sources: each business's own website first, then public listings. Public information only.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.

## ZIP note
ZIP 63021 covers Ballwin and Ellisville. Two businesses are based in 63021 itself (Stickman in Ballwin, Power Washing Pros STL in Ellisville — city recorded honestly as Ellisville). The cell reached 5 without needing a formal expansion, but three additional qualifying operators are included on service-area grounds, noted per row: H2O Power Washing is based in Ballwin's adjacent 63011 ZIP and lists Ballwin first in its own service areas; Bright Box (Chesterfield base) and CleanPro (Wildwood base) both publish dedicated Ballwin service pages / Ballwin in their own service areas. No business stated additional service ZIPs on its own materials, so service_zips is ["63021"] only for every entry.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Stickman PowerWash LLC | (636) 628-8418 | Pressure washing | Ballwin | http://stickmanpowerwash.com/ | stickmanpowerwash@gmail.com — published on its own website (footer, same URL) | High — own site offers residential/commercial pressure washing (concrete, deck, etc.) performed at the customer's property, with phone and email on the site; listings give its address as 545 Lemonwood Dr, Ballwin, MO 63021 — in the target ZIP itself | Business's own website + Google/public listings | No name or phone match in any prospecting file or in day72-dump-opening.json (5,985 rows) |
| Power Washing Pros STL | (636) 368-6655 | Pressure washing | Ellisville | https://powerwashingprosstl.com/ | info@powerwashingprosstl.com — published on its own website (footer/contact, same URL) | High — own site offers residential and commercial power washing at homes/businesses, and publishes its address as 151 Tartan Green Blvd, Ellisville, MO 63021 — in the target ZIP itself, with phone and email on the site | Business's own website | No exact name or phone match in prospecting files or the day72 dump; a similarly named "Mr-Suds Power Washing PROs" in CT is a different business with a different phone |
| H2O Power Washing | (636) 448-8680 | Pressure washing | Ballwin | http://www.h2opower-washing.com/ | nathanhabhab@gmail.com — the contact email published on its own website (contact section, same URL) | High — own site: locally owned since 2013, residential/commercial power washing at the property, phone on the site; its own address is 382 Sunfield Place, Ballwin, MO 63011 (adjacent Ballwin ZIP) and its own service-area list names Ballwin first | Business's own website | No name or phone match in any prospecting file or in day72-dump-opening.json |
| Bright Box Pressure Washing | (636) 222-0677 | Pressure washing | Chesterfield | https://brightboxclean.com/near-me/pressure-washing-ballwin-mo/ | info@brightboxclean.com — published on its own website (Ballwin page / business footer, same URL) | High — own Ballwin page: "We bring professional pressure washing services to homes and businesses across Ballwin" (house, roof, concrete, gutter), phone and email on the site; base address published on its own site is 100 Chesterfield Business Pkwy, Chesterfield, MO 63005, so city is recorded as Chesterfield | Business's own website | No name or phone match in any prospecting file or in day72-dump-opening.json |
| CleanPro Power Washing | (636) 686-7137 | Pressure washing | Wildwood | https://www.cleanprostl.com/ | — none published on its own site (contact form / phone only) | High — family-owned power washing company; own site publishes a dedicated Ballwin house-washing page ("talk to our Ballwin power washing professionals by calling 636-686-7137") and describes its team arriving at the home; base published on its own site is 17301 Manchester Rd, Wildwood, MO 63038, so city is recorded as Wildwood | Business's own website (Ballwin page: https://www.cleanprostl.com/house-washing/ballwin-mo/) + public listing | No exact name or phone match in prospecting files or the day72 dump; unrelated "CleanPro" substrings in other-state dumps are different businesses/phones |

## Dedupe
- Grepped every name and phone above against ALL files in ~/workspace/van-squad/prospecting/ AND ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows): no same-name or same-phone matches. Near-name hits checked and cleared: "Mr-Suds Power Washing PROs" (Simsbury, CT, (860) 263-9031) is not Power Washing Pros STL.
- No name or phone is repeated within this batch.

## Excluded (checked, did not pass the gates)
- Home Services Co — Ballwin pressure-washing page — EXCLUDED: national call-center style operator, (888) 700-4001, generic multi-market booking, no local operator identified.
- Redline (ballwin-mo.redlineec.com) / Hydro Softwash — EXCLUDED: lead-gen booking network ("Coverage in 50 States", (877) 358-5047, "we book a crew"), not a local operator.
- Shack Shine (St. Louis) — EXCLUDED: national franchise, not a local Ballwin operator for this cell.
- Window Genie of Ballwin — EXCLUDED: national Neighborly franchise listing; pressure washing is one of many franchise services, no distinct local operator verified.
- ValuePro Cleaning Missouri (Ballwin, (314) 949-5145) — EXCLUDED for this cell: listed as a general cleaning service; pressure washing at the customer's home could not be confirmed from its own materials.
- Extra Step Cleaning (Ballwin) — EXCLUDED: house-cleaning company, not a pressure-washing operator.

## Files
- Batch table: day-72-mo-ballwin-zip63021-pressure-washing.md (this file)
- Inserts: day-72-mo-ballwin-zip63021-pressure-washing-inserts.json — 5 businesses + 5 listings
- Leads: day-72-mo-ballwin-zip63021-pressure-washing-leads.json — 4 published emails (Stickman, Power Washing Pros STL, H2O, Bright Box), each from the business's own website; leads are a separate store and are never written into the businesses table
