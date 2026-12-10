# Day 59 — UT, West Jordan, ZIP 84084, House cleaning

Cell: Utah | West Jordan | 84084 | House cleaning (exact label verified in js/data.js)
Count: 7 businesses. No ZIP expansion needed (≥3 found in West Jordan / 84084).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Cleaning Mama | (801) 396-5083 | House cleaning | West Jordan | https://www.cleaningmamautah.com/ | — none published on its own site that could be verified | High — own site: professional house cleaning for homes in Utah, own-site address "7533 Center View Court, West Jordan, UT, 84084" and phone +1 801-396-5083 printed on its own site | Business's own website + Google listing (same address/phone) | No match in day59 dedupe names/phones, tonight's skip list, or prospecting grep |
| Opulence Cleaning Service | (801) 910-8580 | House cleaning | West Jordan | https://www.opulencecleaningservice.com/ | — none published on its own site that could be verified | High — own site: regular/deep/move-in-out home cleaning ("clean your home from top to bottom"), phone 801-910-8580 on own site; Google listing address in West Jordan with In-Home Service category | Business's own website + Google listing | No dedupe match by name or phone |
| C&H House Cleaning | (385) 900-6837 | House cleaning | West Jordan | http://www.chhousecleaning.com/ | — none fully published that could be verified (masked address on a lead list was not used) | High — own site: residential, deep and move-in/out cleaning, "treat every home with respect," phone 385-900-6837 on own site; Google listing address 8486 S 2880 W, West Jordan | Business's own website + Google listing | No dedupe match by name or phone. Note: this business was excluded from the Day-59 South Jordan 84095 cell only because its site did not confirm South Jordan service; here West Jordan is its base city, so the gate is met |
| Bella's Cleaning Club | (385) 299-9781 | House cleaning | West Jordan | https://bellascleaningclub.com/ | contact@bellascleaningclub.com — own site: https://bellascleaningclub.com/ | High — own site (titled "House Cleaning Services West Jordan"): residential cleaning / full house cleaning for homeowners, based at 6496 W 7735 S, West Jordan, phone (385) 299-9781 and email on own site, site states it provides services in West Jordan | Business's own website + Google listing (same address/phone) | No dedupe match by name or phone |
| Dirt Be Gone | (385) 360-8031 | House cleaning | West Jordan |  | dirtbegoneutah@gmail.com — ProvenExpert profile: https://www.provenexpert.com/en-us/dirt-be-gone/ | Medium — ProvenExpert profile: "provides reliable and professional house cleaning services," address 2758 West 7420 South, West Jordan, UT 84084, phone +1 385-360-8031 and email published on the profile; no own website found | ProvenExpert public profile | No dedupe match by name or phone |
| Premium House Cleaning | (801) 906-9284 | House cleaning | West Jordan |  | — none published that could be verified | Medium — Google listing: name is house cleaning, secondary category In-Home Service, address 7163 S 2420 W, West Jordan, phone (801) 906-9284; no own website found | Google listing | No dedupe match by name or phone |
| GGK Cleaning Services | (801) 648-0338 | House cleaning | West Jordan |  | — none published that could be verified | Medium — Google listing in West Jordan (3698 W 8660 S), phone (801) 648-0338, and the business appears in the West Jordan house-cleaning-services list; no own website found | Google listing + West Jordan house-cleaning list | No dedupe match by name or phone |

## Exclusions / dedupe skips

- Queen of Maids — (385) 213-3150 — SKIPPED (dedupe): exact name is in day59-dedupe-names.txt (already in the directory from the Day-3 Las Vegas cell; also noted as a duplicate in the Day-59 Draper and Murray batches). Its published email contact@queenofmaids.com was therefore not re-collected.
- Alaz Services / ALAZ services — on tonight's skip list (already collected tonight); not re-researched.
- Wasatch Cleaners, Real Clean, Upkeep Cleaning Company — on tonight's skip list; not re-researched.
- Nikki's Speedy Clean, LLC — (385) 246-9844, West Jordan Google listing — EXCLUDED: Google-listing-only, no own website or second public source found to confirm house cleaning in customers' homes from its own materials.
- Evolution Cleaning Services — (801) 577-2681, West Jordan Google listing — EXCLUDED: Google-listing-only, generic "Cleaning Service" only; no source confirming residential house cleaning.
- The Strong Arm Cleaning Service — (385) 285-4510, West Jordan Google listing — EXCLUDED: could not be separated from a same-named Canadian cleaning company and a separate "Strong Arm Mobile Detail" business; house-cleaning confirmation from its own materials was not verifiable.
- IM Multiservices Plus LLC — (385) 376-2442 — EXCLUDED: general multiservices, house cleaning at homes not confirmed from its own materials.
- Clean It Right — (801) 288-8899 — EXCLUDED: its own site is pressure washing, not house cleaning.
- Jet Stream Utah, Sharon Z Enterprises — EXCLUDED: no verifiable confirmation of residential house cleaning in customers' homes.
- Mk Cleaning Servicee — EXCLUDED: referral/lead-gen desk that routes callers to independent contractors, not a local operator.

## Files

- Inserts: day-59-ut-west-jordan-zip84084-house-cleaning-inserts.json — 7 businesses + 7 listings, exact specified field set, service_zips ["84084"] for all (no business published additional service-area ZIP numbers; city lists were not converted into invented ZIPs).
- Leads: day-59-ut-west-jordan-zip84084-house-cleaning-leads.json — 2 published emails (Bella's Cleaning Club from its own website; Dirt Be Gone from its ProvenExpert profile).
- No DB insert, no data.js edit, no git, no images (coordinator's central steps).
