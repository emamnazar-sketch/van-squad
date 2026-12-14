# Day 63 — Farmington, NM × ZIP 87402 × Handyman

Researched 2026-12-14 (night of Dec 13–14). Target cell: Farmington 87402 × Handyman.
Sources: each business's own website first (none of the qualifiers has one), then public listings (Google Business, Yelp, Birdeye/Angi/HomeAdvisor). Public information only. Status: PREPARED, NOT INSERTED.

**ZIP expansion: YES — to adjacent Farmington ZIP 87401.** No qualifying handyman based in 87402 itself was found with a verifiable public phone. The three qualifiers are Farmington operators listed in adjacent 87401 / Farmington generally; the cell target ZIP 87402 is carried first in every service_zips array. Jane of All Trades' listed street (La Plata Hwy) is a published 87401 street ZIP, so 87401 is also in her service_zips; the other two publish no base ZIP in any source found, so no ZIP was invented for them — they carry ["87402"] only.

## Businesses found (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Four Corners Fix-It | (720) 759-8637 | Handyman | Farmington | none found | none | Medium — Google listing only, but its own listing description explicitly confirms on-site work: "Reliable handyman and home repair services. From small repairs to home improvements"; primary category Handyman, phone published, at 19 Rd 5760, Farmington. No own website found; 720 area code noted (Colorado) but the listing address/description are Farmington | Google Business listing | No name or phone match in /tmp/vs63/active.json (5,472 active, incl. tonight's waves 1–2) or any prospecting file |
| Jane of All Trades | (505) 947-1258 | Handyman | Farmington | none found | none | Medium — Google listing only: primary category Handyman, phone published, at 4200 La Plata Hwy, Farmington (La Plata Hwy is a published 87401 street — expansion ZIP). No own website or listing description found, so on-site confirmation rests on the Handyman category itself | Google Business listing | No name or phone match in active.json or prospecting files; a "Jane of All Trades" named in the Day-12 Tulsa, OK file is a different, phoneless listing-only business — not a duplicate |
| Brooks Dan T | (505) 564-8836 | Handyman | Farmington | none found | none | Medium — Google listing only: primary category Handyman, phone published, at 2900 Bloomfield Hwy, Farmington. Name recorded exactly as listed ("Brooks Dan T"). No own website or listing description found, so on-site confirmation rests on the Handyman category itself | Google Business listing | No name or phone match in active.json or prospecting files |

## Leads

0 — none of the three publishes a business email on any public source found. Nothing guessed. leads.json is an empty array.

## Dedupe

All three names and phones checked against (a) /tmp/vs63/active.json — 5,472 active businesses including tonight's waves 1–2 — and (b) every file in ~/workspace/van-squad/prospecting/ (grep, name and formatted phone). Zero matches for the included businesses. The only Farmington businesses already in the directory are the Day-7 house-cleaning cell (Epic Cleans LLC, All the Way Cleaning, Pro Homemaking Services, LLC) — different names, phones, and category.

## Exclusions

| Business | Why excluded |
|---|---|
| BVR Handyman | Angi/HomeAdvisor profile describes a locally owned handyman serving Farmington, but those platforms publish no public phone and no phone or own website could be found anywhere else — no verifiable public phone |
| L.A. Handyman / LA Handyman Services | Angi reviews for Farmington home-repair work exist, but no public phone or own website could be found — no verifiable public phone |
| T P Enterprise | Angi profile lists handyman services serving Farmington, but Angi publishes no public phone and no own website/phone was found — no verifiable public phone |
| Mor-a-gan Services | HomeAdvisor profile ("one stop shop for all your handyman needs", Farmington) publishes no public phone; none found elsewhere |
| Tom's Handyman, Handyman Incorporated, Hometech Builders 3-D Designs, LLC, Villa Worx LLC, Smith Bros Handyman Service, 2 Daughters Painting & Handyman | Surfaced only inside Angi/HomeAdvisor Farmington lists with no public phone published and no own website/phone found — platform-only, unverifiable phone |
| Joe of All Trades (Farmington) | Named as a Farmington handyman on a fundraiser page and a paid leads database, but no public phone or own website could be found |
| MyHandyman (Bloomfield, 13 Rd 5017) | Based in Bloomfield (87413), not Farmington; Google category is "Kitchen remodeler", not Handyman; the two directory pages that mention it attach inconsistent phones ((505) 419-5138 / (505) 278-9623) — phone and category not cleanly verifiable |
| Mr. Handyman | Farmington results are for Farmington, MN; the only NM location on its own site is North Albuquerque (already in the directory) — no Farmington, NM operator |
| M & R Plumbing Service / M&R Home Services ((505) 325-9312) | Own site is plumbing/HVAC/restoration, not handyman — wrong category |
| Foster Plumbing & Heating, R.A. Biel, Fixmatic Electric, Alexander's Plumbing | Plumbing/electrical specialists, not handyman services — wrong category |
| Home Depot (3560 E Main St, 87402), Walmart Home Services | National big-box storefronts / national call-center — excluded by rule |
| Angi, HomeAdvisor, Thumbtack, Homeaglow | National lead-gen platforms with no local operator — excluded by rule |

## Files

- day-63-nm-farmington-zip87402-handyman-inserts.json (3 businesses + 3 listings)
- day-63-nm-farmington-zip87402-handyman-leads.json (0 leads — empty array)
- Nothing was inserted into any database; no site files edited; no git run.
