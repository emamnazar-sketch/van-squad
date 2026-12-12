# Rotation Day 61 — Wyoming: Casper × Pressure washing × ZIP 82601

- Researched: 2026-12-12 (Day 61 nightly seeding run, rotation 2)
- Cell: Wyoming × Casper × ZIP 82601 × "Pressure washing" (exact category label)
- Sources: each business's own website first, then public listings (Google Business place data, FMCSA SAFER, HomeAdvisor/Angi). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.
- Yield: 2 qualifying businesses — a THIN cell. Casper has almost no dedicated pressure-washing operators with their own materials and a verifiable public phone (see Excluded). ZIP 82601 yielded only 1 qualifier, so per the thin-cell rule the sweep expanded to adjacent Casper ZIP 82604, which added Western Power Wash. Nothing was padded.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Curb Appeal Painting LLC | (307) 315-8092 | Pressure washing | Casper | https://curbappealpainting307.com/ | — none published (own site shows "Contact Us: Email" as a form/link only, no readable email address, so none was guessed) | High — own site: "Our services range from power-washing, to painting…" and "CURB APPEAL PAINTING OFFERS POWER WASHING SERVICES TO CASPER, WYOMING HOMEOWNERS. WE'LL CAREFULLY AND THOROUGHLY POWER WASH YOUR HOME," with address 1130 N David St, Casper, WY 82601 and phone 307-315-8092 printed on the site itself | Business's own website | No name/phone match in prospecting files or live DB (see Dedupe) |
| Western Power Wash | (307) 235-4838 | Pressure washing | Casper | — none found | — none published on a business-owned source that could be verified (an aggregator-carried address was not collected — not from the business's own site/listing) | Medium — Google Business listing at 2030 7 Mile Rd, Casper, WY 82604 carries the business's own description ("HIRE CASPER, WYOMING'S PREMIER POWER WASHING PROFESSIONALS… Western Power Wash provides commercial and industrial cleaning services") confirming power washing at customers' properties in Casper, and FMCSA SAFER (Wyoming Power Wash Inc, DBA Western Power Wash, USDOT 312807, active) independently prints the same Casper 82604 address and phone (307) 235-4838; no own website could be found and the listing is commercial/industrial-focused, so verification rests on its listing + the federal record | Google Business listing + FMCSA SAFER company snapshot | No name/phone match in prospecting files or live DB (see Dedupe). Taken under the 82604 expansion; service_zips = ["82601", "82604"] |

## Dedupe-skipped
- Ace Handyman Services Casper, (307) 203-3952 — DEDUPE SKIP: its own Casper site does list powerwash work (Siding "Powerwash," Decks "Powerwash & Seal/Paint," Masonry "Powerwash/Crack Fill"), but the business was already researched and batched TONIGHT in the Day 61 Casper 82604 Handyman cell (day-61-wy-casper-zip82604-handyman) — a business already in the directory under another category is still a duplicate, so it is NOT re-listed here.
- Around The Edges, (307) 267-8698 — also already batched tonight in that same Handyman cell, and in any case its own site (clean307.com) lists no pressure/power washing service — not a candidate.

## Dedupe
- Every included name and phone was grep-checked against all files in ~/workspace/van-squad/prospecting/ on 2026-12-12 and against the live Supabase businesses table via vs_rest.py (name ilike + phone ilike): (307) 315-8092, (307) 235-4838, and the names Curb Appeal Painting and Western Power Wash — NO matches in either store.
- Near-name live-DB hits checked and cleared (different businesses, different phones): "Tannis's Curbside Kutz" (701) and "Curbside Mobile Detailing" (937) for "Curb"; the many out-of-state "Power Wash" businesses for "Power Wash" — none is in Wyoming and none shares a phone.

## Excluded (checked, did not pass the gates)
- The Sod Father LLC (Casper; own Google Site, sites.google.com/view/the-sodfather-llc) — EXCLUDED, no verifiable public phone: its own site lists "Power Washing" among Casper property-care services, but the site publishes NO phone number and no phone could be found on any public listing — fails the verifiable-public-phone gate.
- Wild Wash Sanitation (Casper area) — EXCLUDED, no verifiable public phone: its business-supplied HomeAdvisor/Angi description specializes in power washing for Casper residential/commercial customers, but HomeAdvisor publishes no phone for it and no phone or own website could be found anywhere else.
- Wright Touch Painting and Power Washing (Evansville, WY, serving Casper) — EXCLUDED, no verifiable public phone: HomeAdvisor profile only, no phone published, no own website found.
- Peer Pressure Power Washing — EXCLUDED: appears only as a generic HomeAdvisor/Angi profile repeated for towns all over Wyoming with no Casper address, no phone, and no own materials tying it to Casper.
- 307 Powerwash Services, LLC (serving Mills/Douglas/Casper area) — EXCLUDED, no verifiable public phone: HomeAdvisor deck-cleaning profile only ("In business since 2018"); no phone, website, or Google listing could be found.
- Hydro Softwash (casper-wy.hydro-softwash.com), Pressure Washing Service (pressurewashingservice.co), AquaShine Pressure Washing (Mills page), EasyCare Pressure Washing Experts (Mills page), Aptera — EXCLUDED: national lead-gen / booking funnels with toll-free or out-of-area numbers ("we will connect you with a qualified contractor") and no local Casper operator.
- AA Super Klean, (307) 237-0750, Casper — EXCLUDED on category fit: its own website lists carpet/upholstery, house cleaning, handyman, lock rekeying, and junk removal — no pressure/power washing.
- Fish Window Cleaning (Casper), (307) 333-4333 — EXCLUDED on category fit: its own Casper page lists window, gutter, awning, and light-fixture cleaning only — no pressure washing.
- HomeAdvisor / Angi / HomeYou matching pages for Casper — EXCLUDED: national lead-gen platforms, no local operator.

## ZIP note
- Cell ZIP is 82601; it yielded only 1 qualifying business (Curb Appeal Painting LLC, addressed in 82601), so the batch expanded to adjacent Casper ZIP 82604 per the thin-cell rule, adding Western Power Wash (addressed in 82604).
- No included business published a ZIP-coded service-area list, so no ZIPs were invented: Curb Appeal service_zips = ["82601"]; Western Power Wash service_zips = ["82601", "82604"] (target ZIP plus its own 82604 address ZIP).

## Email leads
- 0 published emails collected. Neither included business publishes a readable email address on its own site or listing (Curb Appeal's site offers an email contact link/form only). The matching -leads.json is therefore an empty array.

Count: 2 businesses, 2 listings, 0 published-email leads.
Thin note: Casper's pressure-washing market is genuinely thin — only 2 operators passed the own-materials + verifiable-phone gates even after the 82604 expansion; at least five more Casper-area washers exist on paper but publish no phone anywhere, and the rest of the search results are national lead-gen funnels.
