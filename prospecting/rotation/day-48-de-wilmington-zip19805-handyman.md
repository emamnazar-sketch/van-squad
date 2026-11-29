# Day 48 — DE, Wilmington, ZIP 19805, Handyman

Cell: State=DE, City=Wilmington, ZIP=19805, Category="Handyman" (exact label)
Date researched: 2026-11-29

No expansion was needed: 6 qualifying businesses were confirmed serving Wilmington / 19805 homes. No business stated specific service-area ZIP codes on its own materials, so service_zips is ["19805"] (target ZIP only) for every business.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Done Right Handyman | (302) 994-0844 | Handyman | Wilmington | https://donerighthandyman.net/ | DoneRightMaintenance1@gmail.com — https://donerighthandyman.net/ | High — own site is titled "Done Right Handyman Wilmington Delaware home repairs," lists interior/exterior home repairs in Wilmington homes, and publishes the same phone and email | Own website (donerighthandyman.net) | Checked against day-48-dedupe-baseline.json and grep of ~/workspace/van-squad/prospecting/ for name and phone: no match. A different "Done Right Handyman Services" in Toledo, OH and Somerset, NJ (different phones) appears in earlier files only as exclusions — not this business |
| Toms Handyman Services | (302) 658-3009 | Handyman | Wilmington | http://tomthehandyman.org/services/ | info@tomthehandyman.org — http://tomthehandyman.org/services/ | High — own site (as "tom's handyman service") gives its Wilmington, DE address, the same phone and email, and its listing describes residential carpentry and most other home repairs done at customers' homes | Own website (tomthehandyman.org) + public listing | Checked against baseline and prospecting grep for name and phone: no match |
| The Handyman Service | (302) 750-2490 | Handyman | Wilmington | http://delawarehandyman.com/ | — none found | High — own site confirms family-owned handyman work on household projects (drywall, tile, doors, deck and window repair) in the Delaware Valley; public listing gives Wilmington address 310 Wyoming Ave and this phone, also cited with delawarehandyman.com in Delaware Today | Own website (delawarehandyman.com) + public listing | Checked against baseline and prospecting grep for name and phone: no match |
| HandyManLand | (302) 535-3139 | Handyman | Wilmington | https://handymanland.pro/ | matt@handymanland.pro — https://handymanland.pro/ | High — own site confirms veteran-owned handyman/home-repair work at Delaware homes, explicitly lists Wilmington in its service area, and publishes the same phone and email | Own website (handymanland.pro) | Checked against baseline and prospecting grep for name and phone: no match |
| Dawsons Repair & Remodel Service | (302) 598-3406 | Handyman | Wilmington | https://dawsonshandymanservice.com/ | shawn@dawsonshandymanservice.com — https://dawsonshandymanservice.com/ | Medium — own site is commercial-first but explicitly also provides handyman support and dependable repair/improvement support for homeowners, core area Wilmington, and publishes the same phone and email; residential is secondary to commercial | Own website (dawsonshandymanservice.com) | Checked against baseline and prospecting grep for name and phone: no match |
| Great Scott Handyman | (302) 993-6774 | Handyman | Wilmington | https://greatscotthandyman.com/ | scott@greatscotthandyman.com — https://greatscotthandyman.com/ | High — own Wilmington, Delaware site publishes the same phone and email, and its customer reviews on the site describe in-home installs and repairs (bathroom features, kitchen faucets, fans, honey-do lists) | Own website (greatscotthandyman.com) | Checked against baseline and prospecting grep for name and phone: no match |

## Excluded

- Absolutely Handi (http://www.absolutelyhandi.com/, (844) 231-1899) — excluded: toll-free-only phone; no local number published.
- Handyman Al Home Services (http://www.handymanalinc.com/, (302) 992-0651) — excluded: own website returned an empty response in this run, so on-site home handyman work could not be confirmed from its own materials; its public listing's primary category is Painter.
- Saints Property Solutions LLC (https://www.saintspropertysolutions.com/, (302) 761-0852) — excluded: public listing address is in New Castle, DE, not Wilmington (city mismatch for this cell).
- Mr. Handyman of Wilmington and Cape Fear (mrhandyman.com, (910) 317-9613) — excluded: that is Wilmington, North Carolina, and a national franchise — wrong state.
- My Delaware Handyman, LLC (mydelawarehandyman.com, (302) 331-7392) — excluded for this cell: its own service-area pages cover southern Delaware towns (Long Neck, Millsboro, Rehoboth Beach, Lewes); no Wilmington coverage confirmed from its own materials.
- Randy handyman & Remodeling services llc ((484) 743-5769), Handyman Services- PA PRO ((302) 544-1506), Camron (no phone published) — excluded: found only as public listings with no verifiable own website/materials confirming on-site home service in this run.

## Leads summary

- Done Right Handyman — DoneRightMaintenance1@gmail.com — source: https://donerighthandyman.net/
- Toms Handyman Services — info@tomthehandyman.org — source: http://tomthehandyman.org/services/
- HandyManLand — matt@handymanland.pro — source: https://handymanland.pro/
- Dawsons Repair & Remodel Service — shawn@dawsonshandymanservice.com — source: https://dawsonshandymanservice.com/
- Great Scott Handyman — scott@greatscotthandyman.com — source: https://greatscotthandyman.com/
- The Handyman Service publishes no email on the sources found.

## Counts

- Qualifying businesses found: 6
- Businesses in inserts.json: 6
- Listings in inserts.json: 6
- Email leads in leads.json: 5
- Duplicates skipped: 0
