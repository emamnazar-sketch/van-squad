# Day 61 — Wyoming, Riverton, ZIP 82501, Handyman

Cell: WY | Riverton | 82501 | Handyman (exact label, verified in ~/workspace/van-squad/js/data.js)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: CHECKED — 82501 yielded only 1 qualifying business, so Lander WY 82520 was checked for businesses stating they serve Riverton; the only Lander handyman candidate (Kuder Construction) publishes no statement that it serves Riverton, so no expansion business was taken.
Status: Prepared, not inserted (coordinator inserts centrally).
Sources: each business's own website first, then public listings (Google Business, Yelp, Birdeye). Public information only. Phones taken from public sources; never invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Ready and Reliable LLC | (307) 851-8754 | Handyman | Riverton | — none found | — none published found | Medium — Google Business listing at 117 W Sunset Dr, Riverton, WY with primary category Handyman and the public phone; handyman work is by nature at customers' homes, but no own website/description was found to raise this to High | https://meta.ai?place_id=777861524083520 (Google Business listing data) | No match on name or phone in prospecting/ (grep, dumps excluded) or live DB (see Dedupe-skipped) |

## Dedupe-skipped
- None. No included business duplicated an existing record.
- Dedupe run for every candidate: grepped ~/workspace/van-squad/prospecting/ for "Ready and Reliable", "Howey", "Kuder", "G-Force", "Bartley" and phones 851-8754, 856-3110, 448-0146, 851-4389 — no matches for the Riverton/Lander candidates (hits were only inside bulk DB dump files for unrelated businesses in other states).
- Live DB checked via vs_rest.py: name query "Reliable" returned only unrelated businesses in other states (Las Vegas, Fort Collins, Savannah, etc., different names and phones); name query "Riverton" returned []; phone query for 8518754 returned [].

## Excluded (checked, did not pass the gates)
- Howey Home Improvement (1303 E Washington Ave, Riverton, WY 82501; (307) 856-3110; https://www.howeyhomeimprovement.com) — EXCLUDED on category fit: its own materials offer siding, windows, roofing and IB membrane roofing only — a roofing/siding contractor with no handyman / small-job offer in its own materials (a generic BBB description line was not treated as the business's own handyman offer).
- Kuder Construction (560 Market St, Lander, WY 82520; (307) 448-0146; Facebook page as website, Google primary category Handyman) — EXCLUDED (expansion candidate): based in Lander and no source states it serves Riverton, which the expansion rule requires.
- G-Force Services / G-Force Custom Services (107 Pine St, Shoshoni, WY; (307) 851-4389; https://gforcecustomservices.com/) — EXCLUDED: its own website is a "Coming Soon" placeholder and its current own positioning is property preservation / field services for property managers, not homeowner handyman work; no own materials state it serves Riverton.
- Bartley LLC (HomeAdvisor/Angi profile serving Riverton, handyman description) — EXCLUDED: no verifiable public phone anywhere (platform hides contact details) and no own website/materials found.
- Quality Roofing & Handyman Service (HomeAdvisor/Angi profile serving Riverton) — EXCLUDED: no verifiable public phone or own website found; platform-only profile, treated as unverifiable.
- Electronics Handyman (611 E Main St, Riverton; (307) 851-8882) — EXCLUDED on category fit: primary category Computer Repair Service (storefront electronics repair), and listing shows possibly temporarily closed.
- Modern Plumbing and Heating, Cowboy Plumbing & Heating, Service Plumbing & Heating, Sunnyside Plumbing, Amp Electric, ARS Flood and Fire Cleanup (all Riverton, with phones/sites) — EXCLUDED on category fit: licensed trade contractors (plumbing/electrical/restoration), not handyman services.
- HomeAdvisor / Angi / Thumbtack-style Riverton handyman matching, In A Pinch Handyman (Evanston, WY), Hampton Enterprise LLC (Alabama-based multi-state listing) — EXCLUDED: national lead-gen / out-of-area listings with no local Riverton operator.

Count: 1 business, 1 listing, 0 published-email leads (see -leads.json).
Thin note: Riverton (pop. ~10,500) is a very thin handyman market — only one business carries a Google "Handyman" primary category in 82501, the Lander expansion produced no business stating Riverton service, and every other candidate failed the phone, own-materials, or category-fit gates. Nothing was padded; the honest count for this cell is 1.
