# Day 60 — Montana, Whitefish, ZIP 59937 — House cleaning

Cell: MT | Whitefish | 59937 | House cleaning (exact label)
Date researched: 2026-12-11 (Day 60 nightly seeding run)
Note: ZIP 59937 yielded only 2 qualifying businesses based in Whitefish itself, so per the cell rule the sweep expanded to adjacent ZIP 59901 (Kalispell) for ONE additional business whose own materials explicitly name Whitefish home cleaning (Flathead Janitorial Restoration & Cleaning). Several Kalispell cleaners that serve Whitefish were dedupe-skipped because they were already captured in today's day-60 Kalispell 59901 house-cleaning cell (see Dedupe skips).
Service ZIPs: no business below published a numeric service-area ZIP list on its own materials (city/area names only), so service_zips is ["59937"] for the Whitefish-based businesses and ["59937", "59901"] for the Kalispell-based expansion business — no ZIPs invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Alpenglow Property Management & Cleaning Services | (406) 607-3413 | House cleaning | Whitefish | https://www.alpenglowpmcs.com/services | info@alpenglowpmcs.com — own website https://www.alpenglowpmcs.com/services | High — own site confirms recurring/one-time cleaning and deep cleans for primary residences and second homes in Whitefish, phone + email published on the site, Whitefish-based | https://www.alpenglowpmcs.com/services | No name/phone match anywhere in ~/workspace/van-squad/prospecting/ as a listing (named only as an exclusion note in the day-60 Kalispell cell, where it was held for this Whitefish cell) — not a duplicate |
| Valkyre Cleaning | (406) 261-0136 | House cleaning | Whitefish | — (none verifiable; Google listing links only to its Instagram) | None published | Medium — Google Business listing for a Whitefish cleaning service whose own listing description confirms professional housekeeping, standard and deep cleanings and vacation-rental cleaning in the Flathead Valley, with a public phone; no own website to confirm further | Google Business listing (via search results for Whitefish cleaning services, place_id 1335515720714219) | No name/phone match in prospecting folder — not a duplicate |
| Flathead Janitorial Restoration & Cleaning | (406) 755-7075 | House cleaning | Whitefish | http://www.flatheadjanitorial.com/ | None found | Medium — EXPANSION (Kalispell 59901): own site confirms residential home cleaning (periodic deep cleaning for homeowners) and specifically names Whitefish homes among the places it keeps clean; phone published on its own site and Google listing; janitorial-led firm, so Medium | https://flatheadjanitorial.com/2024/07/22/professional-cleaning-services-in-kalispellprofessional-cleaning-services-in-kalispell/ | No name/phone match in prospecting folder — not a duplicate |

## Dedupe skips (already in prospecting — NOT re-added)

- Maid In Montana LLC (Whitefish Google listing, phone (808) 868-1041) — DEDUPE SKIP: name matches "Maid In Montana," already captured in today's day-60 Missoula 59808 house-cleaning cell (phone (406) 728-2254 there). Same name = skip per the dedupe rule, even though the Whitefish listing carries a different phone.
- Glacier Grand Cleaners (phone (406) 955-1595) — DEDUPE SKIP: already inserted in today's day-60 Kalispell 59901 house-cleaning cell, even though its own About page names Whitefish in its service area.
- Hannah's Housekeeping ((406) 404-6537), Big Sky Sparkle & Shine ((406) 871-5803), Royal Elite Cleaning Services ((435) 229-2335), Jayne's Squeaky Clean Homes ((406) 420-1310) — DEDUPE SKIP: all already captured in today's day-60 Kalispell 59901 house-cleaning cell by name and phone.

## Exclusions (researched, not included)

- Montana Cleaning Professionals Inc. (Whitefish, (406) 219-8054) — EXCLUDED: its own contact page confirms a Whitefish 59937 address and phone, but its published service list leans commercial-janitorial (breakroom cleaning, restroom sanitation, VCT stripping and waxing) and house cleaning in customers' homes could not be clearly confirmed from the business's own materials. Its website email is Cloudflare-obfuscated and unreadable, so no email was recorded.
- Turn by Tessa / Whitefish River Rentals (Kalispell-based, (406) 407-3777) — EXCLUDED: short-term-rental turnover cleaning only; its own site states "This isn't a generic residential cleaning service," so it is not a house cleaning service for homeowners.
- Glacier Window Cleaning ((406) 890-8348), Premier Window Cleaning ((406) 862-7383), Little Brother Window Cleaning ((406) 250-7787) — EXCLUDED: window cleaning only, not house cleaning.
- Naturally Clean Organic Dry Cleaners ((406) 862-8322) — EXCLUDED: storefront dry cleaner / laundry, not house cleaning.
- Charis Gutter Solutions ((406) 521-1331) — EXCLUDED: gutter service only.
- Glacier Wash & Fold — EXCLUDED: storefront laundromat / wash-and-fold drop-off, not cleaning at customers' homes.
- ASAP Carpet Cleaning (Kalispell) — EXCLUDED: carpet and rug cleaning only, not house cleaning.
- Whitefish White-Glove Cleaning — EXCLUDED: Google listing shows "Permanently Closed" and no verifiable public phone.
- SERVPRO of Kalispell / PuroClean of Kalispell — EXCLUDED: national franchise restoration and specialty cleaning, not a local house cleaning operator.
- Turno / InstaService and similar Whitefish cleaner marketplaces — EXCLUDED: lead-gen marketplaces connecting customers to independent cleaners, no local operator of their own.

## Dedupe method

Grepped all of ~/workspace/van-squad/prospecting/ (including today's day-60 files — the Kalispell 59901 and Missoula 59808 house-cleaning batches in particular) for each candidate's name and phone. The 3 included businesses have zero name/phone matches as listings; the skips above are the matches found.
