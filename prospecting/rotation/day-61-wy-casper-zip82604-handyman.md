# Day 61 — Wyoming, Casper, ZIP 82604, Handyman

Cell: WY | Casper | 82604 | Handyman (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: USED — no qualifying handyman is addressed in 82604 itself; Casper's handyman market is thin and its operators are addressed in adjacent Casper ZIP 82601 (or Evansville, serving Casper) with Casper-wide service. All 3 businesses below were taken under the adjacent-ZIP 82601 expansion, noted per the thin-cell rule. Target ZIP 82604 is in every business's service_zips.
Status: Prepared, not inserted (coordinator inserts centrally).
Sources: each business's own website first, then public listings (Google Business, Birdeye). Public information only. Phones taken from public sources; never invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Around The Edges | (307) 267-8698 | Handyman | Casper | http://www.clean307.com/ | atec.wyoming@gmail.com — http://www.clean307.com/ (business's own website, contact block) | High — own site is titled "Handyman and Cleaning Service," has a dedicated Handyman section ("Expert property repair and maintenance… light fixture installs, to demo"), Casper, WY, and prints its phone +1-307-267-8698 and address on the site itself | Business's own website | Not in any prior prospecting file or live DB (name + 267-8698 grepped / queried, zero matches) |
| Ace Handyman Services Casper | (307) 203-3952 | Handyman | Casper | https://www.acehandymanservices.com/offices/casper | — none published on its Casper page that could be verified | High — its own Casper office page says "Locally Owned and Independently Operated," lists residential handyman repairs / drywall / carpentry / installations done in customers' homes, and prints its local office "340 West B Street Suite 204, Casper WY 82601 — (307) 203-3952"; this is a verified local operator, not the national dispatch line | Business's own website (Casper office page) | Not a duplicate: live DB / prospecting hold other cities' Ace locations (e.g. Rapid City) with different phones; name "Ace Handyman Services Casper" and phone 203-3952 grepped / queried, zero matches. Note: a Google listing shows a different number, (307) 215-1135 — the number on the business's own Casper page, (307) 203-3952, is used |
| 7 Frame Solutions | (307) 277-2620 | Handyman | Casper | https://7framesolutions.com/ | 7framesolutions@gmail.com — https://7framesolutions.com/ (business's own website, footer / contact block) | Medium — own site is a Casper general contractor, but it runs an explicit small-job repairs department ("Door, window & deck repairs, Drywall patching & painting, Trim, molding & baseboard work") with on-site home consultations, and prints "Casper: (307) 277 2620"; marked Medium for its general-contractor positioning | Business's own website | Not in any prior prospecting file or live DB (name + 277-2620 grepped / queried, zero matches) |

## Service ZIPs note
- Target ZIP 82604 is the only service_zip for every business: none publishes a ZIP-coded service-area list. Ace names surrounding towns (Glen Rock, Alcova, Evansville, Douglas) and 7 Frame names Casper / Laramie / Cheyenne — town names were not converted into invented ZIPs.

## Dedupe-skipped
- None. Grepped all batch files under ~/workspace/van-squad/prospecting/rotation/ (day-*.md / -inserts.json / -leads.json, dumps and dedupe baselines excluded) for every included name and phone (267-8698, 203-3952, 277-2620): zero matches. Live DB checked via vs_rest.py: phone query for all three numbers returned [], and name queries for "Casper", "Frame", and "Edges" returned [] (the only "Around" hits are unrelated businesses in other states with different phones).

## Excluded (checked, did not pass the gates)
- My Handyman Appliance Repair Plus ((307) 277-8717, 3410 Navarre Rd, Casper; https://www.myhandymancasper.com/) — EXCLUDED on category fit: its own website is appliance repair only (stoves, washers/dryers, dishwashers, disposals, commercial cooking equipment, plus drop-off in-shop mixer repair); no general handyman / small-job home-repair offer in its own materials.
- Natrona County Carpentry and Handyman Services ((307) 343-2954, 939 N Washington St, Casper, per Google listing) — EXCLUDED: its listed website, natronacountycarpentry.com, is a parked domain, so handyman service at customers' homes could not be confirmed from the business's own materials.
- Casper Handyman Services LLC (Casper, per HomeAdvisor) — EXCLUDED: no own website and no verifiable public phone found; it appears only as a HomeAdvisor lead-gen profile ("locally Veteran owned," handyman/carpentry copy, but no phone published).
- B & B Service and Sales ((307) 259-3481, 1546 Burlington Ave, Casper, WY 82601, per Birdeye) — EXCLUDED: no own website found; handyman service could not be confirmed from the business's own materials (Birdeye listing description only — moving help, landscaping, fence repair, snow removal).
- S & C Maintenance ((307) 441-0303, 830 E A St, Casper, per listing) and "Handyman Services" (1546 Burlington Ave — same address/phone as B & B) — EXCLUDED: no own website or own materials found, bare map listings only.
- 1 Handy Brian Can (Mills, WY; (307) 333-6282 per listing) — EXCLUDED: no own website; Instagram / map listing only, outside Casper.
- Handyman Matters of Casper ((307) 337-3377, 253 S Lowell St, Casper, per an old directory page) — EXCLUDED: stale 2023 directory entry; the brand became Ace Handyman Services and no separate live Casper operation could be verified.
- InstaService / HomeAdvisor / Angi Wyoming handyman matching — EXCLUDED: national lead-gen platforms, no local operator.

Count: 3 businesses, 3 listings, 2 published-email leads (see -leads.json).
Thin note: Casper is a thin handyman market — only 3 operators passed the own-materials gate, and all 3 required the 82601 expansion; nothing was padded.
