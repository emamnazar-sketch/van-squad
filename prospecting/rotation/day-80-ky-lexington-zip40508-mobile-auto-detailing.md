# Day 80 — Kentucky × Lexington × ZIP 40508 × Mobile auto detailing

- **Cell:** KY | Lexington | 40508 | Mobile auto detailing (exact label)
- **Date:** 2026-12-31 (Day 80 run)
- **Expansion:** None needed — 4 qualifying businesses found. All serve Lexington generally (including 40508) from their own materials; none publishes a service-ZIP list, so service_zips = ["40508"] only — city/area names and radii were NOT converted into ZIPs.
- **Dedupe:** Every candidate name AND phone checked against /tmp/vs80/db-names-phones.txt (live DB + tonight's earlier inserts) and grep across ~/workspace/van-squad/prospecting/. Duplicates noted below.
- **Phone rule:** All phones are Lexington local (859) numbers verified on the business's own website/booking page. None is toll-free-only.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| BAM Mobile Detailing | (859) 710-1320 | Mobile auto detailing | Lexington | https://www.bamdetailingllc.com/ | info@bamdetailingllc.com — https://www.bamdetailingllc.com/ | High — own site: "100% mobile and self-sufficient… brings professional, shop-quality results directly to your driveway anywhere in Lexington, KY", own water/power, phone and email printed on site, Lexington address 2635 Calgary, Lexington, KY 40509 | https://www.bamdetailingllc.com/ |
| 859 Mobile Detailing | (859) 469-3475 | Mobile auto detailing | Lexington | https://booking.getdetaild.com/859mobiledetailing | — none published on its booking page | High — own booking page: "premium mobile detailing services throughout Lexington… we bring professional equipment… directly to you home or workplace", "We're mobile — we bring everything we need", 20-mile radius, phone "+1 859 469 3475" printed on page | https://booking.getdetaild.com/859mobiledetailing |
| Fuller Detailing | (859) 699-1127 | Mobile auto detailing | Lexington | https://fullerautodetailing.com/ | Fullerdetailing21@gmail.com — https://fullerautodetailing.com/how-to-choose-a-mobile-detailer-central-kentucky/ | High — own site: "Fuller Detailing is a fully reviewed, transparent mobile detailing business serving Lexington and Central Kentucky", "to every appointment, home or office", phone 859-699-1127 and email printed on site, LOCATION: Lexington, KY | https://fullerautodetailing.com/how-to-choose-a-mobile-detailer-central-kentucky/ |
| Mr Sparkle | (859) 277-2822 | Mobile auto detailing | Lexington | https://www.mrsparkle-carwash.com/ | — none published on its own site that could be verified | Medium — own site has a dedicated Mobile Detailing service: "We bring water, power, and full detailing kit to your driveway, office, or job site. Service area: Lexington… Forrest runs the mobile crew", CONTACT block prints (859) 277 2822 at 173 Collins Lane, Lexington, KY 40503; graded Medium because it is a shop-first car wash (mobile is one service line) and its site also shows a second call number (+1-859-800-3515), so the CONTACT-block number was used | https://www.mrsparkle-carwash.com/ |

## Email leads
2 published emails, both from the business's own website — see leads.json: BAM Mobile Detailing (info@bamdetailingllc.com), Fuller Detailing (Fullerdetailing21@gmail.com).

## Dedupe skips (already in DB / prior prospecting)
- Carpenter's Mobile Detail (859) 588-3843, Lex Express Detailing (859) 559-8022, The Right Choice Mobile Detail (859) 420-5461, Triple Threat Detailing (859) 421-0692, Soft Touch Auto Detail LLC (859) 421-6121, Kleen Mobile Car Wash and Detail (859) 982-9152 — all in Day 26 Lexington 40509 cell and in db-names-phones.txt; skipped by name+phone.
- Shine Masters Mobile Detailing (859) 279-2050 — in db-names-phones.txt; also its own site is Cincinnati-based; skipped.

## Excluded
- Prime Shine Mobile Detailing — Lexington Google listing with website primeshinedetailing.com but no Lexington phone on the listing; that domain's current business is Virginia Beach, VA (757) — no verifiable Lexington phone/mobile confirmation from own materials; excluded. (Its site also returned 403 on fetch.)
- NCT Auto Mobile Detailing (859) 317-3863 — listing-only (1145 Appian Crossing Way, Lexington), no own website found to confirm mobile service; excluded.
- Central Kentucky Mobile Detailing (859) 667-1236 — listing-only, no own website found (same exclusion as Day 26); excluded.
- Clover Mobile Detailing — headquarters Georgetown, KY, no verifiable public phone found; excluded for this Lexington cell.
- Shinestudiolex (859) 753-2316 — based in Versailles, KY 40383, not Lexington; excluded for this cell.
- Tornado Shine — Georgetown-based (Day 26 exclusion stands); excluded.
- SV Car Detailing (859) 327-1225 — own materials do not clearly confirm mobile/come-to-you detailing (Day 26 exclusion stands); excluded.
- Shirley's Mobile Detail (859) 381-7430 — listing marked Possibly Temporarily Closed, no own website; excluded.
- Trouts Detailing (937) 272-2043 — non-local phone, own site unverifiable/placeholder (Day 26 exclusion stands); excluded.
- H's Automobile Detailing (859) 420-0115 — Square site yielded no readable mobile confirmation; excluded as unverifiable.
- Lexington Mobile Detailing Pros / Lexington Auto Detailing Pros LLC — "Pros" lead-gen style name, no verifiable operator phone/site; excluded.
- LexPro Auto Spa, On Point Details, Lexington Detailing LLC, Dings Dents 'N Details, OCDetailing, KD Auto Detailing — fixed Lexington shops, no mobile service confirmed on own materials; excluded.
- Daniels Mobile Detailing — mentioned only in a third-party Medium article, no own site/phone verifiable; excluded.

## Files
- day-80-ky-lexington-zip40508-mobile-auto-detailing.md (this file)
- day-80-ky-lexington-zip40508-mobile-auto-detailing-inserts.json — 4 businesses + 4 listings, validated with python3 -m json.tool
- day-80-ky-lexington-zip40508-mobile-auto-detailing-leads.json — 2 leads, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
