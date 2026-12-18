# Day 67 — Wichita, KS · ZIP 67205 · Handyman

Cell: Kansas × Wichita × ZIP 67205 (northwest Wichita, Maize border) × "Handyman" (exact label verified in ~/workspace/van-squad/js/data.js). Public information only; each business's own website first, then public listings (Google Business, BBB, Yelp/Birdeye-style directories).

Expansion note: ZIP 67205 itself yielded fewer than 3 qualifying NEW businesses — the five strongest Wichita handymen (The Best Home Guys, OneSource Home Services, Mr. Handyman of the Wichita Metro Area, Ace Handyman Services Wichita, The Handyman Hero) were already seeded in the Day-11 ZIP 67208 Handyman cell and are dedupe-skipped here. The cell therefore expanded to adjacent Wichita-area ZIPs (67211, 67212 area, and Maize 67101, which borders 67205) for Wichita-serving operators, as noted per business below.

Insert-ready: 3 · Leads: 1

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Wichita Home Works LLC | (316) 303-4485 | Handyman | Wichita | https://wichitahomeworks.com/ | info@wichitahomeworks.com — own Hourly Home Service page https://wichitahomeworks.com/hourly-home-service/ | High — own site prints phone, email and Wichita address (225 S Ida St, Wichita, KS 67211) and its Hourly Home Service page is explicitly handyman work at the customer's home: "We send a service technician to your home to tackle the project on the spot" (drywall, trim/doors, fixtures, punch lists) | Own website |
| Wichita Handyman, LLC | (316) 243-8288 | Handyman | Wichita | — none found | — none found | Medium — BBB profile (A+ rating) lists it as Handyman / Painting / Home Improvement with phone (316) 243-8288, PO Box 80, Maize, KS 67101-0080 and a Sedgwick County service area; Google listing agrees (5.0★, 8 reviews, "Handyman"); Maize borders 67205. No own website could be verified, so website is blank | BBB; Google listing |
| Chris's Handyman Services | (316) 644-0562 | Handyman | Wichita | — none found | — none found | Medium — Google listing: Handyman at 8010 W Westlawn Cir, Wichita (west Wichita, adjacent to 67205), phone (316) 644-0562, 5.0★ (4 reviews), own listing description "We do all sorts of repairs to houses and business properties" — on-site repair work. No own website found (Instagram location page only), so website is blank | Google listing |

## Included — details

1. **Wichita Home Works LLC** — (316) 303-4485 — Wichita
   - Own site (Hourly Home Service page, fetched this run): "Our team is known for major remodels, but if there are smaller projects around your home that need to be completed, we can help with those too. We send a service technician to your home to tackle the project on the spot." Services listed: drywall patching, trim and doors, carpentry, paint touch-ups, siding/deck repairs, fixture and faucet replacements, punch lists and inspection repairs. Contact block on the same page: Call 316-303-4485, Email info@wichitahomeworks.com, Visit 225 S Ida St, Wichita, KS 67211.
   - LEAD: info@wichitahomeworks.com — published on its own site, https://wichitahomeworks.com/hourly-home-service/
   - service_zips: ["67205", "67211"] (67211 = ZIP in its own published address)

2. **Wichita Handyman, LLC** — (316) 243-8288 — Wichita
   - BBB category listing: "Wichita Handyman, LLC — Handyman, Painting Contractors, Home Improvement … BBB Rating: A+ … (316) 243-8288, PO Box 80, Maize, KS 67101-0080", service area includes Sedgwick County, KS. ContractorsRanked's Google-data profile agrees: 5.0★ from 8 Google reviews, listed on Google as "Handyman". Handyman work is performed at customers' homes by definition; Maize (67101) directly borders northwest Wichita ZIP 67205.
   - Email: none published in the sources checked. Website: none verifiable — left blank, not guessed.
   - service_zips: ["67205", "67101"] (67101 = Maize ZIP in its BBB-published address)

3. **Chris's Handyman Services** — (316) 644-0562 — Wichita
   - Google listing: Chris's Handyman Services, 8010 W Westlawn Cir, Wichita, KS; phone +1 (316) 644-0562; primary category Handyman; 5.0★ based on 4 reviews; listing description in the business's own words: "We Do all sorts of repairs to houses and business properties, if you have properties to be maintained, just let us know!!" — repairs performed at the customer's property.
   - Email: none published. Website: none found — left blank, not guessed.
   - service_zips: ["67205"] (no ZIP published in the sources fetched for its address)
   - Name-similarity note: distinct from the existing Tacoma, WA row "Chris's Handyman Service, LLC" ((253) 330-2913, Day-3 WA cell) — different name form, city, address and phone; not a duplicate.

## Leads (1)
- Wichita Home Works LLC — info@wichitahomeworks.com — own website https://wichitahomeworks.com/hourly-home-service/
No other included business publishes a readable email on its own site or a claimed listing.

## Dedupe
- All 3 names, phones and the 1 email were grep-checked against every file in ~/workspace/van-squad/prospecting/ (all prior rotation batches, dedupe baselines and DB dumps): zero name collisions and zero phone collisions for the included businesses.
- Dedupe SKIPS from the earlier Wichita cell (Day 11, ZIP 67208 Handyman — same metro, already seeded): The Best Home Guys (316) 712-6060; OneSource Home Services (316) 925-5800; Mr. Handyman of the Wichita Metro Area (316) 285-1217; Ace Handyman Services Wichita (316) 217-8639; The Handyman Hero (316) 259-6748. All five serve 67205 but were NOT re-listed.
- Live-database dedupe is handled centrally by the coordinator at insert time.

## Exclusions / near-misses
- **My Handyman of Wichita** ((316) 999-8585; myhandymanwichita.com) — EXCLUDED, carried over from the Day-11 cell decision: its Google address is in Kechi, outside Wichita city, even though its own site (verified this run: phone +1 316-999-8585, "Wichita's local handyman", service area Wichita / Maize / Kechi / etc.) confirms on-site work. Held to the city gate.
- **Handyman Services of Wichita / Aone Handyman Wichita** ((316) 448-3974) — EXCLUDED: the same phone is published under two different business names (handymanserviceswichitakansas.com and ahandymanwichita.com, per their LinkedIn pages), which reads as a lead-gen network rather than one verifiable local operator; its own site also sits behind a browser-verification wall and could not be read.
- **Wichita Handyman Service / Kansas Handy** (1412 W Haskell St, Wichita; (316) 202-9745; kansashandy.com) — NOT INCLUDED: its LinkedIn copy cross-promotes Handyman Services of Wichita (the 448-3974 operation above), suggesting the same network; own site could not be verified independently.
- **Versatile Services** ((316) 655-0117), **Smart Home Maintenance** ((316) 217-3924), **Piche Contracting** ((316) 683-4443) — NOT INCLUDED: their own websites could not be fetched this session (unresolvable via the fetcher), so own-materials confirmation was not completed; Google data alone was not used. Same hold as the Day-11 cell.
- **7B Handyman Services** (8335 E Kellogg Dr, Wichita; (316) 260-3555; 7bservices.com) — NOT INCLUDED: its own website returned an HTTP 402 / "coming soon" state this session, so no service or phone confirmation could be read from its own materials.
- **Nelson Handyman** (9511 W Hardtner St, Wichita; (316) 202-4005), **Wichita's Handyman Service** (320 S Elizabeth St, Wichita; (316) 990-4663), **A & D Handyman Services** ((316) 518-9988), **Angel's Handyman Services** ((316) 209-2963) — NOT INCLUDED: Google/Facebook-only presence, no own website or second public source confirming on-site handyman work this session.
- **PGF Handyman Services** ((316) 670-9672, Houzz only) and **Stratton Built LLC** (HomeGuide only) — NOT INCLUDED: marketplace profiles only, no verifiable own-site phone.
- **The Forgotten Craftsman** ((316) 269-4677) — EXCLUDED: Google status "Possibly Temporarily Closed" (same as Day-11 cell).
- National call-center / marketplace-only listings (Angi/Thumbtack/HomeAdvisor match pages with no local operator name+phone) — excluded per the gates, not individually listed.

## Cell-result summary
KS × Wichita × 67205 × Handyman: 3 insert-ready NEW businesses (1 High, 2 Medium), 1 published-email lead, 5 dedupe skips (Day-11 Wichita handymen already seeded), expansion beyond 67205 noted above (67211 / Maize 67101 / west-Wichita adjacent). Listing titles use the task-specified pattern "Handyman at your location". Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).
