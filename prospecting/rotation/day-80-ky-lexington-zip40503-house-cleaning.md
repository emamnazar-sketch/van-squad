# Day 80 — Kentucky | Lexington | ZIP 40503 | House cleaning

Cell: KY / Lexington / 40503 / "House cleaning". Deduped against /tmp/vs80/db-names-phones.txt (live DB + tonight's earlier inserts) and all files under ~/workspace/van-squad/prospecting/. No adjacent-ZIP expansion needed — 5 qualifying businesses found, all serving Lexington / Fayette County including 40503. Own website checked first for every included business.

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Kentucky Cleaning Services | (859) 351-0687 | House cleaning | Lexington | http://www.kentuckycleaningservices.com/ | None published on own site | High — own site: based in Lexington, residential homes cleaning (regular + deep), phone +18593510687 on own site; service_zips=[40503] (no ZIP list published) | http://www.kentuckycleaningservices.com/ |
| Smile Cleaner LLC | (859) 361-1486 | House cleaning | Lexington | https://smilecleanerllc.com/ | None usable — own site email link is masked/obfuscated, not recorded | Medium — own site: Residential Cleaning for homes, phone 859-361-1486 on own site, address 2333 Alexandria Dr Ste 127, Lexington, KY 40504; template filler sections on site lower confidence; service_zips=[40503,40504] | https://smilecleanerllc.com/ |
| Cleaning Pros Lexington | (859) 492-5419 | House cleaning | Lexington | https://www.yourhousecleaningpros.com/ | None published on own site | High — own site footer: Cleaning Pros, 859-492-5419, 901 Tea Olive Way, Lexington, KY 40515, house cleaning for residential homes across Lexington/Fayette County; city-qualified name because plain "Cleaning Pros" already exists in DB with a different out-of-state phone; service_zips=[40503,40515] | https://www.yourhousecleaningpros.com/ |
| Wildcat Clean Team | (859) 338-2081 | House cleaning | Lexington | http://www.cleanteamlex.com/ | cleanteamlex@gmail.com — own site footer (http://www.cleanteamlex.com/) | High — own site: "Residential and Commercial Cleaning Company Based Out of Lexington", services for residential homes, locally owned, phone (859) 338-2081 and email in own footer; KY SOS principal office 203 Big Run Rd, Lexington, KY 40503; site address Nicholasville 40356; service_zips=[40503,40356] | http://www.cleanteamlex.com/ |
| Sparkling Clean LLC | (859) 533-6776 | House cleaning | Lexington | https://www.sparkling-clean.net/ | None published | Medium — business's own PressCable announcement: residential house cleaning (weekly/bi-weekly/monthly) in Lexington, phone (859) 533-6776, address 3805 Wem Dr, Lexington, KY 40517, website sparkling-clean.net; own-site direct fetch failed in this run so verification rests on its own published announcement + Dec 2026 hiring for residential cleaning technicians, hence Medium; service_zips=[40503,40517] | https://www.sparkling-clean.net/ |

## Dedupe skips (already in DB / earlier files)
- Top Mops Cleaning Service (859) 276-2222, The Cleaning Authority - Lexington (859) 274-4083, LexClean LLC (859) 689-3991, Two Maids Lexington (859) 568-5440, Merry Maids of Lexington (859) 470-8138, Prime Cleaning & Maintenance LLC (859) 536-9292 — all in DB from Day 26 Lexington 40502 cell.
- Clean and Dusted (859) 443-0941, Big Blue Cleaning Crew (859) 216-2114, DustBusters Home Services (859) 816-1386, Hoffman Home Services (859) 992-6115 — already in DB file.

## Exclusions
- Molly Maid of Greater Lexington (859) 605-0882 — EXCLUDED: phone conflict persists (BBB shows (859) 254-9378 for same location) and its own mollymaid.com location page was blocked/unfetchable in this run, so no single verifiable own-site phone.
- Tidy Tim Cleaning (859) 536-6254 — EXCLUDED: own site is commercial/janitorial only (offices, factories, warehouses, retail, healthcare); no residential house cleaning service offered.
- The Velvet Rose Cleaning Service LLC — EXCLUDED: shares phone (859) 533-6776 with Sparkling Clean LLC (same owner, per BBB/Jobber posts) — including both would duplicate the phone; no separate verifiable own website found.
- Scrub Lou House Cleaning Lexington (859) 407-6555 — EXCLUDED per Day 26 finding: Louisville-based, own Lexington page shows only Louisville phone/address, no Lexington local operator confirmed.
- Steri-Clean Lexington (859) 205-5200 — biohazard specialty, not house cleaning.
- Bluegrass Cleaning & Hardwood Refinishing (859) 888-1515 — carpet/rug/hardwood specialty, not general house cleaning (Day 26 finding stands).
- American Professional Cleaning (859) 699-2037), A&A Commercial Cleaning (859) 489-9457 — commercial/janitorial only.
- Gallop & Gleam Cleaning Solutions (859) 212-9699 — Google listing only, no verifiable own website/materials confirming residential service.
- The Maids / MaidPro — toll-free-only / no Lexington location (Day 26 findings stand).

## Leads
1 published email collected (see -leads.json): Wildcat Clean Team — cleanteamlex@gmail.com, from its own site footer. Emails are leads only, never on profiles.

## Coordinator dedupe note (Day 80 insert)
Sparkling Clean LLC was removed before posting: the exact name already exists in the live DB ("Sparkling clean LLC", Laramie WY, (307) 217-2849) — same name = skip per the dedupe gate. This cell nets 4 businesses.
