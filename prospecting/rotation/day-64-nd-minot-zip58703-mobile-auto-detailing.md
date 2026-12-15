# Day 64 — North Dakota, Minot, ZIP 58703 — Mobile auto detailing

Rotation 2. Cell target: Minot, ND 58703 × "Mobile auto detailing".
Result: **3 qualifying businesses.** No ZIP expansion needed to reach 3 (one included business, ScratchWerkes, is shop-based in adjacent 58701 but publishes Minot mobile/travel-to-you service — noted below).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Driveway Shine | (701) 833-6025 | Mobile auto detailing | Minot | https://drivewayshinend.com/ | drivewayshine701@gmail.com — https://drivewayshinend.com/ | High — own site is mobile-only ("No street address published; mobile service only"), brings detailing setup to home/approved workplace in Minot; phone and email both on own site | Own website |
| Cale's Detailing | (480) 875-1342 | Mobile auto detailing | Minot | http://www.calesdetailing.com/ | None published found | Medium — own site testimonial states "Will travel to your home and clean your vehicles there… I had him come to my farm"; Fieldd ranks it #1 mobile in Minot; address 1905 3rd St NW, Minot, ND 58703 (target ZIP). Phone is from its public Google listing, not its own site, and carries a non-ND area code — flagged, not hidden | Own website + Google listing via search results |
| ScratchWerkes | (701) 509-3564 | Mobile auto detailing | Minot | https://shopscratchwerkes.com/ | support@scratchwerkes.com — https://shopscratchwerkes.com/ | Medium — own site says "We travel to you or provide services in our Minot shop" and "Now offering Minot, ND and mobile services"; phone and email on own site. Caveat: its nationwide mobile page limits mobile to agricultural/aviation/industrial, and its shop is at 8 20th Ave SE, Minot, ND 58701 (adjacent ZIP, included in service_zips) | Own website |

## Dedupe
- Checked against ~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json (5,489 businesses): no name or phone match for any included business.
- Grepped ~/workspace/van-squad/prospecting/ for all three names and phones: no hits. (Prior Minot file is Day 8 house cleaning, different businesses.)

## Exclusions
- Cash Auto Spa / "Cash mobile detailing" — EXCLUDED: cashautospa.com confirms mobile detailing on its own site but publishes no phone and no Minot location; the (701) 334-1313 phone belongs to a listing under a different name ("Cash mobile detailing"), so linking them would be a guess.
- Big Red Detailing Minot — EXCLUDED: shop-listed detailer (17 23rd St NW); no mobile/on-site confirmation from its own materials.
- Perfect Finish, Moody AutoSpa, Midgard Automotive Detailing, Minot car washes (Magic City, Tidal Wave, Grand Tour, Toad's) — EXCLUDED: fixed shop / car-wash only, no mobile confirmation.
- AJ Auto Refresh, Dakota Horizon Detail, Burgess Detailing, NoBs Detailing, Zach's Auto Detailing — EXCLUDED: appear only in aggregator (Fieldd) lists; no own website/materials confirming mobile service and no verifiable public phone found. Several aggregator listings for Minot detailers carried implausible out-of-state phones, so aggregator-only data was not trusted.
- GoFindMeService and similar quote-matching pages — lead-gen, excluded as sources.

## Notes
- service_zips: Driveway Shine ["58703"] (own site lists communities, no ZIPs); Cale's Detailing ["58703"] (own address ZIP); ScratchWerkes ["58703", "58701"] (58701 is its published shop-address ZIP).
- Emails are leads only — not written into business profiles.
