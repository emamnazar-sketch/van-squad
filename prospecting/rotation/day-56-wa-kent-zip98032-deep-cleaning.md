# Rotation Day 56 — Washington: Kent × Deep cleaning × ZIP 98032

- Researched: 2026-12-07 (nightly rotation, Day 56, Rotation 2)
- Cell note: ZIP 98032 is Kent, WA (Kent Valley / West Hill). Deep cleaning is performed inside the customer's home — confirmed per business from its own materials below (each own site explicitly lists deep cleaning / deep cleans / one-time deep cleans for homes). Category label "Deep cleaning" verified in ~/workspace/van-squad/js/data.js SERVICE_GROUPS ("Deep cleaning", blurb "Top-to-bottom one-time cleans.").
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data for the Van Squads directory. Phone numbers were taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.
- Count note: 5 businesses qualified. Two otherwise-qualifying Kent-serving operators (Rain City Maids, Ultimate Cleaning Service) were already claimed tonight by other Day-56 cells and were skipped (see Dedupe skips). No weak listings were padded in.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Rabel Cleaning | (206) 880-4824 | Deep cleaning | Kent | https://rabelcleaning.net/ | — none published that could be verified | High — own site lists "Deep Cleaning" as a named service alongside Home Cleaning and Moving Cleaning, with "Call 206-880-4824" on its own homepage; public listing places it at 22623 91st Way S, Kent, WA | https://rabelcleaning.net/ | No exact name/phone match in day-56-dedupe-baseline.json (4,828 active) or in any prospecting file (checked by name and phone) |
| EH House Cleaners Services | (253) 334-7068 | Deep cleaning | Kent | http://ehcleanersservices.es/ | — none published that could be verified | High — own site (in Spanish) says it is a residential/commercial cleaning company located in Kent, Washington and lists "Limpieza profunda" (deep cleaning) as a named service; its own published prices document also lists a Deep Cleaning package; phone from its Google Business listing (25623 98th Ave S, Kent, WA) | http://ehcleanersservices.es/ | No exact name/phone match in the baseline or prospecting files (checked by name and phone) |
| Experts European Cleaning | (206) 679-1072 | Deep cleaning | Kent | https://expertseuropeancleaning.com/ | — none recorded (email shown only in masked/protected form on the fetched site — never guessed) | Medium — South King County operator based in Des Moines; own site has a named "Deep House Cleaning" service plus move-in/move-out cleaning and explicitly lists Kent in its service areas ("Our service areas include … Kent …"); phone (206) 679-1072 printed on its own site | https://expertseuropeancleaning.com/ | No exact name/phone match in the baseline or prospecting files (checked by name and phone) |
| Housekeeping Headquarters | (253) 263-6181 | Deep cleaning | Kent | https://housekeepinghq.com/ | — none recorded (email shown only in masked/protected form on the fetched site — never guessed) | Medium — own site FAQ explicitly serves Kent and offers "a one-time deep clean", with a "Give Your Property the Deep Clean It Deserves" section; public listing places it at 20415 72nd Ave S #270, Kent, WA with phone (253) 263-6181 printed on its own site | https://housekeepinghq.com/ | No exact name/phone match in the baseline or prospecting files (checked by name and phone) |
| Klean-It | (425) 610-9788 | Deep cleaning | Kent | https://kleanitjanitorial.com/locations/kent-wa | info@kleanitjanitorial.com — https://kleanitjanitorial.com/locations/kent-wa | Medium — based in Redmond but own Kent page explicitly serves Kent ZIP 98032 and lists Residential Cleaning as "Regular, deep, one-time, and move-related cleaning for Kent houses, apartments, townhomes, and condominiums"; phone and email printed on its own Kent page | https://kleanitjanitorial.com/locations/kent-wa | No exact name/phone match in the baseline or prospecting files (checked by name and phone) |

## Dedupe skips (qualifying businesses NOT used — same name or same phone already taken)

- Rain City Maids — SKIPPED: own Kent page explicitly serves Kent ZIP codes 98030, 98031, 98032 and 98042 and offers One-Time Deep Cleaning, BUT already claimed tonight by the Day-56 Seattle ZIP 98101 house-cleaning cell (same name; that cell used its Seattle-office phone (206) 678-1684). Same name = skip, even under a different category/city cell. Lead (hello@raincitymaids.com) not re-collected.
- Ultimate Cleaning Service — (425) 445-0077 — SKIPPED: own Kent page offers a "One-time deep clean" service for Kent homes from its Renton base, BUT already claimed tonight by the Day-56 Kirkland ZIP 98033 house-cleaning cell (same name + same phone). Lead (jack@ultimate-cleaningservice.com) not re-collected.

## Excluded (checked, did not pass the gates)

- Ken Cleaning Services LLC — (425) 528-3395, Kent — EXCLUDED: its own website could not be fetched/verified for a residential deep-cleaning offer (public material found centred on janitorial/pressure-washing), so deep cleaning in customers' homes could not be confirmed from its own materials.
- Pure Touch Cleaning — (253) 335-4731, Kent — EXCLUDED: its own homepage does not explicitly list a deep-cleaning service (only a move-out testimonial and a photo caption referencing a deep clean); deep cleaning could not be confirmed as a named service from its own materials. Note: a different "Pure Touch Cleaning Services" ((917) 618-9591, Brooklyn) is already in the live DB.
- 12Clean / Gold Maids — EXCLUDED: conflicting identity — the Google listing names it "12Clean" with phone (253) 854-4226, while its own website (12clean.com) presents the business as "Gold Maids" with phone (253) 653-6215 and email sales@goldmaids.com; no single verifiable name/phone could be settled.
- NW Maids (Kent) — (253) 544-4244 — EXCLUDED: own Kent page uses matching/connecting language ("we carefully listen … to connect you with the appropriate team") — booking/matching model, not a single local operator confirmed for this cell.
- Puget Sound Cleaners (Kent) — EXCLUDED: own site describes itself as a "cleaning platform" — platform model excluded.
- CleanSpace (Kent) — EXCLUDED: own site says "We connect you with trusted, local cleaning professionals" / shares requests with independent cleaners — lead-gen/matching platform, no single local operator.
- Two Maids (Kent), MaidPro (Kent/Tukwila) — EXCLUDED: national franchise brands.
- M&Z Professional Cleaning, Call Confidence Cleaning, Affect Co (Kent listings) — EXCLUDED: no verifiable own website confirming a deep-cleaning offer could be found; listing-only evidence was not enough for this cell.
- Rivera's Cleaning Services (Kent) — (206) 566-2376 — EXCLUDED: its own site did not confirm a residential deep-cleaning service for Kent homes in the material that could be verified.
- Fish Window Cleaning, Baerny's Window Cleaning, Apex Kent Chimney Cleaning & Repair, Fleet Wash Inc — EXCLUDED on category: window / chimney / fleet washing, not residential house deep cleaning.

## ZIP note

- Target ZIP 98032 is in every business's service_zips. No expansion to an adjacent ZIP was needed (5 businesses ≥ 3). Additional service ZIPs: Rain City Maids' explicit Kent ZIP list was not used (business skipped); Klean-It's own page names 98032 itself, already the target ZIP. No other business's own materials were relied on for a specific additional service-area ZIP in a form this batch records, so none were invented.
- Count: 5 businesses, 5 listings, 1 published-email lead (see -leads.json).
