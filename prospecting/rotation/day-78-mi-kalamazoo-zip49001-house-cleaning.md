# Day 78 — Michigan × Kalamazoo × ZIP 49001 × House cleaning

- **Cell:** MI | Kalamazoo | 49001 | House cleaning (exact label)
- **Date:** 2026-12-29 (Day 78 run)
- **Expansion:** None needed — 5 qualifying businesses found serving Kalamazoo / 49001. No adjacent-ZIP expansion.
- **Dedupe:** Every candidate name AND phone checked against (a) `day78-dump-opening.json` and (b) grep across all of `~/workspace/van-squad/prospecting/` including Day-78 files (inserts/md files, excluding dump snapshots). Included businesses: no name or phone match in the dump or in any prior inserts file. Notes: Xpress Maids / (269) 244-3424 appears only as an *excluded* mention in the Day-24 Livonia cell (no Livonia service confirmed there; it was never inserted) — Kalamazoo service is confirmed on its own site here, so it is not a duplicate insertion. Jeannie Cleaning was skipped as a true duplicate (see Excluded).
- **Phone rule:** All phones are Michigan local (269) numbers; none is toll-free-only.
- **Mobile/on-site:** House cleaning is performed inside the customer's home; each business's own materials / listing description confirm residential home cleaning in Kalamazoo.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Xpress Maids | (269) 244-3424 | House cleaning | Kalamazoo | http://www.xpressmaids.com/ | info@xpressmaids.com — http://www.xpressmaids.com/ | High — own site: "Professional residential cleaning in Kalamazoo, Portage, and Southwest Michigan", team arrives at the home fully equipped, phone (269) 244-3424 and email printed on the site | http://www.xpressmaids.com/ |
| Premier Cleaning Specialists | (269) 364-1192 | House cleaning | Kalamazoo | https://premiercleaningspecialists.com | — none published that could be verified | Medium — Angi profile: locally owned, "full range of cleaning services to Kalamazoo & surrounding areas", residential cleaning, phone 269-364-1192, address 231 Fairfax Ave, Kalamazoo; Google listing corroborates phone/website; held at Medium because its own site could not be fetched in this run | https://www.angi.com/companylist/us/mi/kalamazoo/premier-cleaning-specialists-reviews-8603759.htm |
| Molly Maid of Kalamazoo / Portage | (269) 464-4425 | House cleaning | Kalamazoo | https://www.mollymaid.com/locations/kalamazoo-portage/?cid=LSTL_MLY000192 | — none published that could be verified | Medium — Yelp/Google: locally owned and operated, in-home cleaning, address 3800 Covington Rd, Kalamazoo, MI 49001, phone (269) 464-4425; Medium because it is a franchise location page rather than a standalone local site | https://www.yelp.com/biz/molly-maid-of-kalamazoo-portage-kalamazoo-5?adjust_creative=dWJMtmYxpd5N5yoyzSuhtA&utm_campaign=yelp_api&utm_medium=api_v2_search&utm_source=dWJMtmYxpd5N5yoyzSuhtA |
| The Cleaning Authority - Kalamazoo | (269) 924-0015 | House cleaning | Kalamazoo | https://www.thecleaningauthority.com/kalamazoo/our-cleaning-services/house-cleaning/ | — none published that could be verified | Medium — own Kalamazoo location page: professional house cleaning for homes in and around Kalamazoo, MI, recurring in-home visits, phone (269) 924-0015 printed there; Medium because it is a franchise location (Portage office, 49002) rather than a standalone local site | https://www.thecleaningauthority.com/kalamazoo/our-cleaning-services/house-cleaning/ |
| Expert Cleaning Services | (269) 349-1414 | House cleaning | Kalamazoo | https://www.calltheexperts.com/ | contact@calltheexperts.com — https://www.calltheexperts.com/blog | High — own site contact block: 635 N 9th St, Suite F, Kalamazoo, MI 49009, phone (269) 349-1414 and email contact@calltheexperts.com printed there; own materials describe recurring residential cleaning for West Michigan homeowners | https://www.calltheexperts.com/ |

## Email leads

Published emails only, from the business's own website — kept separate, never on profiles:

| Business | Email | Source URL |
|---|---|---|
| Xpress Maids | info@xpressmaids.com | http://www.xpressmaids.com/ |
| Expert Cleaning Services | contact@calltheexperts.com | https://www.calltheexperts.com/blog |

2 leads — see `day-78-mi-kalamazoo-zip49001-house-cleaning-leads.json`.

## Excluded

- **Jeannie Cleaning** ((269) 762-2111 for Kalamazoo/Portage, hello@jeanniecleaning.com) — DUPLICATE: name already in the live DB / Day-24 Grand Rapids inserts as "Jeannie Cleaning" (616) 236-3655, ZIP 49503. Same name = skip per dedupe rule, even though the Kalamazoo phone differs.
- **Rocketship Cleaning Service** ((888) 745-1454) — EXCLUDED: toll-free-only phone.
- **Too Clean** ((269) 345-2200) — EXCLUDED: own materials lead with commercial janitorial service; residential house cleaning not confirmed.
- **Stanley Steemer, Bio-Kleen Products, HNB Building Services** — EXCLUDED: carpet cleaning / cleaning products / building services, not residential house cleaning.
- **Tidy Maids L.L.C. Kalamazoo House Cleaners** ((269) 271-5449), **Heavenly Clean Homes** ((269) 568-6279) and other Google-listing-only cleaners — not included: no verifiable own website/materials confirming service in this run (kept out rather than relying on a listing alone when 5 stronger businesses qualified).
- **HomeAdvisor / Angi / Care.com marketplaces and national lead-gen listings** — no local operator of their own; excluded by rule (Angi used only as a corroborating profile source for Premier, above).

## Files

- `day-78-mi-kalamazoo-zip49001-house-cleaning.md` (this file)
- `day-78-mi-kalamazoo-zip49001-house-cleaning-inserts.json` — 5 businesses + 5 listings
- `day-78-mi-kalamazoo-zip49001-house-cleaning-leads.json` — 2 leads

No database inserts were made; no files outside this cell's batch files were edited.
