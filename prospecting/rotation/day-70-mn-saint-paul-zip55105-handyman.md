# Day 70 — Minnesota | Saint Paul | ZIP 55105 | Handyman

- Cell: MN × Saint Paul × 55105 × "Handyman" (exact site taxonomy label, verified in js/data.js)
- Researched: 2026-12-21 (Day 70, rotation 2)
- Method: public information only — business's own website first, then public listings (Google Business, Yelp, MN state resources). No insertion performed by this worker; batch prepared for central insert.
- On-site gate: every included business performs handyman/repair work at the customer's home, confirmed from its own materials or its Google listing's Handyman categorization.

## Businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| AllAroundDad LLC | (612) 470-7533 | Handyman | Saint Paul | https://allarounddad.com/ | allarounddadllc@gmail.com — https://allarounddad.com/ | High — own site read directly: phone and email on the page, "Handyman & Home Repair St. Paul MN," "We come to you / Mobile Repair Services," based at 1521 Midway Parkway, St. Paul, MN 55108 (adjacent ZIP, see ZIP note) | Own website (read directly) |
| Mr. How Do You Do It Inc. | (612) 382-0794 | Handyman | Saint Paul | https://mrhowdoyoudoit.com | Mr.howdoyoudoit@gmail.com — https://mrhowdoyoudoit.com | High — own site read directly: phone, email, and 1080 Woodbridge St, Saint Paul, MN 55117 address on the page; "Professional handyman services for your home" (adjacent ZIP, see ZIP note) | Own website (read directly); corroborated by Yelp and mn.gov listings with same phone |
| Jeff's Handyman Cleaning Services | (651) 283-2556 | Handyman | Saint Paul | https://www.jeffshandymanservices.com/ | None published | Medium — 732 Hoyt Ave E, Saint Paul; Google listing categorizes it Handyman with public phone and its own website listed; own site unreachable in this pass (adjacent ZIP, see ZIP note) | Google Business listing |
| Chop's Handyman | (612) 260-3127 | Handyman | Saint Paul |  | None published | Medium — Payne Ave, Saint Paul; Google listing categorizes it Handyman with a public phone; no website published (adjacent ZIP, see ZIP note) | Google Business listing |

## Dedupe

- Every candidate name AND phone grepped against all files in ~/workspace/van-squad/prospecting/ (including all Day 16 Minnesota files). Result: NO matches for any of the 4 included businesses — no name or phone collisions.
- Day 16 Saint Paul 55104 Handyman cell already took: Faschingbauer Services (651) 300-8119, AMC Services (651) 815-7469, Candor Services (651) 336-5961, St Paul Handy Man (651) 321-9272, C's Handyman Services (612) 707-9711, MattWorks LLC (612) 396-7762, Twin Cities Handyman Home Service LLC (763) 354-8170 — all skipped here as duplicates.

## Excluded

- St Paul Handy Man, Faschingbauer Services, MattWorks LLC, C's Handyman Services, AMC Services — duplicates of the Day 16 Saint Paul 55104 Handyman cell (same name/phone).
- Homes by Klein, (612) 790-0302 — its own website (read directly) bases it in New Richmond, WI and says "Servicing Western Wisconsin" / "Serving western Wisconsin," despite a Google listing suggesting St. Paul; not a Saint Paul business, and primarily remodeling/construction.
- One Call Handyman Services, (651) 343-4077 — HomeAdvisor profile bases the LLC in Inver Grove Heights, MN, not Saint Paul; also the name "One Call Handyman" already appears in the dedupe baseline files. Held out.
- Klondike Handyman & Remodeling Services, (651) 246-2886 — own-site/LinkedIn base is 3360 Klondike Ave N, Lake Elmo, MN (a conflicting St. Paul listing exists); same exclusion as Day 16.
- Jay Freitag LLC, (651) 230-3876 — based in West St. Paul, not Saint Paul (same as Day 16).
- Handyman Dave LLC, (612) 701-5421 — Mounds View area (7566 Silver Lake Rd), outside the Saint Paul cell.
- Handyman For Home LLC, (612) 208-8208 — based in Eagan, MN.
- Cities Handyman Service, (612) 431-9817 — Minneapolis-based; also already in the Day 16 Minneapolis handyman set.
- Minnesota Repair, (651) 487-3358 — conflicting categorization: LinkedIn lists it as Automation Machinery Manufacturing and another directory lists it under transmission repair shops; handyman categorization not confirmed from its own materials.
- BKP Handyman Services, (612) 250-7242 — own website (read directly) is Eden Prairie-based ("Handyman | General Contractor | Eden Prairie"), not Saint Paul.
- Mr. Handyman and Ace Handyman Services locations — franchise networks, excluded per brief.
- Angi / HomeAdvisor-only pros — lead-gen listings with no independent business source, excluded per brief.

## ZIP note

Expansion was needed: no qualifying new (non-duplicate) handyman business was found based inside 55105 itself, so the cell expanded to adjacent Saint Paul ZIPs in the same city, per the brief. Per business: AllAroundDad LLC is based in 55108 (St. Paul, 20-mile service radius from St. Paul stated on its own site); Mr. How Do You Do It Inc. is based in 55117 (St. Paul); Jeff's Handyman Cleaning Services is at 732 Hoyt Ave E, Saint Paul (55106 area); Chop's Handyman is on Payne Ave, Saint Paul (55130 area). All four are Saint Paul businesses serving the 55105 area. No business published its own service-ZIP list, so service_zips = ["55105"] for all rows.

## Count

- Included: 4 businesses (2 High confidence, 2 Medium), 4 listings.
- Published email leads: 2 (see -leads.json).
- Files: day-70-mn-saint-paul-zip55105-handyman.md / -inserts.json / -leads.json. Prepared only — NOT inserted.
