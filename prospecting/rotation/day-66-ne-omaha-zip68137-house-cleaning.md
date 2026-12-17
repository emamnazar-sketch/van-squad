# Day 66 — Omaha, NE · ZIP 68137 · House cleaning

Cell researched 2026-12-17 (Day 66 run). Insert-ready: **6 businesses**, **3 leads**.
Category label "House cleaning" verified in js/data.js. No ZIP expansion needed: 6 qualifying businesses serve the 68137 cell (several are themselves based in 68137 — Mint Fresh at 13518 L St and Cano Complete Cleaning at 10910 J St; Immaculate Cleaning explicitly serves Millard). None of the included businesses publishes a ZIP-code service list, so service_zips = ["68137"] for every insert — no ZIPs were invented.
Dedupe: checked programmatically against /tmp/vs_dump_open.json (live DB dump, 5,571 businesses) AND every *-inserts.json in ~/workspace/van-squad/prospecting/ — no name or phone collisions for any insert, and no duplicates within the cell.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Spring Clean Omaha | (402) 333-8787 | House cleaning | Omaha | https://www.springcleanomaha.com/ | scomahane@gmail.com — own website contact section https://www.springcleanomaha.com/ | High — phone, email, and residential house-cleaning offer all on own site; "Omaha's trusted residential cleaning service for over 40 years," weekly/bi-weekly/one-time visits in homes | Own site; Google listing (13241 B St, Omaha, same phone) |
| Immaculate Cleaning Group | (402) 937-9340 | House cleaning | Omaha | http://immaculatecleaning.co/ | none found | High — own site: "House Cleaning in Omaha & Surrounding Areas — Cleaning for kitchens, bathrooms, bedrooms, living spaces, and floors, tailored to your home's needs"; "local, family-owned… We serve Omaha, Bellevue, Council Bluffs, Gretna, Elkhorn, Papillion, Millard"; "Call or text 402-937-9340" on own site | Own site; Google listing (1143 Park Ave, Omaha, same phone) |
| Nicely Clean | (402) 301-9168 | House cleaning | Omaha | https://alwaysnicelyclean.com/ | nicelycleanomaha@gmail.com — own website https://alwaysnicelyclean.com/community | High — own site lists residential Standard Cleaning ("keeps your home feeling good week after week… kitchens, bathrooms, bedrooms, and living areas"), Deep and Move-In/Move-Out cleaning, travel zone "Standard: Omaha, Ralston, Bellevue, Papillion, La Vista, Council Bluffs"; phone + email printed on own site pages | Own site (pricing + community pages) |
| Quiñonez Cleaning | (402) 403-2254 | House cleaning | Omaha | https://www.quinonezcleaning.com/ | none found | High — own site: "We're Quiñonez Cleaning, a locally owned business serving the Omaha metro. We offer standard house cleaning, deep cleaning, and move-in and move-out cleaning for homes and apartments… weekly, biweekly, or monthly cleaning"; "call or text 402-403-2254" on own site | Own site |
| Cano Complete Cleaning | (402) 706-9345 | House cleaning | Omaha | https://www.canocompletecleaning.com/ | carlos@canocompletecleaning.com — own website contact block https://www.canocompletecleaning.com/blog/have-clear-windows-commercial-window-cleaning-service | High — phone and email on own site; based at 10910 J St, Omaha, NE 68137 (own LinkedIn/SBA profile); residential cleaning of bathrooms, bedrooms, living rooms, kitchens and dining rooms for Omaha-metro homeowners (Expertise.com profile); LinkedIn specialties include residential cleaning | Own site; Expertise.com; LinkedIn; SBA profile |
| Mint Fresh Home Cleaning | (402) 312-7467 | House cleaning | Omaha | https://mintfreshhomecleaning.com/ | none found | Medium — headquarters at 13518 L St, Omaha, NE 68137 (its LinkedIn company page, which links its own website mintfreshhomecleaning.com); Google listing at the same 68137 address with phone (402) 312-7467 and home-cleaning business name/website; phone could not be re-confirmed on the business's own website pages fetched (site currently serves guide articles), so confidence is Medium | Google listing; LinkedIn company page |

## Exclusions / dedupe notes

- **Already in directory (skipped, name/phone match):** Grace Home Cleaning (402) 769-0774, Pink Shoe Cleaning Crew (402) 330-0930, Daisy Fresh (402) 733-5570, Bright Delight Housekeeping (531) 541-5635, Adalyn's Cleaning (402) 885-4266, Maids & More (402) 572-6243, Neil's Cleaning Service (531) 721-5097, Hautch Cleaning LLC, Cleaning Ninjas, Personal Housekeeping, Three Sisters Cleaning Services, and other Omaha cleaners already seeded on Days 9–10.
- **Executive Cleaning Services, Inc. (402) 503-3015 on own site)** — excluded: own site offers only specialty services (windows, carpet/upholstery, ducts, gutters, tile, blinds, chandeliers); no general house cleaning / maid service.
- **Omaha Cleaning Connection (402) 800-8199)** — excluded: own site centers on carpet, air-duct and restoration work; general house cleaning could not be confirmed from its own materials.
- **National franchises — excluded:** MaidPro Omaha, The Maids in Omaha, Merry Maids Omaha (68137 address but national franchise), Molly Maid of Omaha, Two Maids, The Cleaning Authority – East Omaha (68137 address but national franchise).
- **House Cleaning Omaha (housecleaningomaha.com, (515) 428-1183)** — excluded: Iowa area-code phone and generic lead-style site; no verifiable local Omaha operator.
- **Miranda's Cleaning (402) 739-7203)** — excluded: template (UENI) site with "come in and see us" storefront language; in-home service not clearly confirmed from its own materials.
- **Price Cleaning Services Omaha** — excluded: no verifiable public phone found on its own website (maidserviceomaha.com did not yield a phone); LinkedIn service-area list including 68137 noted but phone gate failed.
- **Josie's Cleaning (402) 968-3770)** — excluded: no verifiable website/own materials confirming residential in-home service beyond a listing snippet.

## Leads

3 published emails collected (see -leads.json): Spring Clean Omaha, Nicely Clean, Cano Complete Cleaning — each printed on the business's own website, source URL recorded per lead.
