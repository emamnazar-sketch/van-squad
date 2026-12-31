# Day 80 — Kentucky × Louisville × ZIP 40204 × Handyman

- **Cell:** KY | Louisville | 40204 | Handyman (exact label as assigned)
- **Date:** 2026-12-31 (Day 80 run)
- **Expansion:** None needed — 5 qualifying businesses found in the Louisville metro serving 40204 / the Highlands (40204 is the Highlands / Bardstown Road ZIP). No adjacent-ZIP expansion was required to reach 3+.
- **Dedupe:** Every candidate name AND phone checked against (a) a fresh live-DB dump pulled this run from Supabase REST (6,562 businesses; saved by coordinator pattern to /tmp/vs80/db-names-phones.txt — the file was missing at start, so it was regenerated from the live DB using the anon key in js/config.js) and (b) `grep -r` across all of `~/workspace/van-squad/prospecting/`. Zero name or phone matches for the 5 businesses below. Duplicates found and skipped are listed under Dedupe skips.
- **service_zips:** No business below publishes a ZIP-code list, so every business gets ["40204"] only. City/neighborhood service areas were NOT converted into ZIPs.
- **Mobile/on-site:** Each business's own materials confirm handyman work performed at the customer's home in Louisville (High Bridge and Louisville Handyman & Remodeling explicitly for the Highlands / Bardstown Road / Cherokee Triangle area that includes 40204).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| High Bridge Development | (502) 861-6100 | Handyman | Louisville | https://highbridgedev.com/handyman-today/ | info@highbridgedev.com — published on its own handyman page, https://highbridgedev.com/handyman-today/ | High — own site has a dedicated handyman page ("Handyman Today": doors, drywall, fixtures, deck/gutter work in one home visit), says "We also work in … Cherokee Triangle, Clifton … as well as along Bardstown Road" and testimonials from "our older Highlands home", phone (502) 861-6100 printed on the page | https://highbridgedev.com/handyman-today/ |
| Louisville Handyman & Remodeling | (502) 244-1501 | Handyman | Louisville | https://louhandyman.com/service-areas/highlands-louisville-ky/handyman-services/ | — none published on the pages fetched | High — own site has a dedicated "Handyman Services in the Highlands, KY" page: "One of our craftsmen comes out for a four-hour visit, works through it item by item", serving Belknap, Strathmoor, Cherokee Gardens, Bonnycastle, Highlands-Douglass (the 40204 Highlands), phone 502-244-1501 printed repeatedly on the page | https://louhandyman.com/service-areas/highlands-louisville-ky/handyman-services/ |
| Handyman Connection of Newburg | (502) 795-2225 | Handyman | Louisville | https://handymanconnection.com/newburg/ | — none published on the page fetched | Medium — own local page: local operator at 4634 Taylor Blvd, Louisville, KY 40216, "provides reliable home repair, remodeling, and maintenance services throughout Louisville", phone (502) 795-2225 printed on its own page; graded Medium because its service list names Louisville generally (incl. Strathmore Village) rather than 40204 specifically, and it is a franchise location (locally operated) | https://handymanconnection.com/newburg/ |
| Huckleberry Handyman Services | (502) 653-3384 | Handyman | Louisville | https://www.thehuckleberryhandyman.com/ | — none published on the page fetched | Medium — own site: "Huckleberry Handyman Services | Louisville Handyman … quick fix, routine maintenance, or a growing list of to-dos around the house", footer "Huckleberry Handyman Services, 106 Production Court, Louisville, KY 40299-2001. (502) 653-3384"; graded Medium because its site is sparse/templated and does not name 40204 specifically | https://www.thehuckleberryhandyman.com/ |
| Huber Homes | (502) 208-9358 | Handyman | Louisville | https://www.thehuberhomes.com | — none published on the page fetched | Medium — own site: "Proudly serving Southern Indiana, Louisville, KY, & surrounding areas", a dedicated "HANDYMAN REPAIRS" section (drywall, doors, caulk, shelving, TV mounting — "The whole list, one visit"), "Call 502-208-9358" printed on its own site; graded Medium because no Louisville street address is published and it also serves Southern Indiana | https://www.thehuberhomes.com |

## Email leads

1 published address collected, from the business's own website: info@highbridgedev.com (High Bridge Development — https://highbridgedev.com/handyman-today/). Recorded in `day-80-ky-louisville-zip40204-handyman-leads.json`. The other 4 businesses publish no email on the pages fetched. Note: the old jfrench@louhandyman.com address appears only in 2012–2014 Louisville Handyman, Inc. newsletters — it was NOT collected, as it is not published on the current louhandyman.com site.

## Dedupe skips (already in live DB / prior prospecting — skipped, not re-listed)

- **Professional Handyman, (502) 271-0090** — already in live DB (added Day 26, Louisville 40219 cell).
- **HomeWise Handyman, (502) 503-5050** — already in live DB (Day 26).
- **My Best Handyman, (502) 531-5744** — already in live DB (Day 26).
- **First Step Fixin LLC, (502) 643-2759** — already in live DB (Day 26).

## Excluded

- **Mr. Handyman of Louisville Northeast, (502) 804-2355** — locally owned franchise, but its own site says its team "serves Anchorage, Lake Forest, Douglas Hills, Indian Hill, Prospect, etc." (northeast suburbs, office 40243); service to the Highlands / 40204 was not confirmed from its own materials.
- **Andy OnCall Handyman Services, (502) 473-7675** — franchise location (2815 Taylorsville Rd); its own Louisville page (andyoncall.com/louisville-ky/) returned 404 in this run, so on-site service could not be confirmed from its own materials.
- **Ben Tyler Building & Remodeling / Ben Tyler's Handyman Plus, (502) 583-7252 on its own site / (502) 583-4626 on its Google listing** — own site (1115 Lexington Rd, Louisville, KY 40204) presents building/remodeling and new-home construction only; no handyman service is confirmed on its current own site, and the two phones conflict.
- **Two Guys With Tools Inc, (502) 384-0778** — Google-listing phone only; no verifiable own website (its namesake domain is for sale), so on-site handyman service could not be confirmed from its own materials.
- **Louisville's Handyman, (502) 907-2373 (1105 Bardstown Rd); River City Handyman, (502) 451-8712; Quality Handyman Solutions, (502) 200-2834; Right Hand Man Service LLC, (502) 693-8836; Derby City Tradesman, (502) 939-0641; No Worries Home Services, (502) 592-8753; Hey Fred, (502) 215-0029; Gutter Rats, (502) 368-8285; Thompson's Custom Builders, (502) 965-3718; Fix-It Nick, LLC, (502) 333-4042** — listing phone only, with no own website whose materials could be verified confirming on-site handyman service for this cell (Fix-It Nick's namesake site is a California garage business).
- **Certified Handyman, LLC** — Kentucky Secretary of State record shows it was administratively dissolved on October 12, 2024 for failure to file its 2024 annual report; not a verifiable operating business.
- **Handyman Connection / Thumbtack / HomeAdvisor / Angi / Airtasker listings as sources** — national lead-gen / marketplace listings were never used as a source for a business (Handyman Connection of Newburg above is sourced from its own local page, not a marketplace).

## Files

- `day-80-ky-louisville-zip40204-handyman.md` (this file)
- `day-80-ky-louisville-zip40204-handyman-inserts.json` — 5 businesses + 5 listings, validated with `python3 -m json.tool`
- `day-80-ky-louisville-zip40204-handyman-leads.json` — 1 lead, validated with `python3 -m json.tool`

No database inserts were made; no files outside this cell's batch files were edited.
