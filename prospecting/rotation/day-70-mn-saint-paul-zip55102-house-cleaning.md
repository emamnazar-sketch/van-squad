# Day 70 — Minnesota | Saint Paul | ZIP 55102 | House cleaning

- Cell: MN / Saint Paul / 55102 / "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
- Date researched: 2026-12-21 (Day 70, rotation 2)
- Method: Public information only — business's own website first, then public listings (Google Business). No insertion performed by this worker.
- Status: PREPARED, NOT INSERTED
- Area: 55102 = Downtown / Summit Hill / Cathedral Hill, Saint Paul

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Custom Care Associates | (612) 644-9054 | House cleaning | Saint Paul | https://customcareassociates.com | — none published found | Medium — own site confirms custom home cleaning and residential deep cleaning in the Minneapolis/St. Paul metro and its own contact page says "Call Ted, Owner… 612.644.9054"; Google/LinkedIn give its HQ as 431 Portland Ave, Saint Paul, MN 55102; Medium because Google lists a different number, (612) 747-5502 — the own-site number is used here | Own website https://customcareassociates.com and /contact; Google listing; LinkedIn |
| St Paul Maids | (651) 800-4728 | House cleaning | Saint Paul | https://stpaulmaids.com/ | — none published found | High — own site offers residential house cleaning, apartment cleaning, deep and move-in/out cleaning in homes, and publishes "St Paul, MN 55102" with phone 651-800-4728 on its own pages | Own website https://stpaulmaids.com/ |
| Tidy House Cleaning Services | (651) 615-7219 | House cleaning | Saint Paul | https://tidyhousecleaningservicesstpaul.site/ | info@tidyhousecleaningservicesstpaul.site — https://tidyhousecleaningservicesstpaul.site/ | High — own site confirms standard, deep, move-in/out and recurring cleaning at customers' homes in St. Paul, with phone, email and its address (5 Empire Dr, St. Paul, MN 55103) on its own site; EXPANSION: based in adjacent ZIP 55103, serving 55102 | Own website |
| MaidxChange | (612) 419-8677 | House cleaning | Saint Paul | https://maid-x-change.com/ | info@maid-x-change.com — https://maid-x-change.com/ | Medium — own site confirms house cleaning in homes, says "We also clean in St. Paul (including Mac-Groveland)," and publishes phone +1 612 419 8677 and the email on its own site; Google listing gives a Saint Paul address (1424 Laurel Ave, 55104); Medium because its own-site footer says Minneapolis, MN and Google lists a different phone, (612) 743-6885 — the own-site number is used here; EXPANSION: adjacent ZIP 55104 | Own website; Google listing |
| Saint Paul Cleaning | (651) 364-9636 | House cleaning | Saint Paul | https://www.saintpaulcleaning.com/ | — none published found | Medium — own site offers a dedicated House Cleaning service (recurring home cleaning) and residential cleaning for Saint Paul homes, is based at 139 Eva St, Suite 5, Saint Paul, MN 55107, and publishes +16513649636 on its own site; Medium because the site is a broad multi-service template and publishes no email; EXPANSION: based in adjacent ZIP 55107, serving 55102 | Own website https://www.saintpaulcleaning.com/ |

## Dedupe
- Grepped every candidate name AND phone against ALL files in ~/workspace/van-squad/prospecting/ (all .md, *-inserts.json and *-leads.json), with special care for Day 16 Minnesota (Saint Paul 55106 House cleaning, Roseville 55113, Bloomington 55431, and the other Twin Cities cells).
- Result: No matches for any included business by name or phone. The only "Tidy" grep hit was Neat N Tidy House Cleaning Of Denver, CO — a different business with a different phone, not a duplicate.
- Dedupe skips (already in Day 16 Saint Paul 55106 cell, NOT re-listed here): Maid In Town (651) 390-1625, Mexicleaning, Cleaning Attack LLC, AB/CD Cleaning, Cullen Cleaning, Lake Maids.

## Excluded
- Maid In Town, Mexicleaning, Cleaning Attack LLC, AB/CD Cleaning, Cullen Cleaning, Lake Maids — already prepared on Day 16 (Saint Paul 55106); skipped on dedupe, see above.
- Ha Lo Cleaning L.L.C. — Google listing at 88 Cesar Chavez St, Saint Paul, (651) 515-3719, points to halocleaningservices.com, but that own site is a Northeast Ohio business (Highland Heights, OH; phone 216-299-1324) offering house/roof soft washing, concrete and carpet cleaning — website/phone/service do not match the Saint Paul listing and in-home house cleaning could not be confirmed from matching own materials; excluded rather than guessed.
- Pam's OCD Cleaning — 101 5th St E, Saint Paul, (763) 270-8097 — no own website found; residential house cleaning could not be confirmed from its own materials (same finding as Day 16); excluded for insufficient verification.
- Maid Brigade (1642 Carroll Ave), MaidThis St. Paul, The Maids, Molly Maid, Merry Maids, Two Maids, The Cleaning Authority, SERVPRO — national franchises; excluded per brief. SERVPRO is also restoration, not house cleaning.
- Homeaglow — lead-gen platform, no local operator; excluded.
- Lakeside Luxury Commercial Cleaning LLC, McKinney Consulting — commercial/janitorial only, not house cleaning.
- Fish Window Cleaning, Squeegee Squad, Cleanpro Solutions — window cleaning only, not house cleaning.
- Legacy Cleaning (Arden Hills) — commercial/janitorial only and not Saint Paul-based.
- Right Touch Residential Cleaning — residential cleaning confirmed, but based in Golden Valley, MN, not Saint Paul; excluded on the city requirement.
- Two Bettys Green Cleaning Company — based in Minneapolis and already prepared in a prior Minnesota cell; not Saint Paul.
- Ivy Cleans — based in Minneapolis (55416) and already prepared in a prior Minnesota cell; not Saint Paul.
- National Dusters — based in St Paul Park, MN, a different city (same finding as Day 16); excluded.
- Axcellent Cleaning and Services — 1041 Grand Ave, Saint Paul, (612) 355-0710 — only an Instagram/Google listing describing residential cleaning was found; no own website/materials confirming house cleaning could be verified in this run; excluded for insufficient verification rather than guessed.
- Shine solution LC, Wet and Dry Cleaning Services, Mendez janitor LLC — no own website found and house cleaning could not be confirmed from own materials (janitorial/unclear framing); excluded.

## ZIP note
- Target ZIP 55102 yielded 2 qualifying businesses headquartered in 55102 itself (Custom Care Associates, St Paul Maids).
- Because fewer than 3 additional qualifying Saint Paul businesses were in 55102, the cell expanded to adjacent Saint Paul ZIPs in the same city, noted per business above: Tidy House Cleaning Services (55103), MaidxChange (55104), Saint Paul Cleaning (55107). All are Saint Paul businesses serving 55102.
- No included business published a ZIP-level service-area list, so service_zips = ["55102"] plus, for the expansion businesses, their own base ZIP.

## Count
- Included: 5 businesses (all House cleaning, Saint Paul, serving 55102)
- Leads (published emails): 2
- Files: day-70-mn-saint-paul-zip55102-house-cleaning-inserts.json (5 businesses + 5 listings, JSON validated), day-70-mn-saint-paul-zip55102-house-cleaning-leads.json (2 entries)
