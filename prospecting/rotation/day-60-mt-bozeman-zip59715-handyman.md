# Day 60 — Montana, Bozeman, ZIP 59715, Handyman

Cell: MT | Bozeman | 59715 | Handyman (exact label verified in js/data.js)
Date researched: 2026-12-11 (Day 60 nightly seeding)
Note: Bozeman 59715 House cleaning was covered in rotation 1 (Day 5) — this cell is Handyman only, no overlap in names/phones with that batch.
ZIP expansion: Not needed as an expansion — 4 qualifying businesses found serving 59715. Peak Assembly & Moving is based in adjacent 59718 (address on its own site) and serves Bozeman including 59715; noted here, target ZIP 59715 is first in its service_zips.
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Zach's Handyman of Bozeman | (406) 224-0416 | Handyman | Bozeman | http://www.handymanofbozeman.com/ | info@handymanofbozeman.com — http://www.handymanofbozeman.com/ | High — own site lists handyman repairs/maintenance for homes in Bozeman and publishes this phone and email | Own website + Google listing (same phone) |
| The Gallatin Handyman | (406) 581-5033 | Handyman | Bozeman | https://www.thegallatinhandyman.com/ | thegallatinhandyman@gmail.com — https://www.thegallatinhandyman.com/ | High — own site lists drywall, fencing, furniture assembly and asks for "Address of Job", with phone/email and 908 W Alderson St, Bozeman address on the site | Own website |
| Bozeman Handyman | (406) 570-8422 | Handyman | Bozeman | https://www.bozemanhandyman.com/ | peter@bozemanhandyman.com — https://www.bozemanhandyman.com/ | High — own site offers handyman/home-improvement services in Bozeman homes and publishes this phone and email | Own website |
| Peak Assembly & Moving | (406) 624-8258 | Handyman | Bozeman | https://www.peakassemblyandmoving.com/ | info@peakassemblyandmoving.com — https://www.peakassemblyandmoving.com/ | High — own site has a dedicated Handyman service (small repairs, mounting, assembly) in Bozeman and publishes this phone/email and its 1800 S 22nd Ave Ste 120, Bozeman 59718 address | Own website |

## Service ZIPs note
- Zach's: own site says Bozeman, MT and nearby where scheduling allows — no specific towns guaranteed, so service_zips = ["59715"] only.
- Gallatin Handyman: Bozeman only stated, service_zips = ["59715"].
- Bozeman Handyman: own site's service-area list includes Belgrade (59714), Big Sky (59716), Livingston (59047), Manhattan (59741), Three Forks (59752) — those ZIPs added after 59715.
- Peak Assembly & Moving: Bozeman and surrounding area; its own stated base ZIP 59718 added after target 59715.

## Dedupe
- Grepped all .md files and all *-inserts.json files under ~/workspace/van-squad/prospecting/ for each included name and phone (224-0416, 581-5033, 570-8422, 624-8258): no matches. No dedupe skips among included businesses.
- Skip for duplication: Ace Handyman Services Bozeman — see exclusions.

## Exclusions / skips
- Ace Handyman Services Bozeman ((406) 284-1029, 8695 Huffine Ln) — SKIPPED: name "Ace Handyman Services" already appears in prospecting/directory baseline (seeded batch and other cities' handyman batches, where it is treated as a national franchise pattern excluded per gates); same name = skip per dedupe rule.
- Grey Bear Handyman ((406) 580-2748) — EXCLUDED: no business website found; phone appears only in a listing aggregator, on-site service not confirmed from own materials.
- Task Titan Home Services ((406) 219-1414) — EXCLUDED: no business website found; phone only in listing data, on-site service not confirmed from own materials.
- Andyman Handyman Services ((406) 579-2200) — EXCLUDED: only an Instagram page found, no own website confirming on-site handyman service.
- Handy Andy's Building Solutions ((406) 579-6213) — EXCLUDED: primary category is Home Inspector, not Handyman.
- J.B.R.M Maintenance ((406) 581-6841) — HELD OUT: Wix site found but phone/on-site handyman service not verified on its own site in this pass.
- Unbound DIY ((406) 602-2979) — EXCLUDED: own site describes a DIY coaching/teaching model, and no phone was published on its homepage; not a straightforward hire-a-handyman service.
- The Bozeman Handyman / The Affordable Handyman (Mark Armstrong, thebozemanhandyman.com) — EXCLUDED: genuine handyman site, but no public phone number could be found on its own site — fails the verifiable-phone gate.
- Diamond D Construction ((406) 660-0860) — EXCLUDED: based in Dillon, MT and positioned as a construction/remodel contractor, not a Bozeman-based handyman.

Count: 4 businesses, 4 listings, 4 published-email leads.
