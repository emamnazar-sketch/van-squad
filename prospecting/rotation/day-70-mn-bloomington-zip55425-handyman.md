# Day 70 — Minnesota | Bloomington | ZIP 55425 | Handyman
- Cell: MN / Bloomington / 55425 / "Handyman" (exact label verified in ~/workspace/van-squad/js/data.js)
- Rotation 2, Day 70. Researched 2026-12-21. Public information only; own website first, then Google listings.
- Status: PREPARED only — NOT inserted (coordinator inserts centrally).

## ZIP / expansion note
Target ZIP 55425 (east Bloomington / Mall of America area) yielded no qualifying handyman business based inside 55425 itself, so the cell expanded to adjacent Bloomington ZIPs in the same city, per the brief. Per business: Fair and Square Repair is based at 2531 Jones Pl W, Bloomington 55431; Quality Home Maintenance & Repair is at 8300 Fremont Ave S, Bloomington 55420; PrimeCraft Handyman is at 9607 Girard Ave S, Bloomington (Google listing; own site says Twin Cities Metro service area); Heart & Hands LLC is at 4400 W 98th St, Bloomington 55437; Artisan Home Services is at 9401 James Ave S Suite 170A, Bloomington 55431. No business published its own service-ZIP list, so service_zips = ["55425"] for all rows.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Fair and Square Repair | (612) 314-3711 | Handyman | Bloomington | http://www.fairandsquarerepair.com/ | Ryan@FairAndSquareRepair.com — own website http://www.fairandsquarerepair.com/ | High — own site says owner-operated handyman business based out of Bloomington, MN, phone (612) 314-3711 and email on site; repairs/installs at customers' homes in South Minneapolis suburbs incl. Bloomington. Expansion: based 55431 | Own website |
| Quality Home Maintenance & Repair | (612) 810-7543 | Handyman | Bloomington | https://www.qualityhomemn.net/ | info@qualityhomemn.net — own website https://www.qualityhomemn.net/ | High — own site says locally owned handyman/residential maintenance company, founder a long-time Bloomington resident, work in Bloomington/Richfield/South Minneapolis homes; phone 612-810-7543 and email in own-site code; Google listing at 8300 Fremont Ave S, Bloomington, Handyman + In-Home Service. Expansion: based 55420 | Own website + Google listing |
| PrimeCraft Handyman | (763) 330-0637 | Handyman | Bloomington | https://primecrafthandyman.com/ | info@primecrafthandyman.com — own website https://primecrafthandyman.com/ | High — own site lists phone (763) 330-0637 and email, premium handyman repairs/installs (TV mounting, drywall, fixtures) at homeowners' homes across Twin Cities Metro; Google listing at 9607 Girard Ave S, Bloomington. Expansion: Bloomington-based, adjacent ZIP to 55425 | Own website + Google listing |
| Heart & Hands LLC | (612) 203-9538 | Handyman | Bloomington | https://www.heartandhandsmn.com/ | heartandhandsmn@outlook.com — own contact page https://www.heartandhandsmn.com/contact | High — own site has a dedicated Handyman Services / Home & Property Solutions section (repairs, maintenance, appliance troubleshooting at home/property), own contact page shows phone (612) 203-9538 and email; Google listing at 4400 W 98th St, Bloomington, category Handyman. Expansion: based 55437 | Own website + Google listing |
| Artisan Home Services | (952) 222-8360 | Handyman | Bloomington | https://artisanhs.com/ | Contact@ArtisanHS.com — own website https://artisanhs.com/ | Medium — own Services page has an explicit "Handyman Services" section (drywall, fixtures, caulking, minor carpentry, seasonal Minnesota maintenance) and own contact page gives 9401 James Ave S Suite 170A, Bloomington, MN 55431 with phone 952-222-8360 and email on site; Google category Handyman + In-Home Service. Medium because the business also does larger kitchen/bath/roofing refresh work and a review-widget block on its pages shows a stray Houston address. Expansion: based 55431 | Own website + Google listing |

## Dedupe
- Grepped every prior file in ~/workspace/van-squad/prospecting/ for each candidate name, phone, and email/domain on 2026-12-21, including Day 16 Minnesota files and tonight's Day-70 files: no matches for any included business. The only near hit, "Fair and Square Pool Builds" in a Day-53 Arizona exclusion note, is a different Arizona pool business (different name, no shared phone).
- Live-database dedupe is handled centrally by the coordinator at insert time.

## Excluded (checked, did not pass the gates)
- Handyman Connection of Eden Prairie — 10740 Lyndale Ave S, Bloomington; (952) 563-8484 — national franchise network, excluded per gates.
- Ace Handyman Services / Mr. Handyman Twin Cities locations — national franchises, excluded.
- Unnamed "Handyman" listing, 300 W 96th St #2M, Bloomington; (212) 855-5577 — no business name, no own website/materials, non-local 212 number; no verifiable local operator.
- MN Helper, (320) 377-9969, Burnsville — already included in Day 16 Burnsville handyman cell; dedupe skip.
- Twin Cities Handywoman, (612) 440-3604, Burnsville — already appears in prior Minnesota prospecting; dedupe skip, and not Bloomington-based.
- Handyman For Home LLC, (612) 208-8208, Eagan — Eagan-based, already noted/excluded in prior Day-70 Saint Paul work; not Bloomington.
- A.T.M. llc, Richfield; Extreme Handyman Services, Minneapolis; Shamrock Home Repair, Minneapolis — neighboring-city businesses, not Bloomington-based; left for their own city cells.

## Count
- Included: 5 businesses (4 High, 1 Medium), 5 listings.
- Published email leads: 5 (see -leads.json), all from the businesses' own websites/contact pages.
- Files: day-70-mn-bloomington-zip55425-handyman.md / -inserts.json / -leads.json. Prepared only — NOT inserted.
