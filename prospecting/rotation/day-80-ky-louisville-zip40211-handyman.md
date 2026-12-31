# Day 80 — Kentucky | Louisville | ZIP 40211 | Handyman

Cell: KY / Louisville / 40211 / "Handyman" (exact label as assigned). Date: 2026-12-31 (Day 80 run).

**ZIP note:** 40211 (Shawnee / Portland, west Louisville) itself yielded no qualifying business with its own verifiable website confirming on-site handyman service — the west-Louisville operators found are listing-only (see Excluded). The 3 businesses below are Louisville operators whose own sites confirm handyman work at customers' homes across Louisville generally ("throughout Louisville" / "All Neighborhoods" / "We work in Louisville"), which includes 40211. No adjacent-ZIP expansion was needed to reach 3, and no business publishes a ZIP list, so service_zips = ["40211"] only for every business.

**Dedupe:** Every candidate name AND phone checked against (a) /tmp/vs80/db-names-phones.txt (6,562 live-DB rows plus tonight's Wave 1 inserts — including the Wave 1 Louisville 40204 Handyman cell) and (b) `grep -r` across all of ~/workspace/van-squad/prospecting/. Zero name or phone matches for the 3 businesses below. Skips are listed under Dedupe skips.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Legacy Repairs and Remodeling | (502) 906-6959 | Handyman | Louisville | https://legacy-remodeling.com/ | Luke@legacy-remodeling.com — own site footer, https://legacy-remodeling.com/ | High — own site: "Legacy is Your Trusted Source for Design/Build Remodeling & Home Repair in Louisville, Kentucky," services list includes "General Handyman Services: Addressing various small repair or maintenance tasks" plus drywall, painting, door/window and fence repair at homes; footer prints "Legacy Repairs & Remodeling, 105 Daventry Ln. Suite 203, Louisville, KY 40223. +1-502-906-6959" and the email | https://legacy-remodeling.com/ |
| Handyman Ken | (502) 520-4536 | Handyman | Louisville | https://www.callhandymanken.com/ | None collected — own site shows an email link only in obfuscated "[email protected]" form, so no address was guessed or recorded | High — own site: "Veteran-owned, insured handyman in Louisville, KY. Small repairs and installs: TV mounting, ceiling fans, drywall, faucets, light fixtures, door repair, furniture assembly," service area listed as "All Neighborhoods / Louisville," phone +1-502-520-4536 printed on its own pages; work is performed in customers' homes in a single visit | https://www.callhandymanken.com/blog/when-to-call/ |
| The Tenant Turn | (502) 678-9060 | Handyman | Louisville | https://www.thetenantturn.com/ | alex@thetenantturn.com — own site, https://www.thetenantturn.com/services/handyman/concrete-repair/ | Medium — own site: "Everything we do is part of one Louisville handyman service" (drywall, painting, doors/trim, faucets/fixtures, mounting, concrete step repair at homes), names Shively among the Louisville areas it works in and states "We work in Louisville, southern Indiana and the towns around them," with phone (502) 678-9060, email alex@thetenantturn.com and "Louisville, KY 40222" on its own pages; Medium because it also does rental-turnover/cleaning work and publishes no ZIP-level list | https://www.thetenantturn.com/services/handyman/concrete-repair/ |

## Email leads

2 published addresses collected, both from the businesses' own websites:
- Luke@legacy-remodeling.com (Legacy Repairs and Remodeling — https://legacy-remodeling.com/)
- alex@thetenantturn.com (The Tenant Turn — https://www.thetenantturn.com/services/handyman/concrete-repair/)

Recorded in `day-80-ky-louisville-zip40211-handyman-leads.json`. Handyman Ken publishes no readable email (obfuscated link only) — none collected.

## Dedupe skips (already in live DB / tonight's Wave 1 — skipped, not re-listed)

- **Professional Handyman, (502) 271-0090** — already in live DB (Day 26, Louisville).
- **HomeWise Handyman, (502) 503-5050** — already in live DB (Day 26).
- **My Best Handyman, (502) 531-5744** — already in live DB (Day 26).
- **First Step Fixin LLC, (502) 643-2759** — already in live DB (Day 26).
- **High Bridge Development, (502) 861-6100; Louisville Handyman & Remodeling, (502) 244-1501; Handyman Connection of Newburg, (502) 795-2225; Huckleberry Handyman Services, (502) 653-3384; Huber Homes, (502) 208-9358** — all inserted tonight in Wave 1 (40204 Handyman cell, present in /tmp/vs80/db-names-phones.txt).
- **Get It Done, (502) 714-2416 (Louisville listing)** — name "Get It Done" already in live DB ((312) 626-0795); same-name dedupe skip. Its own site (getitdone4u.com) is also only a "Launching Soon" page with no phone or service confirmation.

## Excluded

- **Mr. Handyman of Louisville Northeast, (502) 804-2355** — locally owned franchise, but its own operator page says its team "serves Anchorage, Lake Forest, Douglas Hills, Indian Hill, Prospect, etc." (northeast suburbs, office 40243); service to west Louisville / 40211 was not confirmed from its own materials (consistent with the Wave 1 40204 exclusion). Its generic Louisville page says "throughout Louisville," but the operator's own service-area list does not include the west side.
- **Hey Fred, (502) 215-0029, 901 S 15th St, Louisville, KY 40210 (adjacent ZIP)** — listing/Houzz phone only; its only web presence found is a Nextdoor page (per its LinkedIn), with no own website whose materials confirm on-site handyman service.
- **Ben Tyler Building & Remodeling / Ben Tyler's Handyman Plus, (502) 583-7252 on own site / (502) 583-4626 on Google listing** — own site (1115 Lexington Rd, Louisville, KY 40204) presents building/remodeling and new-home construction only; no handyman service confirmed on its current own site, and the two phones conflict (same exclusion as Wave 1).
- **Andy OnCall Handyman Services, (502) 473-7675** — franchise location (2815 Taylorsville Rd); its own Louisville page (andyoncall.com/louisville-ky/) returned 404 in this run, so on-site service could not be confirmed from its own materials (same as Wave 1).
- **HamHed, LLC, (812) 590-1892, Jeffersonville, IN** — own site (hamhed.com) is commercial facility services (janitorial, floor care, property maintenance, window cleaning, pest control) for facilities/government properties, not residential handyman work in Louisville homes; also an Indiana operator, not Louisville.
- **MCM Home Maintenance, (502) 489-1222** — own site confirms handyman work and Greater Louisville service, but the business is based in Clarksville, IN ("We are based in Clarksville and review handyman requests in Jeffersonville, New Albany, Sellersburg and Greater Louisville") — not a Louisville-city operator for this cell.
- **We Can Do, LLC, (502) 551-3331; Dan The Handyman; FivePillars LLC; B Created; Community 1st Handyman Services, (502) 768-1649; Capitol Construction LLC, (502) 321-9100; Fix-It Nick, LLC, (502) 333-4042; Two Guys With Tools Inc, (502) 384-0778; Right Hand Man Service LLC, (502) 693-8836; Quality Handyman Solutions, (502) 200-2834; Gutter Rats, (502) 368-8285; Jupiter's Handyman Services, (502) 294-1638; Scott's Handyman Service, (502) 468-8337** — public-listing (Angi/HomeAdvisor/Dirt/Houzz/Google) phones only, with no verifiable own website confirming on-site handyman service in Louisville from the business's own materials.
- **Square Nail Handyman Co. / Punchlist (template sites with (502) 555-xxxx numbers)** — website-template demo pages with fictional 555 numbers; not verifiable real businesses.
- **Thumbtack / HomeAdvisor / Angi / Taskrabbit listings as sources** — national lead-gen / marketplace listings were never used as a source for a business.

## Files

- `day-80-ky-louisville-zip40211-handyman.md` (this file)
- `day-80-ky-louisville-zip40211-handyman-inserts.json` — 3 businesses + 3 listings, validated with `python3 -m json.tool`
- `day-80-ky-louisville-zip40211-handyman-leads.json` — 2 leads, validated with `python3 -m json.tool`

No database inserts were made; no files outside this cell's batch files were edited.
