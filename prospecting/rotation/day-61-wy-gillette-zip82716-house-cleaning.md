# Day 61 — Wyoming, Gillette, ZIP 82716, House cleaning

Cell: WY | Gillette | 82716 | House cleaning (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: USED — only 2 qualifying businesses were confirmed in 82716 itself (A Team Cleaning, Done Right Cleaning), so the cell expanded to adjacent Gillette ZIP 82718 for We'll Clean It Up (713 Potter Ave, Gillette, WY 82718) and Wife Cleaning LLC (1403 Michelle St, Gillette, WY 82718-6745), both Gillette businesses serving Gillette homes.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| A Team Cleaning | (307) 660-5758 | House cleaning | Gillette | https://ateamclean.net/ | info@ateamclean.net — https://ateamclean.net/ (business's own site, Contact block; site also publishes ateamcleanwyo@gmail.com, not recorded as a second lead) | High — own site offers Residential Cleaning, recurring housekeeping and deep cleans, gives "101 S Fir Avenue, Unit 120 Gillette, WY 82716" and phone (307) 660-5758 on the same page | Business's own website + Google Business listing | No match in prospecting or live DB (see Dedupe) |
| We'll Clean It Up | (307) 682-3394 | House cleaning | Gillette | https://www.wellcleanitupwy.com/ | — none published that could be verified | Medium — own site offers professional residential cleaning, move-in & move-out cleaning and deep cleaning for homes in Gillette; phone is from its Google Business listing and FMCSA carrier record (713 Potter Ave, Gillette, WY 82718), not visible on the fetched homepage, so confidence is Medium | Business's own website + Google Business listing + FMCSA SAFER record | No match in prospecting or live DB; based in adjacent ZIP 82718 — expansion noted in header |
| Done Right Cleaning | (307) 257-2670 | House cleaning | Gillette | — none verifiable | — none published that could be verified | Medium — Google Business listing at 400 S Gillette Ave Ste 109, Gillette describes it in the business's own words as "a residential and commercial cleaning company. We do scheduled normal cleans and deep cleans" with this phone; no standalone website found, so confidence is Medium | Google Business listing | No match in prospecting or live DB (similarly named "Done Right" businesses in DB are in other states with different phones) |
| Wife Cleaning LLC | (307) 670-0195 | House cleaning | Gillette | — none verifiable (its official homepage is hosted as an AnyFlip page, not recorded as a website) | — none published that could be verified | Medium — its official homepage describes "recurring home cleanings" and detailed move-outs for Gillette homes; phone and address (1403 Michelle St, Gillette, WY 82718-6745) are from its BBB profile and Manta listing, not from a standalone website, so confidence is Medium | Business's official homepage (AnyFlip) + BBB profile + Manta listing | No match in prospecting or live DB; based in adjacent ZIP 82718 — expansion noted in header |

## Service ZIPs note
- A Team Cleaning: ["82716"] only — its own site states a ~30-mile radius / Campbell County area in words, with no ZIP-coded service list, so no ZIPs were invented.
- We'll Clean It Up and Wife Cleaning LLC: ["82716", "82718"] — 82716 is the target ZIP they serve in Gillette; 82718 is their own published Gillette address ZIP.
- Done Right Cleaning: ["82716"] only — downtown Gillette address, no other ZIP published.

## Dedupe-skipped
- Grepped all files under ~/workspace/van-squad/prospecting/ for every included name and phone (A Team Cleaning / 660-5758, We'll Clean It Up / 682-3394, Done Right Cleaning / 257-2670, Wife Cleaning / 670-0195, and "Gillette" itself): no matches in any prior batch.
- Live DB checked via vs_rest.py for name ilike Team / Clean It Up / Done Right / Wife and for each of the four phones: no exact name match and no phone match. Similar names returned (e.g. "A-Team Cleaners" (920) 776-6655, "Done Right Handyman" (302) 994-0844) are different businesses in other states with different phones — not duplicates.
- No businesses were skipped as duplicates in this cell.

## Excluded
- Disaster Recovery ((307) 686-0078, https://disasterrecoverywy.com/, 3 Winland Ct, Gillette, WY 82718) — EXCLUDED on category fit: its own site is carpet cleaning, tile & grout, water-damage restoration and pet stain removal; general house cleaning is not a stated service. (It does publish office@disasterrecoverywy.com, but it is not included, so no lead was recorded.)
- Advance System Janitorial ((307) 331-9122, Gillette) — EXCLUDED: its own site states it is a commercial janitorial company only; no residential service.
- WyoSteam LLC ((307) 670-3428, Gillette) — EXCLUDED on category fit: carpet/steam cleaning only, no general house cleaning confirmed.
- Top Notch Services ((307) 686-6048, Gillette listing, website topnotchwv.com) — EXCLUDED: the linked website is a West Virginia business; residential house cleaning in Gillette could not be confirmed from the business's own materials.
- 17 Clean ((307) 689-0824), One Custom Cleaning Chick ((307) 226-2002), Andrea cleaning service ((307) 251-0057), Home Management Services ((307) 660-5686) — EXCLUDED: phones appear only in listing aggregator data with no verifiable website or own materials confirming residential house cleaning.
- SERVPRO of Gillette, Sheridan, Hello Clean & Company, Executive Cleaning Services, CleanSpace, HomeAdvisor — EXCLUDED: national chains / lead-gen platforms with no distinct local house-cleaning operator verified.

Count: 4 businesses, 4 listings, 1 published-email lead (see -leads.json).
Thin-territory note: Gillette is a small market — only 2 cleaners could be fully confirmed in 82716 itself; the 82718 expansion brought the cell to 4. Several other Gillette cleaning listings exist but failed the own-materials / verifiable-phone gates and were excluded rather than padded in.
