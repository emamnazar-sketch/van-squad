# Day 71 — Iowa / Cedar Rapids / ZIP 52401 / Handyman

Date: 2026-12-22
Status: PREPARED NOT INSERTED
Cell: IA | Cedar Rapids | 52401 | Handyman
Rotation: 2, Day 71

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Cedar Rapids Handyman | (319) 431-7546 | Handyman | Cedar Rapids | https://cedarrapidshandyman.com/ | — none published found — | High — Own site says it serves Cedar Rapids residents with handyman work at their homes (painting, doors, windows, baths, fencing; "Text when on our way for every appointment"), lists Cedar Rapids in its service areas, and its BBB profile gives the Cedar Rapids address 7011 Kiowa Trace NE, Cedar Rapids, IA 52411 and phone (319) 431-7546 | Own website https://cedarrapidshandyman.com/ ; BBB profile https://www.bbb.org/us/ia/cedar-rapids/profile/handyman/cedar-rapids-handyman-0664-32155965 |
| Eastern Iowa Home Repair | (319) 743-8940 | Handyman | Cedar Rapids | https://www.easterniowahomerepair.com | — none published found — | High — Own site is titled "Home Maintenance Subscription Memberships in Cedar Rapids and Iowa City", publishes phone 319-743-8940 on the site, and its testimonials describe handyman work done in customers' homes (hallway lighting, bathroom fan, ceiling fan, faucet, stair treads) | Own website https://www.easterniowahomerepair.com |
| A Level Above | (319) 440-4814 | Handyman | Cedar Rapids | — none found — | — none published found — | Medium — HomeAdvisor profile in the business's own words: "locally owner operated", "Handyman for Multiple Small Projects", serving Cedar Rapids, IA, and "call or text me today at 319-440-4814"; reviews on the profile describe the owner coming to clients' homes/condos to do the work. No own website found, so website is blank | HomeAdvisor profile http://www.homeadvisor.com/rated.SaferHome.118624140.html |

## Dedupe
Checked by name AND phone against ALL files in ~/workspace/van-squad/prospecting/ (including tonight's day-71 files) and against day71-dump-opening.json (5,929 live DB businesses):
- All 8 Day 17 Cedar Rapids businesses in the DB were excluded and none re-included: Skogman Remodeling and Repair (319) 200-4663, MUSCH Handyman Services (319) 214-0651, EXACT Home Maintenance (319) 899-6216, Done Done Services (319) 366-4700, E&E Services Handyman (319) 310-8309, Orion's Odd Jobs (319) 440-6953, Day2Day Handyman (319) 535-5600, Complete Home Maintenance (319) 361-5567.
- Duplicate skipped: Handyman Home Solutions LLC, Cedar Rapids, (319) 432-8401 — name collides with the existing DB business "Handyman Home Solutions" (Nashville, TN, (629) 325-3433, ZIP 37209, day-27 batch); same-name rule = skip, even though phone and city differ.
- No other name or phone matches for the 3 included businesses.

## Excluded
- Ace Handyman Services Cedar Rapids and Iowa City ((319) 242-6084) and Mr. Handyman of Cedar Rapids and Iowa City ((319) 284-8731) — national franchises, excluded per brief.
- Helpful Handyman LLC ((319) 857-4020) — based in Swisher, IA, not Cedar Rapids (same exclusion applied in the Day 17 Iowa City cell); serves Cedar Rapids but HQ city fails this cell's city requirement.
- Gerber Home Services ((309) 721-5396) — based in Moline, IL (BBB service area Henry/Rock Island/Scott counties); not a Cedar Rapids local operator.
- Flood Them With Love ((319) 366-4217) — its former website floodthemwithlove.com now resolves to an Ogden, UT lead-gen/referral platform ("3 Guys Handyman"); no verifiable Cedar Rapids own materials.
- Donahue's Handyman Services ((319) 213-4773) — own Square site still shows only a cart/checkout page with no descriptive service text, so on-site handyman work could not be confirmed from its own materials (same finding as Day 17).
- High Quality Home Maintenance ((319) 721-1859) — own site positions it as a roof/siding leak-repair specialist, not a general handyman service.
- Smitty's Home Repair Services Inc ((319) 521-0142), Mr Fix-It ((319) 350-3091), RPK Jack of All Trades ((563) 357-2810), Handyman Services of Cedar Rapids ((319) 214-4079), Iowa Handyman ((319) 930-1596) — listing-only; no verifiable own website/materials confirming on-site handyman service in this run.
- PalmPro Handyman — the Cedar Rapids Angi reviews trace to a Tampa Bay, FL business; no Cedar Rapids phone or own site found.
- Springsteen Services LLC / Chase Springsteen and Christopher White — Angi/HomeAdvisor listings only, no verifiable public phone found.

## ZIP note
No expansion needed — 3 qualifying businesses found for Cedar Rapids assigned to ZIP 52401. None of the included businesses publish a service-area ZIP list on their own materials, so service_zips is kept to ["52401"] only. (Adjacent Cedar Rapids ZIPs 52402/52403/52404 were covered Day 17; their businesses are all already in the DB and were not re-included.)

## Count
Included: 3 businesses, 3 listings. Published email leads: 0 (see -leads.json, empty array — none of the included businesses publish an email on their own site/contact page or Google listing that could be verified in this run).
