# Rotation Day 61 — Wyoming: Rock Springs × House cleaning × ZIP 82901

- Researched: 2026-12-12 (Day 61 nightly seeding run, rotation 2)
- Cell note: Rock Springs is a small market (~23,000 people). Only three local operators could be confirmed for residential house cleaning from their own materials with a verifiable public phone, but that meets the 3-business floor, so NO expansion to adjacent ZIP 82902 was needed. House cleaning is done inside the customer's home, so on-site service is the business model itself.
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers were taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Charikos Cleaning Company | (307) 223-9816 | House cleaning | Rock Springs | http://charikoscleaningcompany.com/ | charikoscleaning@gmail.com — http://charikoscleaningcompany.com/ | High — own site offers residential cleaning for homes in Rock Springs, prints phone (307) 223-9816, email, and its 1605 Donalynn Drive, Rock Springs, WY 82901 address | Business's own website | Not in live DB (name + both phones checked, zero matches) and not in any prior prospecting file. Note: its Google listing shows a different number, (307) 705-7497 — the own-site number was used per the prefer-own-site rule |
| 307 Spotless Solutions Cleaning | (307) 371-3786 | House cleaning | Rock Springs | https://www.307spotlesssolutions.org/ | ethan@307spotlesssolutions.org — https://www.307spotlesssolutions.org/ | High — own site lists "Residential Cleaning" and move-in/out cleaning for home or business in Rock Springs and prints phone (307) 371-3786 and the email | Business's own website | Not in live DB (name + 371-3786 checked, zero matches; DB "Spotless" hits are unrelated businesses in other states) and not in any prior prospecting file |
| Mint Clean LLC | (307) 371-2550 | House cleaning | Rock Springs | https://www.mintcleanllc.com/ | — none published on its own site that could be verified | High — own site offers "Residential Services" / professional residential cleaning throughout Sweetwater County and prints "Mint Clean, 110 Elk Street, Rock Springs, WY 82901, (307) 371-2550" | Business's own website | Not in live DB by phone (371-2550, zero matches) and not in any prior prospecting file. Distinct from "Mint Clean Co." of Idaho Falls, ID ((208) 607-3584, mintcleanco.co) seeded Day 58 — different business, phone, and website |

## Dedupe — skipped as duplicates
- None. All three qualifying businesses were checked against the live Supabase DB (name and phone searches) and grepped against every prior file in ~/workspace/van-squad/prospecting/ — no same-name (in this city) or same-phone matches. Similar-name businesses in other states (Mint Clean Co., Idaho Falls; various "Spotless" businesses) are different operators with different phones and were not treated as duplicates of these Rock Springs businesses.

## Excluded (checked, did not pass the gates)
- Castle Cleaning Inc (1145 Elk St Unit A, Rock Springs; (307) 382-2181 per listing) — EXCLUDED: its listing describes a local janitorial business that "will also do residential carpets" — not house cleaning — and the website it links to, castle.cleaning, is a different business serving the Grand Rapids / Wyoming, Michigan area, so no own materials confirm Rock Springs residential house cleaning.
- Pro Shine Cleaning LLC (Rock Springs; (307) 212-2397 per listing) — EXCLUDED: its Canva site is sparse, names a different business ("Clean Living Co.") in its own copy, and publishes no phone, so residential house cleaning and contact details could not be confirmed from the business's own materials.
- Immaculate Cleaning (320 Arrowhead Way, Rock Springs; (307) 371-3640 per listing) — EXCLUDED: Facebook page only; no own website/materials found to confirm residential house cleaning.
- Royal Golden Horseshoe Cleaning Company (Rock Springs; (307) 212-2209 per listing) — EXCLUDED: no website or own materials found, only a bare listing, so residential service could not be confirmed from its own materials.
- Kim's Janitorial (314 Jade St, Rock Springs; (307) 362-7204 per listing) — EXCLUDED: janitorial-named business with no own materials confirming residential house cleaning.
- National lead-gen / matching platforms (Homeaglow, Molly Maid-style franchises and similar) — EXCLUDED on the standing gate (no local operator).

## ZIP note
- Target ZIP 82901 is in every business's service_zips. No additional service ZIPs were added: none of the three businesses publishes an explicit ZIP list on its own materials (307 Spotless says "in and around Wyoming" / Rock Springs with no ZIPs), so none were invented.
- Email leads: 2 published addresses collected (Charikos Cleaning Company and 307 Spotless Solutions Cleaning, both from their own websites — see -leads.json). Mint Clean LLC publishes no readable email on its own site.
- Count: 3 businesses, 3 listings, 2 published-email leads.
- Thin-market note: Rock Springs is small; after the three own-website operators above, the remaining listings were janitorial, carpet-only, Facebook-only, or bare listings with no own materials — the cell is honestly thin at 3.
