# Day 64 — North Dakota, West Fargo, ZIP 58078, House cleaning (Rotation 2)

Cell: ND × West Fargo × 58078 × "House cleaning". Target ZIP 58078 yielded 3 qualifying businesses, so no expansion to an adjacent ZIP was needed.

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| A Klean Place | (612) 471-5475 | House cleaning | West Fargo | https://www.akleanplace.com/ | info@akleanplace.com — https://www.akleanplace.com/ (own site contact info) | High — own site lists Residential Cleaning and publishes phone + email; Google listing gives West Fargo address 100 Sheyenne St Ste B | Own website; Google Business listing | No match by name or phone in day64 opening_dump.json or prospecting files |
| Mama Ducks Cleaning Service | (701) 371-7889 | House cleaning | West Fargo | https://mamaduckscleaningservice.com/ | mamaduckscleaningservice@gmail.com — https://mamaduckscleaningservice.com/cleaning-packages/construction-clean-up/ (own site) | High — own site offers house cleaning and states "Serving Fargo - Horace - West Fargo & Surrounding Areas" with phone + email published | Own website | No match by name or phone in day64 opening_dump.json or prospecting files; based in Horace (published address ZIP 58047, included in service_zips), serves West Fargo at customer's home |
| Gracious Cleaning Services | (701) 405-5866 | House cleaning | West Fargo | https://www.graciouscleaningservicellc.com/ | work@graciouscleaningservicellc.com — https://www.graciouscleaningservicellc.com/ (own site "Email Us") | High — own site lists Residential Cleaning / Regular House Cleaning, publishes phone + email, and lists West Fargo, ND in "Proudly Serving Fargo-Moorhead & Surrounding Areas" | Own website; Google Business listing | No match by name or phone in day64 opening_dump.json or prospecting files |

## Excluded / deduped

- **Already in live DB (opening_dump.json) — skipped:** Merry Maids (701) 847-4608; Keller's American Maid (701) 318-3491; ND Conway Cleaning Services (701) 715-0926; FM's Sweepin' Clean Services (701) 212-6611; Clean Freak Maid Services (218) 790-4374; Cleaning Pros LLC (701) 793-1557; Heather's Housekeeping (701) 306-0201; Hearts of Hospitality (701) 680-7373; West Fargo Cleaning Services LLC (701) 977-2019; J's Cleaning Services (701) 729-3097; TLC Cleaning (701) 412-3298; Dust Busters House Cleaning Service (701) 388-7002; Above & Beyond Cleaning Services (701) 730-3079; Super Cleaning (701) 205-9849.
- **Mamas Madness Cleaning LLC (701) 630-4427 — excluded:** phone appears only in Google data; already flagged as a near-miss single-source exclusion in day-08-nd-fargo-zip58103-house-cleaning.md, and no own website/second source was found to corroborate it.
- **Adams Quality Cleaning LLC (701) 203-0886 — excluded:** own site is commercial/workplace cleaning only ("QUALITY COMMERCIAL CLEANING"), no residential house cleaning.
- **Ambassador Cleaning (701) 251-0631 — excluded:** own materials describe commercial cleaning / janitorial only, no residential house cleaning.
- **Foster Cleaning Service (701) 540-7198 — excluded:** Google listing only; own site yielded no readable residential-service confirmation.
- **Midwest Cleaning Company (701) 353-3702 — excluded:** Google listing only, no website or residential-service confirmation found.
- **Superior Steam Cleaning (701) 282-4159 — excluded:** carpet/furniture and tile/grout cleaning specialty on its own site, not house cleaning.
- **Cintas Facility Services — excluded:** national commercial facility services, not residential house cleaning.
- **Pro Sweep Inc. — excluded:** janitorial/contractor listing with no residential house-cleaning evidence.

## Counts

- Businesses in inserts: 3
- Listings in inserts: 3
- Published email leads: 3
