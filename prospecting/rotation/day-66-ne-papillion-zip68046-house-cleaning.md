# Day 66 — Papillion, NE · ZIP 68046 · House cleaning

Cell researched 2026-12-17 (Day 66 run). Insert-ready: **1 business**, **0 leads**.
Category label "House cleaning" verified in js/data.js.

**Why this cell is thin (honest note):** Papillion has almost no Papillion-based independent house cleaners of its own — the suburb is served by Omaha operators. Nearly every Omaha operator that explicitly serves Papillion was already taken: by the live DB (Days 9–10 Omaha/Bellevue cells) or by tonight's sibling Day-66 Omaha cells (68122 and 68137, researched in parallel). Three businesses I verified in full for this cell — Violett Cleaning Services LLC, Nicely Clean, and Spring Clean — turned out to already be in tonight's 68122/68137 inserts, so all three were skipped as duplicates (see below). The adjacent-ZIP expansion (68128 La Vista) was also swept and produced no additional qualifying business (CRUZ Cleaning Services LLC lists no phone anywhere found; ClearWater Clean / cleanitall.com yielded no verifiable phone or residential confirmation; Maxim Cleaning & Restoration in La Vista is a carpet/air-duct/restoration specialist, not a general house cleaner). Only ONE new, fully verified business remained. No padding was added.

The one insert states its service area as a city list (Omaha, Bellevue, Papillion, La Vista, Elkhorn, Gretna, Ralston, Bennington, Millard) with no ZIP-code list published, so service_zips = ["68046"] (the target ZIP) — no ZIPs were invented.

Dedupe: checked programmatically against /tmp/vs_dump_open.json (5,571 live businesses) AND every file in ~/workspace/van-squad/prospecting/, including tonight's Day-66 sibling cells (68107, 68117, 68122, 68127, 68137) — no name or phone collision for the insert.

## Insert-ready

### High confidence

1. **Triple J Cleaning of Omaha** — (402) 706-9502 — House cleaning — Omaha — https://www.triplejcleaningofomaha.com/
   - Own site: "Triple J Cleaning of Omaha is a family-owned, bonded and insured cleaning company providing professional house cleaning services for homes and apartments throughout Omaha, Nebraska… recurring house cleaning, deep cleaning, move-in and move-out cleaning…" Its "Areas We Serve" list includes Papillion, and its FAQ states: "Yes, we serve Omaha and surrounding areas including Bellevue, Papillion, La Vista, Elkhorn, and Gretna." Own site footer prints "Triple J Cleaning of Omaha LLC, Drexel st, Omaha, Nebraska 68107. (402)706-9502", matching its Google listing (+1 402-706-9502, Drexel St, Omaha). Residential in-home service confirmed on the business's own site. Actual city: Omaha (serves Papillion / 68046).
   - Published email: none found on the pages checked. No lead.
   - Confidence: High — phone, residential house-cleaning offer, and Papillion service all verified on the business's own website, corroborated by its Google listing and LinkedIn company page.
   - Sources: https://www.triplejcleaningofomaha.com/ ; https://www.triplejcleaningofomaha.com/before-and-after-cleaning-omaha/ ; Google Business listing for Triple J Cleaning of Omaha; LinkedIn company page for Triple J Cleaning of Omaha.

## Leads (0)

None — the one inserted business publishes no email on the pages checked, and the three duplicate businesses' leads belong to tonight's sibling cells that inserted them.

## Dedupe / exclusion notes

- **Duplicates — already in the live DB (Omaha cleaners that serve Papillion, skipped by name/phone):** Nebraska Elite Cleaning (402) 810-8689 — itself addressed in Papillion at 9761 Cv Holw Ct — Hautch Cleaning LLC (402) 281-2733, Adalyn's Cleaning (402) 885-4266, Grace Home Cleaning (402) 769-0774, Maids & More (402) 572-6243, Bright Delight Housekeeping (531) 541-5635, Pink Shoe Cleaning Crew (402) 330-0930, Neil's Cleaning Service (531) 721-5097, Lynch Residential Cleaning (402) 591-9595, Stone Creek Cleaning Services LLC (402) 933-8657, Sweeping Beauty Cleaning Omaha, LLC (402) 707-6937, Home Rescue Cleaning (402) 215-9163, Three Sisters Cleaning Services (402) 800-6143 (Bellevue cell).
- **Duplicates — taken by tonight's sibling Day-66 cells (skipped by name/phone):** Violett Cleaning Services LLC (402) 218-8051 and Nicely Clean (402) 301-9168 — both verified in full for this cell (own sites name Papillion; Violett publishes violettcleaningservicellc@gmail.com, Nicely Clean publishes nicelycleanomaha@gmail.com) but both already appear in the Day-66 Omaha 68122 inserts; Spring Clean (402) 333-8787 — verified in full (own site names Papillion; publishes scomahane@gmail.com) but already in the Day-66 Omaha 68137 inserts as "Spring Clean Omaha". Their leads are recorded in those cells' leads files, not here.
- **National franchises excluded (consistent with tonight's 68107/68122 cells):** The Cleaning Authority - East Omaha (402) 281-1390 — its own site states "over 225 locations" / franchising entity; ecomaids of Greater Omaha (402) 603-6142; The Maids in Omaha (402) 558-8600; Merry Maids of Omaha; Molly Maid of Omaha.
- **Omaha Cleaning Connection** (402) 800-8199 — excluded, same finding as tonight's 68137 cell: its own site centers on carpet, air-duct, tile/grout and restoration work; general house cleaning could not be confirmed from its own materials.
- **Total Cleaning Solutions, LLC** (402) 350-1414, 127 Castle Pine Dr, Papillion — its own site leads with "Committed to Keeping Your Business and Venues Clean" and commercial venue cleaning across multiple states; no residential house-cleaning offer confirmed from its own materials. Excluded on category fit.
- **TotalCare Cleaning** (888) 378-7451 — Wyoming LLC running a nationwide network of independent contractors; its Omaha pages say it "will service" the area and route to an "Opening List" — not a local operator. Excluded as national/lead-gen.
- **House Cleaning Omaha** (housecleaningomaha.com, (515) 428-1183) — only phone is a 515 (Iowa) number with no local listing corroboration; could not be verified as a local operator. Excluded.
- **Price Cleaning Services Omaha** (maidserviceomaha.com) — its website domain now serves unrelated gambling spam (domain hijacked/parked); no phone could be verified from its own materials. Excluded.
- **No verifiable phone / no own materials:** Fresh Dash LLC (402) 812-4440 (Google listing only, no website, no Papillion confirmation), CRUZ Cleaning Services LLC of La Vista (no phone published anywhere found), Heavenly Cleaners (531) 203-4774 (Google listing only, no own site found), Shiny Miracle Cleaning (no phone or website found — Google business-site description only), Imperial Cleaning Services LLC (402) 507-8487 (BBB profile only, no own website found, residential offer not confirmed from own materials), Ramos Cleaning and Snow Removal (402) 206-4445 (directory listing only, no Papillion confirmation), Ida's Scrub & Shine Cleaning Services (no phone or Papillion confirmation found), Rosemary Cleaning Services and Green Home Cleaning and Totally Clean Omaha LLC (no verifiable phone/website found this run).
- **Specialists / wrong category:** Jones Services (402) 306-0378 — carpet cleaning and rug restoration, not general house cleaning; Maxim Cleaning & Restoration (402) 241-8643, La Vista — carpet, air-duct and restoration specialist; Carlson Power Wash Inc, Papillion — power washing; CleanAir Vent Cleaning Service, Papillion — vent cleaning; COIT Omaha and SERVPRO — national restoration/carpet chains.
- **Lead-gen / platforms:** Homeaglow Papillion pages (marketplace of independent cleaners, not a local operator). Excluded.

## Cell-result summary

NE × Papillion × 68046 × House cleaning: **1 insert-ready NEW business (1 High), 0 email leads.** No ZIP expansion added a business (68128 La Vista swept — see notes). The shortfall is territory overlap, not effort: Papillion is served almost entirely by Omaha operators, and between the live DB (Days 9–10) and tonight's parallel Omaha cells (68122, 68137, 68107), every other verifiable Papillion-serving house cleaner was already claimed. Three fully verified candidates for this cell (Violett, Nicely Clean, Spring Clean) were lost to tonight's sibling cells by minutes.
