# Day 68 — Oklahoma, Lawton · ZIP 73505 · House cleaning

Cell researched 2026-12-19 (Day 68 run, rotation 2). Insert-ready: **3 businesses**, **0 leads**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js (`{ name: 'House cleaning', ... }`).
ZIP expansion note: 73505 itself yields only one qualifying operator (Kingdom Keepers Cleaning, whose own site gives its location as Lawton, OK 73505). The cell was expanded to adjacent Lawton ZIPs in the same city for the other two: Merry Maids of Lawton is based in 73501 and Lawton Cleaning Services is headquartered in 73507 (per its own LinkedIn) and serves Lawton within a 25-mile radius — noted per business below. No ZIPs were invented: service_zips use only the target ZIP plus, for Merry Maids, its own published base ZIP 73501.
Dedupe: checked day68-dump-opening.json (5,681 rows), day68-dedupe-names.txt / day68-dedupe-phones.txt, every prior file under ~/workspace/van-squad/prospecting/, and tonight's day-68-*-inserts.json for name and phone. None of the three below collides (no name or phone match anywhere).

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Kingdom Keepers Cleaning | (580) 595-9515 | House cleaning | Lawton | https://kingdomkeeperscleaning.com/ | None published found — own site uses an estimate-request form, no readable email recorded rather than guessed | High — own site has a dedicated "Residential Cleaning" section ("clean your home", whole-home cleaning, vacuuming/mopping, sanitizing bathrooms), plus move-out cleaning, prints "(580) 595-9515" and gives its location as "Lawton, OK 73505" (the target ZIP itself); family-owned, headquartered in Lawton, licensed/bonded/insured per its own site; Google listing (1218 NW 31st St, Lawton) matches name and phone | Own website https://kingdomkeeperscleaning.com/ ; Google listing |
| Merry Maids of Lawton | (580) 217-2290 | House cleaning | Lawton | https://merrymaids.com/home-cleaners-lawton-ok | None published found — franchise site uses a quote form, no readable local email recorded | High — its own Lawton franchise page ("Merry Maids of Lawton and Fort Sill") offers professional home cleaning, move-in/move-out cleans for Fort Sill PCS moves, lists service area "Lawton", and prints "Merry Maids of Lawton, 1311B W Gore Blvd, Lawton, OK 73501. 5802172290" (adjacent ZIP 73501 expansion, same city); independently owned and operated local franchise, cleaners insured and bonded per the page | Own franchise page https://merrymaids.com/home-cleaners-lawton-ok |
| Lawton Cleaning Services | (580) 583-6262 | House cleaning | Lawton | https://www.lawtoncleaningservices.com | None published found — own site uses call/text and a quote form, no readable email recorded | Medium — own site offers residential cleaning in Lawton ("routine house cleaning, deep cleaning, or move-out cleaning", weekly/bi-weekly/monthly, cleaners come to the home), states "Serving Lawton, Oklahoma up to a 25 mile radius", and prints "(580) 583-6262" in its footer; marked Medium because its own LinkedIn post shows a near-identical number ending -6263, so the own-site -6262 was used as authoritative but the discrepancy is noted; HQ Lawton 73507 per its LinkedIn (adjacent ZIP, same city) | Own website https://www.lawtoncleaningservices.com ; business LinkedIn page |

## Leads (0)

None. None of the three qualifying businesses publishes a readable email address on the pages checked, so the leads file is an empty array rather than any guessed address. (The one published email found in this cell — info@sparklingclean.services — belongs to an excluded commercial-only business, so it was not collected.)

## Dedupe / exclusion notes

- **No duplicates found** for any of the three above against the opening DB dump, the day-68 dedupe name/phone lists, all prior prospecting files, or tonight's earlier day-68 cells.
- **Sparkling Clean Services** — (580) 699-2486 — own site (sparklingclean.services) is commercial-only: "Commercial Cleaning Services / Janitorial Services", office, medical, government and institutional cleaning, no residential/house cleaning offered. Excluded: commercial-janitorial-only.
- **A1 Janitorial Services** — (580) 351-0297 — own site says it handles "commercial cleaning and Janitorial Service needs" for credit unions, medical facilities and big-box retailers. Excluded: commercial-janitorial-only.
- **Roloff Commercial Services, Inc.** — (580) 678-5311 — commercial janitorial by name and own site. Excluded: commercial-janitorial-only.
- **Homesheen (house-cleaning-services.com)** — Lawton page offers real residential cleaning but the only phone is the toll-free (877) 549-4411. Excluded: toll-free-only, no local operator number.
- **The CoBuilders / CleanSpace / Homeaglow** — national lead-gen / matching platforms that pair requests with unnamed local cleaners, no local operator of their own. Excluded per rules.
- **ServiceMaster of Lawton** — (580) 357-9513 — Google listing flagged "Possibly Temporarily Closed", website is a bit.ly short link, and the business is disaster restoration / janitorial-led rather than a verifiable house-cleaning operator. Excluded on verification.
- **Professional Cleaning Services (lawtonpcs.com)** — (580) 353-5550 — Google listing flagged "Possibly Temporarily Closed" and no residential house-cleaning service could be confirmed from its own materials. Excluded on verification.
- **Alyssa's Housekeeping** — (580) 583-7542 — based in Cache, OK (not Lawton), and its UENI site could not be fetched to confirm Lawton residential service from its own materials. Excluded on verification / city fit.
- **Scrubbles Bubbles** — Facebook-only presence, phone is a non-local (702) number. Excluded: no verifiable local phone / no own materials confirming house cleaning.
- **Gleaves Cleaning and Restoration (clearcowindows.com)** — window cleaning / restoration-led, not house cleaning. Excluded on category fit.
- Dry cleaners (Top Cleaners, DJ's Cleaners, Friendly Cleaners, Young's, Jenne's, Ok Cleaners) — storefront laundry/dry-cleaning only, not house cleaning. Excluded.

## Cell-result summary

OK × Lawton × 73505 × House cleaning: **3 insert-ready NEW businesses (2 High, 1 Medium), 0 email leads.** Adjacent-ZIP expansion within Lawton (73501 / 73507 bases serving the whole city) was used for two businesses, as noted above — the target ZIP alone yielded only one qualifier, and Lawton's remaining cleaning market is commercial-janitorial, dry-cleaning storefronts, or national lead-gen platforms.
