# Day 64 — North Dakota, Fargo, ZIP 58104, House cleaning (Rotation 2)

Cell: ND × Fargo × 58104 × "House cleaning". Researched 2026-12-15.

Target ZIP 58104 yielded 3 qualifying NEW businesses, so no expansion to an adjacent ZIP was needed. Fargo is already heavily covered in the live DB (14 house-cleaning businesses carry 58104 in service_zips from Days 8 cells), so most candidates found were duplicates — see below.

**service_zips note:** None of the 3 included businesses publishes a ZIP list of its own; each describes coverage by city (Fargo / Fargo–Moorhead). Per the Day 8 / 58103 convention, service_zips = ["58104"] (target ZIP only) for all 3.

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Ultra Cleaning Services LLC | (218) 790-1514 | House cleaning | Fargo | https://ultracleaningservicesfm.com/ | contact@ultracleaningservicesfm.com — https://ultracleaningservicesfm.com/ (own site footer) | High — own site has a dedicated House Cleaning service (one-time + recurring), publishes phone + email, and states "House and office cleaning in Fargo, West Fargo, Horace and Moorhead" / "Service at your property" for Fargo | Own website | No match by name or phone in day64 opening_dump.json or any prospecting file (incl. tonight's other Day 64 cells). Based in Moorhead, MN (3026 33rd St S, 56560 on own site); serves Fargo homes at the customer's property |
| AlfreJoy Cleaning LLC | (763) 878-3434 | House cleaning | Fargo | https://alfrejoycleaning.netlify.app/ | alfrejoycleaningservice@gmail.com — https://alfrejoycleaning.netlify.app/ (own site) | Medium — own site lists Residential Cleaning (routine home cleaning) for "Fargo, West Fargo, Moorhead" and publishes phone + email; no second directory corroboration found and phone is a 763 (MN) number, so confidence is Medium, not High | Own website | No match by name or phone in day64 opening_dump.json or any prospecting file. Woman-owned, led by Alfreda J. Roberts per own site |
| J&M Business Cleaning, LLC | (701) 552-1057 | House cleaning | Fargo | https://www.jmbusinesscleaning.com/ | — none collected: own site shows only a masked "[email protected]" link, address not readable, so no email was guessed or recorded | High — own site has a dedicated Residential Cleaning page ("A Cleaner Home Starts Here / Schedule Your Home Cleaning Today"), publishes phone (701) 552-1057, Fargo address 112 University Drive North Suite 230-A, Fargo, ND 58102; Google listing agrees on the same phone | Own website (incl. /areas-of-expertise/residential-cleaning); Google Business listing | No match by name or phone in day64 opening_dump.json or any prospecting file. Name says "Business Cleaning" but residential/home cleaning is an explicit, dedicated service on its own site — not commercial-only |

## Leads (2)

Published by the businesses themselves on their own websites — see the leads JSON. J&M Business Cleaning publishes no readable email, so it contributes no lead.

1. Ultra Cleaning Services LLC — contact@ultracleaningservicesfm.com
2. AlfreJoy Cleaning LLC — alfrejoycleaningservice@gmail.com

## Excluded / deduped

- **Already in live DB (opening_dump.json) — skipped by name/phone:** Merry Maids (701) 847-4608; Keller's American Maid (701) 318-3491; ND Conway Cleaning Services (701) 715-0926; FM's Sweepin' Clean Services (701) 212-6611; Clean Freak Maid Services (218) 790-4374; Cleaning Pros LLC (701) 793-1557; Dust Busters House Cleaning Service (701) 388-7002; TLC Cleaning (701) 412-3298; Heather's Housekeeping (701) 306-0201; Hearts of Hospitality (701) 680-7373; West Fargo Cleaning Services LLC (701) 977-2019; J's Cleaning Services (701) 729-3097; Above & Beyond Cleaning Services (701) 730-3079; Super Cleaning (701) 205-9849; Cassie's Cleaning Co and Fargo Cleaning Services (already in DB under Deep cleaning, same operators).
- **Duplicate with tonight's sibling Day 64 cell — skipped:** Gracious Cleaning Services (701) 405-5866 — verified for this cell too (own site: Residential Cleaning, phone, work@graciouscleaningservicellc.com, Fargo address 4083 34th Ave S), BUT already included tonight in day-64-nd-west-fargo-zip58078-house-cleaning (name + phone match in that prospecting file), so it is NOT repeated here. A Klean Place and Mama Ducks Cleaning Service were likewise already claimed in that West Fargo cell tonight.
- **Sharp Cleaning Services LLC (701) 799-0399 — excluded:** own/Google description is commercial cleaning only ("Commercial cleaning services in Fargo–Moorhead. Janitorial cleaning, floor care, window cleaning"); no residential house cleaning. Also a name collision with "Sharp Cleaning" (Houston) already in the DB.
- **Ambassador Cleaning — excluded:** commercial/janitorial only per own materials; conflicting phones in sources (701) 251-0631 vs (701) 412-4776).
- **Osgood Cleaning Services (701) 552-3649 — excluded:** janitorial / municipal contract cleaning (City of Fargo facilities), no residential house cleaning confirmed.
- **Red River Cleaning Services (701) 936-0030 — excluded:** positioned as office cleaning; own site could not be read (403) and no residential house-cleaning confirmation from its own materials.
- **Northern Valley Maids (text 701-732-8959) — excluded:** Grand Forks-based; phone appears only as a text line on a Bark platform profile, no own website with a public phone found; previously flagged as a near-miss in Day 8 Fargo cells.
- **Radiant Living — excluded:** its listed website radiantliving.site is now a parked/for-sale domain page; no verifiable current business site or phone.
- **Precision Cleaning, Fargo (701) 371-6672, 3523 45th St S) — excluded:** Google-only phone, residential offer unconfirmed; own site precisioncleaningnd.com could not be verified (same near-miss status as Day 8).
- **DSC Cleaning (701-412-4646) / JAE'S CLEANING SERVICE — excluded:** Care.com platform profiles only, no own website or second public source for the phone; residential service via a platform listing only.
- **Homesheen / house-cleaning-services.com (877) 549-4411 — excluded:** national lead-gen/matching service with a toll-free number, no local Fargo operator.
- **Father and Sons Cleaning Service, Steamatic of the Red River Valley, PuroClean/SERVPRO — excluded:** commercial-only or restoration/carpet specialty, not general house cleaning (unchanged from Day 8).
- **Homeaglow, Care.com, Thumbtack, Bark, The CoBuilders — excluded:** lead-gen platforms, no local operator business.

## Counts

- Found / screened: 3 included + at least 20 excluded/deduped candidates listed above (plus the 14+ Fargo house cleaners already in the DB)
- Businesses in inserts: 3
- Listings in inserts: 3
- Published email leads: 2
