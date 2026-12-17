# Day 66 — Lincoln, NE · ZIP 68521 · House cleaning

Cell researched 2026-12-17 (Day 66 run). Insert-ready: **3 businesses**, **2 leads**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js. No ZIP expansion was needed: 3 qualifying NEW Lincoln operators were found for the 68521 cell. None of the inserted businesses publishes a ZIP-code service list, so service_zips = ["68521"] for every insert — no ZIPs were invented.
Dedupe: checked programmatically against /tmp/vs_dump_open.json (5,571 live rows) AND every *-inserts.json under ~/workspace/van-squad/prospecting/ (name OR phone) AND tonight's Day-66 files present at check time (Omaha 68107/68117/68122/68127/68137, Papillion 68046 — no Lincoln Day-66 files existed) — no collisions for any insert. Lincoln's house-cleaning pool is heavily worked from Day 10 (68501: 8 businesses, 68510: 6 businesses, incl. Queen Bee Cleaning Services whose own published ZIP list already includes 68521 and which is already live) — see exclusions.

## Insert-ready

### High confidence

1. **Xtreme Clean + Away Assist** — (402) 318-1237 — House cleaning — Lincoln — https://xtremecleanne.com
   - Own site: "Your Trusted Cleaning and Home Management Service in Lincoln, NE… we offer tailored cleaning solutions… Whether you're looking for a residential cleaning, commercial services, or specialized home management assistance"; services list includes Residential Cleaning and Move-In / Move-Out Cleaning; "over 12 years of experience serving Lincoln and surrounding areas"; "fully insured and bonded." Own site prints "(402) 318-1237", "Xtreme Clean | Away Assist, PO Box 6162, LINCOLN, NE 68506", matching its Google listing (Lincoln, NE 68506, +14023181237, xtremecleanne.com). Residential in-home service confirmed on the business's own site.
   - Published email: xtremecleanne@gmail.com — printed on its own website (https://xtremecleanne.com). Lead recorded.
   - Confidence: High — phone, email, and residential offer all verified on the business's own website, corroborated by its Google listing.
   - Sources: https://xtremecleanne.com ; Google Business listing for Xtreme Clean + Away Assist - Lincoln.

### Medium confidence

2. **LVL Cleaning Services** — (402) 937-2794 — House cleaning — Lincoln — https://www.lvlcleaningservices.com
   - Own site: "LVL Professional Cleaning Services… We use the latest equipment… in every home & Office"; "Our professional cleaning team is trained to handle all aspects of home cleaning"; "At LVL Professional Cleaning Services, we understand that a clean home is essential"; footer/contact block prints "Lincoln, Nebraska", "402.937.2794" repeatedly ("Call Us +402.937.2794"). Its LinkedIn company page (Lincoln, Nebraska HQ) likewise says it "provides exceptional cleaning solutions for residential and commercial spaces… contact us at 402.937.2794". Residential in-home service confirmed on the business's own site. Medium: generic template-style site with inflated boilerplate claims (20+ years / 120+ team), corroborated by its LinkedIn page rather than a fetched Google listing.
   - Published email: liliya.l@lvlcleaningservices.com — printed on its own website (https://www.lvlcleaningservices.com). Lead recorded.
   - Confidence: Medium — phone, email, Lincoln base, and home-cleaning offer verified on the business's own website; template site with boilerplate claims.
   - Sources: https://www.lvlcleaningservices.com ; LinkedIn company page for LVL Cleaning Services, Lincoln.

3. **J&R Fresh Cleaners LLC** — (402) 840-7731 — House cleaning — Lincoln — https://jrfreshcleanersllc.com/
   - Own site: services include Deep Clean Services, Apartment Cleanout, Kitchen Cleaning, and Bathroom Cleaning alongside commercial work (warehouse, post-construction); "delivering spotless, efficient results… across commercial and residential environments"; "we cover entire area Lincoln, NE"; footer prints "Phone: 402-840-7731" and "Lincoln, NE", matching its Google listing (531 W Treehaven Dr, Lincoln, NE, +14028407731, jrfreshcleanersllc.com). In-home service (apartment/kitchen/bathroom/deep cleans at the customer's premises) confirmed on the business's own site. Medium: template-built site whose copy mixes in garment/fabric-care boilerplate and leans commercial — the residential services themselves are explicitly listed.
   - Published email: none recorded — the site's email address was redacted in the fetched copy and could not be read exactly, so no address was guessed. No lead.
   - Confidence: Medium — phone, Lincoln coverage, and residential service list verified on the business's own website and corroborated by its Google listing; mixed template copy.
   - Sources: https://jrfreshcleanersllc.com/ ; Google Business listing for J&R Fresh Cleaners LLC, Lincoln.

## Leads (2)

- Xtreme Clean + Away Assist — xtremecleanne@gmail.com — source: https://xtremecleanne.com
- LVL Cleaning Services — liliya.l@lvlcleaningservices.com — source: https://www.lvlcleaningservices.com

## Dedupe / exclusion notes

- **Already live — skipped (Day-10 Lincoln cells and earlier)**: Maid To Clean Lincoln (402) 881-7133, Claudia's Cleaning Service (402) 617-0581, Arroyos Cleaning Services (402) 219-2026, Cleanest by Farr (402) 890-9892, Family Cleaning Solutions (531) 893-1492, General Cleaning Services (424) 466-0041, Luv Cleaning Lincoln (402) 218-6075, Aariqa's Cleaners (402) 698-6069, Queen Bee Cleaning Services (402) 499-7867 (its own published ZIP list already includes 68521 — already in the directory, so no new 68521 row), Maid To Please (402) 434-2472, ACE Cleaning LLC (402) 601-8146, OptiMayts (402) 560-4952, The Shine CO LLC (402) 381-2685, Sunshine Cleaning Innovations (402) 705-4840 — all confirmed in /tmp/vs_dump_open.json. **Cleaning Ninjas** (402) 483-0333 and **Bright Delight Housekeeping** (531) 541-5635 and **Nebraska Elite Cleaning** (402) 810-8689 — already in the directory (Omaha rows). Same name or phone = skip.
- **Crystal Clean Housekeeping Inc.** (402) 902-8113 — own site (crystalcleanhousekeeping.com, re-fetched this run) confirms residential housekeeping ("Cleaning Services Tailored to Your Home, Your Family & Your Lifestyle"; standard/deep/move-in-out home cleaning) but still prints NO phone on its homepage or contact page, and its two Google listings still conflict: "Crystal Clean Housekeeping Inc." at 2903 N 45th St, Lincoln shows (402) 902-8113, while "Crystal Clean Housekeeping" at 500 E 1st St, Alvo shows (816) 623-6880 for the same website. Phone not cleanly verifiable. Excluded — same conflict rule applied in the Day-10 68510 cell.
- **Asala Cleaning Services** (402) 419-9549 — its listed website cleaningservicelincoln.com is now a parked GoDaddy "domain for sale" page (fetched this run), so no business-owned materials exist to confirm residential service. Excluded (worse than Day 10, when the site merely could not be fetched).
- **Capitol City Cleaning Service of Lincoln LLC** (402) 770-3078 — only web presence is a Facebook page; no business-owned website materials confirming residential service could be fetched. Excluded (same as Day 10).
- **Carolyn's Cleaning Services LLC** (402) 853-6500 — address is literally in the cell (5746 N 20th St, Lincoln, NE 68521, per its SBA profile, which also prints the phone), but it has no business-owned website and no own materials confirming residential house cleaning. Excluded.
- **M & A Cleaning LLC** (402) 430-5907 — Google listing only, no website or own materials found. Excluded. **Moore than clean** (531) 207-5242 and **Mister E Disinfecting Solutions** (402) 819-7771 — listings only, no own website. Excluded (same as Day 10).
- **LNK Cleaning Company** (402) 881-3135, servicelincoln.com — own site returned no extractable content this run, so residential service could not be confirmed from its own materials; its LinkedIn service-area ZIP list also omits 68521. Excluded.
- **Lincoln Household Services** (402) 875-7274 — appears only on Expertise.com ("serves residential and commercial clients… standard and deep cleaning and post-construction and move-in and move-out clean-ups"); no business-owned website found. Excluded.
- **FreshSpace Cleaning Lincoln** (402) 325-1361, freshspacecleaning.com/lincoln — its own page describes a partner network ("find a vetted FreshSpace cleaning partner near you", "our cleaning partners will knock on your door"), i.e. a national lead-gen/partner platform with no single local operator, and a "FreshSpace Cleaning Detroit" row already exists in the directory under that platform pattern. Excluded as national lead-gen.
- **National franchises not counted** — The Cleaning Authority – Lincoln (402) 940-8794 (franchise), Molly Maid / Merry Maids / Homeaglow-type platforms. Independent locally owned operators were prioritized.

## Cell-result summary

NE × Lincoln × 68521 × House cleaning: **3 insert-ready NEW businesses (1 High, 2 Medium), 2 email leads.** No ZIP expansion needed (3 met the minimum). Territory note: Lincoln's independent house-cleaning pool is now very heavily worked — 14 distinct operators were already live from the Day-10 68501/68510 cells (including Queen Bee, which already covers 68521 in its own published ZIP list); the remaining visible names are franchises, a partner lead-gen platform (FreshSpace), specialists/commercial-only firms, or operators whose phones conflict or whose own materials could not be verified (Crystal Clean, Asala, Capitol City, Carolyn's, LNK).
