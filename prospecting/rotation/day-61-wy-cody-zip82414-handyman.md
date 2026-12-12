# Day 61 — Wyoming, Cody, ZIP 82414, Handyman

Cell: WY | Cody | 82414 | Handyman (exact label, verified in ~/workspace/van-squad/js/data.js)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: CONSIDERED — Cody 82414 yielded 0 qualifying businesses under the own-materials gate, so adjacent Powell ZIP 82435 was checked; its only handyman candidate showed no Cody service and no own materials, so no expansion business was taken.
Status: Prepared, not inserted (coordinator inserts centrally).
Sources: each business's own website first, then public listings (Google Business, Yelp, Birdeye). Public information only. Phones taken from public sources; never invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| — none qualifying — | — | Handyman | Cody | — | — | — | — | See Excluded section below |

## Dedupe-skipped
- None. No business was included, so there was nothing to skip as a duplicate of an included entry.
- Dedupe was still run for every candidate below: grepped ~/workspace/van-squad/prospecting/ for "Everleigh", "Jack of All Trades", "O'Leary Handyman", "Cody Handyman" and phones 272-3737, 899-0769, 899-4450, 899-4166 — zero matches for the Cody/Powell candidates (unrelated hits only: "Jack of All Trades CT" in Connecticut and Jackson/Jacksonville businesses in the live DB, different names, cities, and phones).
- Live DB checked via vs_rest.py: name query for "Everleigh" returned [], name query for "Cody" returned [], phone query for 272-3737 returned []; "Jack" and 899-prefix queries returned only unrelated businesses in other states with different phones.

## Excluded (checked, did not pass the gates)
- A Jack of All Trades (30 Rd 3Cxs, Cody, WY; (307) 272-3737 per Google listing, primary category Handyman) — EXCLUDED: no own website or own materials found; handyman service at customers' homes could not be confirmed from the business's own materials — bare Google/map listing only.
- Everleigh Enterprises (1616 20th St, Cody, WY; (307) 899-0769 per Google listing, primary category Handyman) — EXCLUDED: no own website or own materials found; handyman service at customers' homes could not be confirmed from the business's own materials — bare Google/map listing only.
- Cody Handyman / Robert Payton ((307) 899-4166 per City of Cody licensed-contractor lists, 2014–2017) — EXCLUDED: only stale 2014–2017 city license lists; no current own website/materials and no current public listing confirming an active handyman operation.
- Dandy Handy Man Service / David L. Hymas ((307) 213-0225 per City of Cody licensed-contractor lists, 2016–2017, Carpentry/Finishing) — EXCLUDED: stale license lists only; no current own materials or verifiable current listing.
- Tim O'Leary Handyman Services (18 John Wayne Ln, Powell, WY 82435; (307) 899-4450 per Google listing, primary category Handyman) — EXCLUDED (expansion candidate): no own website/materials found, and no source states it serves Cody — bare Google/map listing only, in Powell.
- Larson Construction LLC (Cody, WY; (307) 340-0684 on its own site https://colterlarson.wixsite.com/website) — EXCLUDED on category fit: its own site offers custom tile and flooring installation and remodels/new homes only; no handyman / small-job offer in its own materials.
- McClure Custom Builders, K B Nelson Construction, TB Built Homes, Randol Custom Homes, Cleary Building Corp., Coe Construction (all Cody, with own sites/listings) — EXCLUDED: large general contractors / custom-home builders with no handyman or small-job offer in their own materials.
- Reynoso Remodeling LLC (Cody; (307) 250-2282 per listing) — EXCLUDED: gutter-cleaning/contractor listing only, no own materials confirming a handyman offer.
- Hands 2 Help (Cody; (307) 587-4601, http://www.hands2help.com/) — EXCLUDED on category fit: its own site is in-home health/personal care, errands, and housekeeping — not handyman repairs.
- HomeAdvisor / Angi / InstaService Cody handyman matching — EXCLUDED: national lead-gen platforms, no local operator.

Count: 0 businesses, 0 listings, 0 published-email leads (see -leads.json).
Thin note: Cody (pop. ~10,000) is a very thin handyman market — only two businesses carry a Google "Handyman" category in 82414 and neither publishes its own website/materials, so nothing passed the own-materials gate and nothing was padded. The honest count for this cell is 0.
