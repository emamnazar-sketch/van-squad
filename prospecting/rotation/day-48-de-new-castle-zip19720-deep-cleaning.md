# Day 48 — DE | New Castle | ZIP 19720 | Deep cleaning

Cell: State=DE, City=New Castle, ZIP=19720, Category="Deep cleaning" (exact label, as assigned).
Date researched: 2026-11-29 (Day 48).
Gate applied: explicit deep-cleaning service for homes confirmed from the business's own materials — a general house-cleaning mention alone was not accepted.
Expansion note: ZIP 19720 itself yielded 2 qualifying businesses (Magic Cleaning Services, Elevare Cleaning & Services). Per the <3 rule, the cell expanded to the adjacent ZIP 19701 (Bear, immediately south of New Castle): Cleanasaurus, a woman-owned residential cleaner based in Bear whose own site offers Deep Cleaning and serves Delaware homes. Noted in its row; service_zips = ["19720","19701"].

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Magic Cleaning Services | (302) 620-9403 | Deep cleaning | New Castle | https://magiccleaningservices.us/ | info@magiccleaningservices.us — https://magiccleaningservices.us/contact/ (own site contact page) | High — own site: "Magic Cleaning Services, Based in New Castle, DE, we proudly offer comprehensive residential cleaning solutions throughout 'The First State'"; its own contact/quote form lists "Deep Cleaning" as a selectable service alongside One Time / Recurring cleaning; phone (302) 620-9403 and email printed on own site; its own map pin is 28 Harrisburg Ave, New Castle, DE 19720 | Own website (contact page) | No name/phone match in day-48-dedupe-baseline.json (4,225 live businesses) or in a grep of ~/workspace/van-squad/prospecting/. service_zips = ["19720"] only — service area is named by city/state, not ZIP |
| Cleanasaurus | (302) 257-0686 | Deep cleaning | New Castle | https://www.cleanasaurus.com/ | None published found | Medium — EXPANSION business (adjacent ZIP 19701, Bear): own site: woman-owned company offering "Residential and Commercial Cleaning Services in Delaware and Maryland", with "Deep Cleaning" as a headline service ("Our one-time deep cleaning services are great for those who need spring cleaning or want a nice, thorough cleaning") and home deep-clean reviews on its own site; phone (302) 257-0686 printed on own site; based in Bear (340 Greybull Dr per its Google listing), minutes from New Castle — Medium because New Castle is not named on the own site checked (Delaware-wide service claimed) | Own website | No name/phone match in baseline or prospecting/ grep. service_zips = ["19720","19701"] (target ZIP + its Bear home ZIP) |
| Elevare Cleaning & Services | (484) 818-2243 | Deep cleaning | New Castle | https://elevarecleaningservices.com/ | PW@elevarecleaningservices.com — https://elevarecleaningservices.com/ (own site footer/contact) | Medium — own site lists a residential service "Deep Cleaning & Move-In / Move-Out — Comprehensive top-to-bottom clean: inside appliances, windows, cabinets & carpets", carries a dedicated "New Castle, DE" service-area page, and is a local PA & DE operator with a Delaware office at 1401 Pennsylvania Ave Ste 105, Wilmington, DE 19806; Medium because its primary published number is toll-free 1 (877) 939-2833 — the number recorded is its own site's published alt number, (484) 818-2243, so it is not toll-free-only | Own website (home + New Castle service-area page) | No name/phone match in baseline or prospecting/ grep (neither its 877 nor its 484 number). service_zips = ["19720"] only — service areas are named by city, not ZIP |

## Excluded

- Bruna's Cleaning Service ((302) 500-9137) — DEDUPE SKIP: already inserted in tonight's Day-48 Wilmington 19801 house-cleaning wave (name + phone in the updated dedupe baseline), even though its own New Castle page explicitly offers deep cleaning in 19720.
- Sunshine Cleaning of Delaware ((302) 277-6948) — DEDUPE SKIP: already inserted in tonight's Wilmington wave (name + phone in baseline).
- Partners & Grime Cleaning Services ((302) 669-8453) — DEDUPE SKIP: already inserted in tonight's Wilmington wave.
- Casa De Zen Cleaning, LLC ((302) 287-4081) and Pink Hands Cleaning Services ((302) 747-9007) — DEDUPE SKIP: already inserted in tonight's Newark 19711 wave (names + phones in prospecting files / baseline); both name New Castle in their coverage, but same name/phone = skip.
- Shinosaur Professional Services — DEDUPE SKIP: same business already inserted in tonight's Middletown 19709 wave (it was included there with its Kent County number (302) 497-4463; its New Castle County residential number is (302) 667-4463 — same name/business = skip).
- H&G Pristine Cleaning Services (New Castle, (302) 533-8247, hgpristinecleaning.wixsite.com/delaware) — EXCLUDED under the strict gate: its own site confirms residential cleaning packages for homes in New Castle, but the only explicit "deep cleaning" wording on the own site checked is for post-construction work ("Expert deep cleaning to remove dust, debris, and residues after renovation"); an explicit deep-cleaning service for homes could not be confirmed from its own materials.
- All Bright Cleaning Services (117 Malcolm Forest Rd, New Castle, DE 19720, (302) 219-7016) — EXCLUDED: "Residential Deep Cleaning" appears only on a third-party directory (RateRun); its own website checked is commercial-focused and does not explicitly offer home deep cleaning.
- Delaware Shine / Delmarva Shine (delmarvashine.com) — EXCLUDED: explicit Deep Clean for Delaware homes on its own site, but its only published phone is a text/voicemail-only number with a Connecticut (475) area code, (475) 339-3902, and no Delaware base or local operator could be confirmed from its own materials.
- White Glove Cleaning & Domestic Services (whiteglovede.com, Dover-based) — EXCLUDED: own site offers "Deep cleaning for a fresh start" for homes and travels anywhere in Delaware, but no public phone is published on the own site checked — no verifiable phone.
- Clean Galaxy, LLC (Bear, (302) 438-4384) and Diamond Glo Cleaning Solutions / Diamond Gio Facility Solutions (Bear, (302) 304-5568) — EXCLUDED: both own sites are commercial-only cleaning; no residential deep cleaning for homes.
- TotalCare Cleaning (totalcarecleaning.com) — EXCLUDED: its own pages are written in future tense ("will service", "will offer") and publish no public phone.
- Stanley Steemer (New Castle location) — EXCLUDED: national franchise system, and carpet/upholstery cleaning, not a home deep-cleaning service. Fish Window Cleaning — window cleaning only, not deep cleaning. MaidPro, Merry Maids, The Maids, The Cleaning Authority, Homeaglow — EXCLUDED per rules: national franchise systems / national lead-gen platform.
- Uraga Cleaning Services LLC ((302) 322-1425), Elegant Design and Cleaning ((302) 490-4034), Angelo's Allstar Cleaning and Moving Company ((302) 442-8059), Lourido Cleaning Service ((302) 388-3324) — EXCLUDED: listing-only New Castle/Bear names with no verifiable own website confirming an explicit deep-cleaning service for homes in this run.

## Leads

2 published business emails collected (see matching -leads.json), both from the businesses' own websites:
- Magic Cleaning Services — info@magiccleaningservices.us (own website contact page, https://magiccleaningservices.us/contact/)
- Elevare Cleaning & Services — PW@elevarecleaningservices.com (own website, https://elevarecleaningservices.com/)

Cleanasaurus publishes no email on its own site checked — none recorded, none guessed. Emails are leads only — never written to business profiles.

## Counts

- Qualifying businesses found and included: 3 (1 High, 2 Medium confidence)
- Listings in inserts file: 3 (one per business, title "Deep cleaning in New Castle")
- Email leads: 2
- Duplicates skipped: 6 (Bruna's, Sunshine Cleaning of Delaware, Partners & Grime, Casa De Zen, Pink Hands, Shinosaur — all already inserted in earlier Day-48 waves)
- Excluded candidates: 10 entries above
- ZIP expansion: yes — adjacent ZIP 19701 (Bear) for Cleanasaurus, because 19720 alone yielded 2 qualifying businesses
