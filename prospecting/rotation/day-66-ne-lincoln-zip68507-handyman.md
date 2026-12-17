# Day 66 — NE × Lincoln × ZIP 68507 × Handyman

Cell: Nebraska, Lincoln, ZIP 68507, category "Handyman" (exact label verified in js/data.js).
Date: 2026-12-17. Research: public sources only — business's own website first, then Google Business / LinkedIn / Manta listings.
Dedupe: checked against /tmp/vs_dump_open.json (5,571 live businesses) and all files in ~/workspace/van-squad/prospecting/ — same name OR same phone = skip. All 3 businesses below are clean (no exact name or phone match in the DB or prospecting files).

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Jake's Odd Jobs, Inc. | (402) 942-4037 | Handyman | Lincoln | https://www.jakesoddjobs.com | jake@jakesoddjobs.com — https://www.jakesoddjobs.com/about | High — own site lists its address as 4810 N 57th St Suite #1, Lincoln, NE 68507 (the target ZIP itself), phone (402) 942-4037 as its main/24-7 emergency number, "locally owned and operated business servicing Lincoln NE", NE Contractor's License #43108-20; handyman work is done at customers' homes | Own website (about page, fetched this run) |
| Home Healer Handyman Services, LLC | (402) 781-4626 | Handyman | Lincoln | https://www.homehealerhandyman.com/ | none published | Medium — own site is titled "Reliable Handyman Services for Lincoln, Nebraska Homes", states "We proudly serve Eagle, Lincoln, Waverly" and "call or text us at 402-781-4626", and describes bringing all tools to the customer's home; based in Eagle, NE (Olivia Drive) and serving Lincoln — flagged for coordinator (the Day-10 68503 cell held it out on the base-city rule and noted "coordinator may override" for a Lincoln-area cell; this is a Lincoln cell and Lincoln is its headline service city) | Own website (fetched this run) |
| Big John's Basics | (402) 617-2950 | Handyman | Lincoln | (none verifiable) | none published | Medium — Google Business listing at 4840 Cleveland Ave, Lincoln, NE, category Handyman, phone (402) 617-2950, with the business's own description of treating customers "with the respect as family" and aiming for a 5-star experience; handyman work is performed at customers' homes; no own website could be found, so website is blank | Google Business listing |

service_zips: Jake's Odd Jobs = ["68507", "68527"] (68507 is its published N 57th St address ZIP; 68527 is its second published office address, 900 N 162nd St, Lincoln, on its own site). Home Healer and Big John's Basics = ["68507"] only (no ZIPs stated in their own materials; city names only).

## Email leads (1)
- Jake's Odd Jobs, Inc. — jake@jakesoddjobs.com, published on its own about page: https://www.jakesoddjobs.com/about (see matching -leads.json). No other included business publishes an email.

## Exclusions / dedupe notes
- Folmar's Handyman ((402) 499-4094), Saunders Handyman & Remodel ((402) 450-6021), Anchor Renovations and Repairs ((402) 890-6330), RBG Allt-i-allo ((402) 580-0183) — SKIP, dedupe: already in the live DB from the Day-10 Lincoln 68503 handyman cell (same name and phone).
- Handyman Connection of Lincoln ((402) 875-9696) — SKIP, dedupe (already in DB) and also a national franchise.
- Ace Handyman Services Lincoln ((402) 200-3622) — EXCLUDED: national franchise.
- Hammer and Nail Handyman Services ((623) 239-5350) — EXCLUDED: its own website (hirehammerandnail.com, fetched this run) now centers on Peoria, AZ ("Custom Carpentry & Built-Ins in Peoria, AZ", AZ ROC license, serving North Peoria/Surprise/Sun City/Glendale) with only a stray "Lincoln, Nebraska" line; a current Lincoln on-site operation could not be confirmed from its own materials, and the phone is an Arizona number.
- M&M Handyman & Maintenance Services (4828 N 57th St, Lincoln, NE 68507; Google phone (402) 416-3280) — NOT INCLUDED, same outcome as Day 10: its own website could not be verified this run (the domain on its LinkedIn page, mandmhandymansvcs.com, did not resolve); Google/LinkedIn data alone was not used. Re-check candidate, not a rejection on merit. (Two different M&M-named handymen in the DB — Duluth MN and Aurora CO — are different businesses with different phones.)
- Handyman Services of Lincoln ((402) 875-7358, LinkedIn) — EXCLUDED: its listed website handymanlincoln.org now serves an unrelated casino-review site (fetched this run); no verifiable own materials.
- Lincoln Handyman Services (handymanlincolne.com) — EXCLUDED: website did not resolve and no public phone was found on its LinkedIn page.
- Hensleys Handymen (1335 N 47th St #1, Lincoln; (402) 204-8932), Anytime Anywhere Handyman Service ((402) 450-6266), Tom The Handyman ((531) 310-4213), Carpentry And Home Repair ((402) 770-8377) — NOT INCLUDED: Google listing only, no own website/materials found to confirm on-site service; re-check candidates.
- Handyman Remodeling (8230 A St, Lincoln; (402) 817-4365; handyman-remodeling.net) — NOT INCLUDED: its website returned no readable content this run, so own-materials verification was not completed (same outcome as Day 10).

## ZIP / expansion note
No expansion was needed to reach the minimum: the cell yielded 3 qualifying businesses, one based in the target ZIP itself (Jake's Odd Jobs, 68507), one Lincoln-serving operator verified on its own site (Home Healer), and one in-ZIP-area Google-verified operator (Big John's Basics). The Lincoln handyman pool is thin because the Day-10 68503 cell already took the other established own-site operators (Anchor, Folmar's, Saunders, RBG) — they are dedupe skips here, not new finds.
