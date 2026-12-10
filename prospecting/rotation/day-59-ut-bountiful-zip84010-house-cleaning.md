# Day 59 — UT, Bountiful, ZIP 84010 — House cleaning

Cell: Utah | Bountiful | 84010 | House cleaning (exact label)
Date: 2026-12-10
Count: 5 businesses. No adjacent-ZIP expansion needed (>=3 found in-cell; all serve Bountiful/84010 explicitly or are Bountiful-based).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| CleanUp Utah | (801) 835-2272 | House cleaning | Bountiful | https://www.cleanup-utah.com/ | — none published found | High — Own site: Davis County local experts in recurring/one-time home cleaning; Bountiful address 385 E 1900 S in Google listing | https://www.cleanup-utah.com/ |
| Elite Cleaning and Organizing | (801) 916-8834 | House cleaning | Bountiful | https://www.cleaningwithelite.com/locations | — none published found | High — Own locations page lists Bountiful explicitly for professional house cleaning, insured/background-checked | https://www.cleaningwithelite.com/locations |
| Clean Home Happy Home | (385) 335-9697 | House cleaning | Bountiful | https://getacleaninglady.com/service-area | getacleaninglady@gmail.com — https://getacleaninglady.com/service-area | High — Own service-area page: complete in-home cleaning, Davis County servicing incl. Bountiful named | https://getacleaninglady.com/service-area |
| Total Comfort Cleaners LLC | (801) 441-3001 | House cleaning | Bountiful | https://www.totalcomfortcleaners.com/ | sales@totalcomfortcleaners.com — https://www.totalcomfortcleaners.com/deep-cleaning | High — Own site: local (not franchise) home cleaning, service area lists Bountiful explicitly | https://www.totalcomfortcleaners.com/deep-cleaning |
| Lily's House Cleaning | (801) 831-2621 | House cleaning | Bountiful | https://www.lilyshousecleaning.com/ | cleanhousebylily@gmail.com — https://www.lilyshousecleaning.com/house-cleaning/bountiful-centerville-ut-house-cleaning-service/ | High — Own dedicated Bountiful/Centerville house cleaning page; recurring/deep/move cleaning in homes | https://www.lilyshousecleaning.com/house-cleaning/bountiful-centerville-ut-house-cleaning-service/ |

## Dedupe / exclusions
- Checked day59-dedupe-names.txt + day59-dedupe-phones.txt and grep of ~/workspace/van-squad/prospecting/: no name/phone matches for the 5 included.
- Wave-1 tonight skip list honoured: Real Clean (also in Bountiful results), Daisy Maids, Clean Casa, My Pristine Home, Glam Home Cleaning, Clean Touch Utah, Lemon Fresh, Freedom Cleaning, American Housekeeping of Utah, Prime Cleaner, Honor Pro, Magic Castle, GreenClean Effect, PrimeFix, M and O, OCDiva, Clean House Group — none included.
- EXCLUDED Salt and Slate Cleaning Company (385) 333-7737 — exact name already in day59 dedupe list.
- EXCLUDED Wasatch Maids (801) 821-2316 — name in dedupe list; also its Davis coverage lists Kaysville/Layton, not Bountiful.
- EXCLUDED Curtis Cleaning Services (801) 296-1180 — Bountiful listing is janitorial only, no residential house-cleaning confirmation.
- EXCLUDED Elite Care Cleaning LLC (801) 860-0866 and Pleasant Ambience (801) 686-0842 — Google category 'Cleaning Service' only, no confirmation of house cleaning at customers' homes.
- EXCLUDED Brink's Carpet & Upholstery, Love Cleaning, Groutline, Lakeview Window Cleaning — carpet/tile/window specialisms, not house cleaning; Bountiful Family Cleaners / Red Hanger / Country Cleaners — storefront dry cleaners; MaidPro/Molly Maid — national franchises; The CoBuilders / Care.com — lead-gen marketplaces.

## Notes
- service_zips = [84010] for all: no business published additional specific service ZIPs (they publish city/county lists, not ZIP lists) — none invented.
- No DB insert, no data.js edit, no git, no images (coordinator handles centrally).
