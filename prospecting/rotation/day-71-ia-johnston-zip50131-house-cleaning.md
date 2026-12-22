# Day 71 — Iowa | Johnston | ZIP 50131 | House cleaning

Cell: IA / Johnston / 50131 / "House cleaning" (exact label per task brief)
Date researched: 2026-12-22 (Day 71, rotation 2)
Method: Public information only — business's own website first, then public listings (Google Business). No insertion performed by this worker.

ZIP note: Target ZIP 50131 on its own yielded fewer than 3 qualifying NEW businesses — Johnston's own house-cleaning roster is dominated by national franchises (excluded) and by metro companies already claimed tonight in other Day 71 cells or already in the DB (see Excluded). Per the brief, the cell expanded to the adjacent ZIP 50111 (Grimes, directly north of Johnston): two of the three included businesses are Grimes-based, and each one's own published service area covers Johnston (Polk County / Des Moines metro / surrounding areas). No included business publishes a ZIP-code service list on its own materials (they list cities/counties/areas), so service_zips is ["50131"] only for every entry. Note: Johnston 50131 Handyman was covered Day 17 — this is a different category, and no business already in the DB was re-included regardless of category (see Dedupe).

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Top Maid | (515) 676-4506 | House cleaning | Johnston | https://mytopmaid.com/ | info@mytopmaid.com — https://mytopmaid.com/ | Medium — Own site says "locally owned", offers premium house cleaning / recurring / deep / move-in-out cleaning in customers' homes, says it serves Des Moines, Urbandale, Ankeny, Waukee, West Des Moines "and surrounding communities" and provides house cleaning "throughout the Des Moines metro" (Johnston is an inner metro suburb between Urbandale and Ankeny, but is not named on the site — hence Medium); phone and email both printed on the site | Own website https://mytopmaid.com/ ; Google listing (4522 83rd St, Urbandale, same phone) |
| Luna Happy Cleaners LLC | (515) 770-2512 | House cleaning | Johnston | https://www.lunahappycleaners.com/ | None published found (site shows a "Click to reveal email" control; no address published in readable form — not collected) | Medium — Adjacent-ZIP (Grimes 50111) expansion: own site says "local owner and operated", fully insured, prints phone (515) 770-2512 and Grimes address, and states "area we serve: Polk County and surrounding areas" — Johnston is in Polk County directly south of Grimes; Google listing categorizes it as Cleaning Service / In-Home Service with the same phone — own site does not name Johnston or detail residential services, hence Medium | Own website https://www.lunahappycleaners.com/ ; Google listing (2813 SE Cobblestone Dr, Grimes) |
| Veronica's Cleaning Service | (515) 974-7106 | House cleaning | Johnston | https://veronicascleaning.net/ | None published found | Medium — Adjacent-ZIP (Grimes 50111) expansion: own site says "We Provide House Cleaning, Commercial Cleaning, Office Cleaning, Move In & Move Out Cleaning", describes itself as a family-owned company offering residential cleaning "in West Des Moines and surrounding areas" and lists "Grimes, Waukee, West Des Moines & more" — Johnston borders Grimes to the south but is not named on the site, hence Medium; phone +1 515-974-7106 printed on the site | Own website https://veronicascleaning.net/ ; Google listing (2904 SE Liberty Dr, Grimes, same phone) |

## Dedupe

- Grepped every candidate name AND phone against ALL files in ~/workspace/van-squad/prospecting/ (including tonight's Day 71 files) AND ~/workspace/van-squad/prospecting/rotation/day71-dump-opening.json (5,929 businesses).
- Result: No matches for any included business by exact name or phone in the DB dump or in any Day 71 inserts file.
- Near-name check (not a duplicate): the DB/prospecting files contain "The Top Maid" of Spring, TX — (346) 831-2228, thetopmaid.com — a different business with a different name, phone, and website from Urbandale's Top Maid (mytopmaid.com, (515) 676-4506).
- Duplicate exclusions from this grep are listed under Excluded (Diamond, Luna Comercial, A Clean Slate, Rodan, Clean Club, Heartland, Queen of Clean, Maid to Clean, Mary's, Clean It, phClean).

## Excluded

- Diamond House Cleaning Iowa — (515) 513-3187 — DUPLICATE tonight: already included in Day 71 Ankeny, Des Moines 50309, and West Des Moines cells, even though its own site has a dedicated Johnston page.
- Luna Comercial Cleaning LLC — (515) 400-7514 — DUPLICATE tonight: already included in Day 71 Des Moines 50309 and West Des Moines cells (it also has a Johnston location page).
- A Clean Slate Maid & Maintenance Service — (515) 577-2392 — DUPLICATE tonight: Day 71 Des Moines 50309 and West Des Moines cells (its FAQ lists Johnston in its service area).
- Rodan Cleaning — (515) 276-1618 — DUPLICATE tonight: Day 71 Ankeny cell (it also has a Johnston house-cleaning page).
- The Clean Club — (515) 339-6391 — DUPLICATE tonight: included in the Day 71 Clive 50325 cell, even though its own site lists Johnston in "Where we work" and publishes thecleanclub515@gmail.com.
- Heartland Home Cleaning — (515) 512-5122 — DUPLICATE tonight: included in the Day 71 Clive 50325 cell, even though its own site has a dedicated Johnston page and publishes info@heartlandhomecleaning.com.
- The Queen of Clean — (515) 528-8723 — DUPLICATE: already in the DB (service_zips ["50265"]), even though its own site explicitly lists Johnston among the communities it serves.
- Maid to Clean — (515) 867-1564, Urbandale — DUPLICATE by name: a "Maid to Clean" is already in the DB ((208) 855-0800, Meridian, ID ZIP 83642); same-name = skip per the dedupe rule. Its own site also returned no extractable content in this run.
- Mary's Cleaning Care Inc — (515) 270-1612 — DUPLICATE tonight: Day 71 Des Moines 50309 cell.
- Clean It, Inc. — (515) 508-1214 — DUPLICATE tonight: Day 71 Des Moines 50309 cell (its own site lists Johnston among served areas).
- phClean — already in the DB (e.g. (515) 985-2929 / (515) 954-7521) — duplicate.
- Molly Maid of Des Moines — (515) 532-5240, 5765 Merle Hay Rd, Johnston — national franchise; excluded per brief (consistent with prior Iowa cells).
- MaidPro of Des Moines — (515) 505-3996, 5525 Merle Hay Rd #115, Johnston — national franchise; excluded per brief (also excluded in Day 17 and Day 71 Ankeny cells).
- The Cleaning Authority - Des Moines — (515) 393-2787 — national franchise; excluded per brief.
- CottageCare Des Moines — national chain, only a 1-800 number published; excluded.
- Merry Maids / Two Maids / The Maids — national franchises; excluded per brief.
- Clean Stories LLC — (515) 240-7824, 5215 NW 106th St, Johnston — own domain cleanstoriesiowa.com now resolves to a BookingKoala platform page, not the business's own house-cleaning materials; no own-materials confirmation.
- The Apex Group IA, LLC — (515) 550-4590, Johnston — own website is a fix-and-flip / renovation business, not a house-cleaning service, despite its Google "Cleaning Service" category.
- Eco-Cleaning Services — (515) 999-5003, Grimes — own site offers carpet, furniture, rug, tile, and window cleaning only, not general house cleaning; its site also shows a placeholder email (info@mysite.com), which was NOT collected as a lead.
- Ole's Sparkle & Shine Cleaning — (515) 450-3626, 6480 Merle Hay Rd, Johnston — phone/address appear only on a Google listing; no website or own materials found confirming house cleaning at customers' homes.
- Spotless Cleaning — Urbandale, spotlesscleaningiowa.com — family-run Central Iowa cleaner, but no verifiable public phone was found on its own site or Google listing; excluded per the no-verifiable-phone rule.
- Family Maids Cleaning and Organizing — (515) 205-4017, Ankeny — no website or own materials found, and Johnston service could not be confirmed.
- Pressure Point Cleaners — already in the DB ((515) 451-9311) and is a pressure-washing business, not house cleaning.
- Iowa CTS Cleaners (Grimes) — crime/trauma-scene decontamination, not house cleaning.
- HomeAdvisor / Angi / Turno / Homeaglow listings — lead-gen / marketplace platforms, not businesses; excluded.

## Leads

1 published email collected (see matching -leads.json):
- Top Maid — info@mytopmaid.com — published on its own website https://mytopmaid.com/

## Files written (no insertion by this worker)

- day-71-ia-johnston-zip50131-house-cleaning.md (this file)
- day-71-ia-johnston-zip50131-house-cleaning-inserts.json — 3 businesses + 3 listings
- day-71-ia-johnston-zip50131-house-cleaning-leads.json — 1 lead
