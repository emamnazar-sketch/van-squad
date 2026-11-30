# Rotation Day 49 — Maryland: Glen Burnie × Mobile auto detailing × ZIP 21061

- Researched: 2026-11-30 (nightly rotation, Day 49)
- Cell: MD | Glen Burnie | 21061 | Mobile auto detailing (exact label)
- Sources: each business's own website first, then public listings (Google Business / places listings). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- ZIP note: No expansion needed — 5 qualifying businesses found. Medicar is based in Glen Burnie (21061); the other four are mobile operators whose own materials explicitly name Glen Burnie (Auto Spa, Spankin' Clean, Total Recon) or state mobile service throughout Maryland (Premier Auto Shine), so they cover 21061 as part of their stated service area. No business published a specific ZIP list, so service_zips = ["21061"] only for all.
- Status: PREPARED, NOT INSERTED (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Medicar Auto Detailing L.L.C. | (443) 678-5472 | Mobile auto detailing | Glen Burnie | https://www.medicarautodetailing.com/ | — none published on own site checked | High — own site: "Mobile Car Detailing Based In Glen Burnie, Maryland", "we bring professional car detailing in Glen Burnie right to your driveway—whether you're at home, work, or anywhere in between", phone 4436785472 on the site; places listing address 7809 Foxfarm Ln, Glen Burnie, MD 21061 | https://www.medicarautodetailing.com/ | No match in day-49 dedupe baseline (names/phones, verified programmatically) or prospecting grep |
| Auto Spa Detailing DMV | (844) 405-6492 | Mobile auto detailing | Glen Burnie | https://autospadetailingdmv.com/ | support@autospadetailingdmv.com — https://autospadetailingdmv.com/ (Contact block on own homepage) | High — own Glen Burnie page: "Yes — we're fully mobile and self-contained", "We bring professional, no-shortcut detailing right to your home", "We detail cars all across Glen Burnie", phone +1 (844)-405-6492 in the page's contact block | https://autospadetailingdmv.com/glen-burnie-auto-detailing | No match in baseline or prospecting grep |
| Spankin' Clean Mobile Detailing | (240) 649-7870 | Mobile auto detailing | Glen Burnie | https://spankincleandetailing.com/ | — none published on own site checked | High — own site: "Mobile Auto Detailing in Southern Maryland That Comes To You", "We come to your home or office", service-area list explicitly includes Glen Burnie, phone 240-649-7870 on the site | https://spankincleandetailing.com/ | No match in baseline or prospecting grep |
| Total Recon Automotive Reconditioning | (301) 518-0617 | Mobile auto detailing | Glen Burnie | https://totalrecondetailing.com/ | — none published on own site checked | Medium — own site's description offers "in-shop and mobile detailing" and the site states "We serve Millersville, Annapolis, Glen Burnie, Bowie, Odenton, Severna Park, Crofton", phone (301) 518-0617 on the site; mobile is an offered service alongside its Millersville shop rather than the whole model | https://totalrecondetailing.com/ | No match in baseline or prospecting grep |
| Premier Auto Shine | (410) 972-1499 | Mobile auto detailing | Glen Burnie | https://premierautoshine.org/ | info@premierautoshine.org — https://premierautoshine.org/ (contact block on own site) | Medium — own site: "Professional mobile detailing delivered to your home, workplace, or preferred location throughout Washington, DC, Maryland, and Virginia", phone +1 (410) 972-1499 and email on the site; Maryland-wide mobile model, no Glen Burnie-specific page found, and the site's firewall blocked a direct fetch at check time so evidence is from its own indexed site text | https://premierautoshine.org/ | No match in baseline or prospecting grep |

## Dedupe
- Checked against ~/workspace/van-squad/prospecting/rotation/day-49-dedupe-baseline.json (4,345 names/phones, including tonight's Waves 1–2 inserts): no name or phone match for any of the 5 above (verified programmatically).
- Grepped ~/workspace/van-squad/prospecting/ for every candidate name and phone: no matches (the only "auto spa" grep hit is an unrelated Allentown exclusion line for "Panda Auto Spa Detailing").
- Tonight's earlier Baltimore-area detailers were all skipped as duplicates for this cell: True Detail, DB Detail LLC, Meticulous Detailing LLC, CM Mobile Detail, World Class Auto Detail, Dave's Detailing, Premium Details, XDealer Detailing (Wave 1, Baltimore 21224) and Vex Auto Maryland, Advance Detailing LLC, FM Car Detailing, Prestige Mobile Detailing, Buff Brothers Auto Detailing, Immaculate Detailing, Encore Mobile Detailing (Wave 2, Dundalk 21222).

## Excluded (checked, did not pass the gates)
- Crown Mobile Car Detailers Of Glen Burnie, 7150 E Furnace Branch Rd, Glen Burnie, (443) 516-9837 — EXCLUDED: places-listing entry only; no verifiable own website/materials confirming mobile service found (name alone is not confirmation).
- Cruz's Auto Detailing, 56 Glen Ridge Rd, Glen Burnie, (202) 873-4657 — EXCLUDED: own site could not be fetched at check time, so mobile/on-site service could not be confirmed from its own materials.
- The Wax Shop, 805 Crain Hwy S, Glen Burnie 21061 — EXCLUDED: fixed Glen Burnie shop (pickup/drop-off only), no mobile come-to-you service.
- BB Auto Spa / All Star Collision & Auto Care (550 Crain Hwy N), Proform Auto LLC, Rad Wraps, Optical Appeal LLC, Jbcustomgarage, Andy's Car Detailing (Pasadena) — EXCLUDED: fixed shops; no mobile service confirmed from their own materials.
- Shine With Us Together We Shine LLC, K & K Exotic Detailing, Cleaning La Chama — EXCLUDED: places-listing entries only; no verifiable own website/materials confirming mobile service found (K & K was also excluded in tonight's Baltimore cell for the same reason).
- EliteShine Mobile Detailing, Glen Burnie 21060, (410) 300-6024 — EXCLUDED: BBB service-area list does not include Glen Burnie and no own site confirming the phone + mobile service for this operator could be verified (several unrelated businesses share the name).
- Agile Detailing and Services, 8908 Michelle Ln, Glen Burnie 21061, (443) 949-6930 — EXCLUDED: BBB/HomeAdvisor listings only; no mobile/on-site confirmation found in its own materials, and a listing notes the pro may not be in business.
- Flagship Carwash, Roy's Car Wash, Showroom Shine Car Wash, Tint World (Glen Burnie) — EXCLUDED: fixed car-wash / national chain locations, not mobile operators.

## Leads
- 2 published emails collected (see -leads.json): Auto Spa Detailing DMV, Premier Auto Shine. Emails are leads only — never written into the businesses table or profiles.
