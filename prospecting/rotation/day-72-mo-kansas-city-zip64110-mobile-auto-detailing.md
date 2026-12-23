# Day 72 — Missouri, Kansas City — ZIP 64110 — Mobile auto detailing

Count: 3 businesses included.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Kanes Mobile Auto Detailing | (816) 351-9529 | Mobile auto detailing | Kansas City | https://kanesmobiledetailing.jobbersites.com/ | None usable — own site shows a Cloudflare-protected "[email protected]" link, actual address not readable, so no email recorded (never guessed) | High — Own site: "Expert, convenient vehicle cleaning and detailing services brought right to your location", "Convenient on-location service", phone (816) 351-9529 on own site contact section | Own website | No match by name or phone in day72-dump-opening.json (5,985 rows) or any prospecting file |
| A.M. Mobile Detail | (816) 606-0032 | Mobile auto detailing | Kansas City | https://ammobiledetails.com | None found | High — Own site: "Yes! A.M. Mobile Detail is 100% mobile. We bring our full professional detailing setup directly to your driveway, apartment parking bay, or workplace", "call/text us directly at (816) 606-0032", Kansas City, MO address on own site | Own website | No match by name or phone in DB dump or any prospecting file; BBB profile corroborates same phone |
| Clean Car KC | (913) 227-4780 | Mobile auto detailing | Kansas City | http://www.cleancarkc.com/ | None found | High — Own site (as At Home Car Detail / Clean Car KC): "best mobile car detailer in the Kansas City area", "We show up at your home or office and get to work", phone (913) 227-4780 on own site | Own website | No match by name or phone in DB dump or any prospecting file (Clean Carma in DB is a different business, different phone) |

## ZIP note
Target ZIP 64110 was covered directly — all 3 included operators serve Kansas City / the KC metro from their own materials and 64110 is in central Kansas City. No adjacent-ZIP expansion was needed (3 qualifying businesses found). service_zips = ["64110"] for all — no business stated specific additional service ZIPs on its own site (they state city/metro service areas only), so no ZIPs were invented.

## Dedupe / exclusions
- DEDUPE duplicates (already in live DB, skipped): Missouri Details — (816) 429-2407, already in DB from Day 18 Kansas City 64114 cell; KC Detailing — (913) 548-1396, already in DB from Day 18 (email info@kcdetailing.com already collected then, not re-listed); Turbo Mobile Detailing — (913) 214-1342, already in DB; Extreme Mobile Detailing — (816) 642-3058, already in DB.
- Excluded: Penny's Mobile Auto Detailing — (816) 533-4859, no verifiable own website/materials confirming mobile service (listing only); Tiki's Car Detailing — storefront with pick-up/delivery, not on-site mobile; Detail Pro on the Plaza — storefront-only; Ken's Elite Detail — mobile/on-site not confirmed from own materials (site unreadable); Detail Driven (Roeland Park, KS), Premier Mobile Car Detailing (Lenexa, KS), KC Mobile Shine (Shawnee, KS), DetailEaseKC (Independence, MO) — based outside Kansas City, MO, not this cell.

## Leads
0 published emails collected (see -leads.json, empty array). Kanes' email is Cloudflare-protected and unreadable; A.M. Mobile Detail and Clean Car KC publish no email on their own sites.
