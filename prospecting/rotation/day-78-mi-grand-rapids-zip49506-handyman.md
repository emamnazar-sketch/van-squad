# Day 78 — Michigan × Grand Rapids × ZIP 49506 × Handyman

- **Cell:** MI | Grand Rapids | 49506 | Handyman (exact category label)
- **Date:** 2026-12-29 (Day 78 run)
- **Expansion:** None needed — 5 qualifying businesses found serving Grand Rapids / 49506 (East Grand Rapids). No adjacent-ZIP expansion.
- **Dedupe:** Every candidate name AND phone checked against (a) `day78-dump-opening.json` (6,373 rows) and (b) `grep -r` across all of `~/workspace/van-squad/prospecting/` including Day-78 files. No name or phone matches for the 5 included. Grep hits for fragments of two phones were unrelated out-of-state businesses with different area codes ((509) 295-8679, (907) 333-0063). The 10 Grand Rapids handymen from Day 24 (ZIP 49525) — Ace Handyman Services Grand Rapids, Grand Rapids Handyman, Smith Home Improvements, Go To Property Maintenance, Deluxe Handyman Service, Handyman Connection of Ada Servicing Grand Rapids, Huizenga Home Repair Services, Kurtis Building & Repair LLC, SJK Handyman Services, Mr. Handyman of Greater Grand Rapids — are already in the live DB and were NOT repeated.
- **Phone rule:** All phones are Michigan local (616) numbers, verified on the business's own website; none is toll-free-only.
- **Mobile/on-site:** Each business's own materials confirm handyman/home-repair work performed at the customer's home in Grand Rapids / East Grand Rapids (Fulton Homes explicitly lists East Grand Rapids; the others list Grand Rapids / greater Grand Rapids / Kent County).
- **service_zips rule:** Target ZIP 49506 plus only a business's own published service-area ZIPs. None publishes a ZIP list (they publish city/area lists), so every service_zips = ["49506"] only.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Trusted Hands Services | (616) 558-2504 | Handyman | Grand Rapids | https://trustedhandsmi.com/ | Nick.Kasten.THS@gmail.com — https://trustedhandsmi.com/ | High — own site: locally owned handyman handling repairs, maintenance and honey-do lists at West Michigan homes, based in Cedar Springs serving the greater Grand Rapids metro, phone and email printed in its contact block | https://trustedhandsmi.com/ |
| Titan Home & Exterior Services | (616) 419-0797 | Handyman | Grand Rapids | https://www.titan-home-services.com/ | info@titan-home-services.com — https://www.titan-home-services.com/our-approach | High — own site: "structured home support and handyman service based in Wyoming, MI, serving Grand Rapids," minor repairs, TV mounting and senior safety upgrades in customers' homes, main phone 616-419-0797 and email printed there | https://www.titan-home-services.com/our-approach |
| Fulton Homes Service Crew | (616) 333-0063 | Handyman | Grand Rapids | https://fulton-homes.com/handyman-services/ | — none published on its handyman page that could be verified | High — own handyman page: in-house carpenter crew for repairs, maintenance and small improvements at customers' homes, serving list explicitly includes East Grand Rapids (49506), phone (616) 333-0063 printed there | https://fulton-homes.com/handyman-services/ |
| Buckland Property & Repair | (616) 295-8679 | Handyman | Grand Rapids | https://www.repairbuck.com | eric@repairbuck.com — https://www.repairbuck.com | High — own site: "Handyman & Property Manager servicing Oceana, Kent, & Ottawa County," handyman services across West Michigan, call/text 616-295-8679 and email printed in its Contact Us block; LinkedIn lists HQ Grand Rapids, MI | https://www.repairbuck.com |
| Shap 616 | (616) 780-8631 | Handyman | Grand Rapids | https://shap-616.com/ | 616shap@gmail.com — https://shap-616.com/ | Medium — own site: home repair and general maintenance across Grand Rapids and West Michigan (Google category: Handyman), phone +1-616-780-8631 and email printed there, service list includes Grand Rapids and Kentwood; Medium because the site leads with remodeling/emergency repair rather than the word "handyman" | https://shap-616.com/ |

## Email leads

Published emails only, from the business's own website — kept separate, never on profiles:

| Business | Email | Source URL |
|---|---|---|
| Trusted Hands Services | Nick.Kasten.THS@gmail.com | https://trustedhandsmi.com/ |
| Titan Home & Exterior Services | info@titan-home-services.com | https://www.titan-home-services.com/our-approach |
| Buckland Property & Repair | eric@repairbuck.com | https://www.repairbuck.com |
| Shap 616 | 616shap@gmail.com | https://shap-616.com/ |

4 leads — see `day-78-mi-grand-rapids-zip49506-handyman-leads.json`. Fulton Homes Service Crew publishes no email on its handyman page that could be verified, so no lead was collected for it.

## Excluded

- **Day-24 Grand Rapids handymen (49525 cell, 10 businesses)** — all skipped as duplicates already in the live DB (see Dedupe above).
- **Ace Handyman Services Grand Rapids Central & Lakeshore ((616) 271-0665, Zeeland)** — separate Ace location based in Zeeland; the Grand Rapids Ace location is already in the directory, and adding a second Ace office for this ZIP would pad the cell.
- **Qualified Maintenance & Home Improvement ((616) 600-4675)** — no own website could be verified in this run (listing/Angi/HomeAdvisor data only), so mobile service could not be confirmed from the business's own materials; excluded, as in Day 24.
- **Helping Hands Handyman Services ((616) 209-9024), Total Home Handyman (Cutlerville), Aaron's Handyman Services, Doug's Handyman & Remodeling, Drew's Mighty Mechanics, F.O.G The Home Repair, West Michigan Home Repairs** — listing-only records with no own website confirming mobile/on-site handyman service from the business's own materials.
- **Angi / HomeAdvisor / Thumbtack / HomeGuide matching pages** — national lead-gen with no local operator; excluded by rule.

## Files

- `day-78-mi-grand-rapids-zip49506-handyman.md` (this file)
- `day-78-mi-grand-rapids-zip49506-handyman-inserts.json` — 5 businesses + 5 listings, exact specified shape (no extra keys, no email field on businesses)
- `day-78-mi-grand-rapids-zip49506-handyman-leads.json` — 4 leads

No database inserts were made; no js/data.js edits; no git actions.
