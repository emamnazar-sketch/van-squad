# Day 70 — Minnesota | Minnetonka | ZIP 55345 | Handyman

- Cell: MN × Minnetonka × 55345 × "Handyman" (exact label verified in ~/workspace/van-squad/js/data.js)
- Date researched: 2026-12-21 (Day 70, rotation 2)
- Method: Public information only — business's own website first, then public listings (Google Business, mn.gov). No insertion performed by this worker; batch prepared for central insert.
- On-site gate: every included business performs handyman/repair work at the customer's home, confirmed from its own materials.

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| The Honey Do Handyman | (612) 341-3686 | Handyman | Minnetonka | https://www.thehoneydo-handyman.com/ | None collected — see Notes | High — Own site (read directly) lists handyman home maintenance/repair services, "Call or Text 612-341-3686", and a Locations Served list naming Minnetonka and ZIP 55345 explicitly; Google/mn.gov give its base as 16505 Linden Dr, Minnetonka, MN 55345 — in the target ZIP itself, no expansion | Own website https://www.thehoneydo-handyman.com/ ; Google listing (Handyman + In-Home Service, same phone/website) ; mn.gov listing (16505 Linden Dr, Minnetonka, MN 55345, same phone) |
| The Minnetonka Handyman Company | (612) 845-6368 | Handyman | Minnetonka | http://www.minnetonkahandyman.com/ | None published found — site invites email via its contact form but publishes no address | High — Own site (read directly) gives "Phone: (612) 845-6368" and Minnetonka customer testimonials; its published description says it does everyday tasks around the house and "will come to your house" for monthly maintenance; Google listing base is 7730 Laredo Dr, Chanhassen (55317, adjacent southwest) — expansion, see ZIP note | Own website http://www.minnetonkahandyman.com/ ; Google listing (Handyman, same phone/website, Chanhassen address) |
| Minnetonka Home Services | (952) 479-0464 | Handyman | Minnetonka | https://www.minnetonkahomeservices.com/ | info@minnetonkahomeservices.com — https://www.minnetonkahomeservices.com/ | High — Own site (read directly) is titled "Handyman Services in Minnetonka MN", says "Handyman Services for Minnetonka & surrounding areas" with home repairs/improvements in customers' homes, and publishes phone 952-479-0464 and the email in its contact block; based in Chanhassen (adjacent) — expansion, see ZIP note | Own website https://www.minnetonkahomeservices.com/ and https://www.minnetonkahomeservices.com/popular-questions (FAQ: handyman/home maintenance throughout the Lake Minnetonka area, same phone/email) |
| Lake Minnetonka Services Inc | (612) 242-6849 | Handyman | Minnetonka | https://lakeminnetonkaservices.com/ | lakeminnetonkaservicesinc@gmail.com — https://lakeminnetonkaservices.com/ | Medium — Own site (read directly) calls itself "Local Handyman and Renovation crew" doing "everything from small repairs to whole house remodeling" and publishes "call us at 612 242 6849 (Chris)" plus the email; Google listing (Handyman + In-Home Service) gives its base as 6585 Edenvale Blvd, Eden Prairie (adjacent west metro) — expansion, see ZIP note; site is sparse and names no explicit Minnetonka service area, hence Medium | Own website https://lakeminnetonkaservices.com/ ; Google listing (Handyman, same phone/website, Eden Prairie address) |

## Dedupe

- Grepped every candidate name AND phone against every prior file in ~/workspace/van-squad/prospecting/ (including all Day 16 Minnesota files, tonight's Day-70 files, and the dedupe baselines). No exact name or phone match for any of the 4 included businesses as an included business.
- The Honey Do Handyman (612) 341-3686: the name appears in Day 13 (Grand Prairie, TX) and Day 31 (Miami, FL) files only as *different* excluded businesses with different phones ((214) 632-2276 / (305) 873-4965), and in tonight's Day-70 Minneapolis 55411 file only as a held-out note (it was NOT included there because its own locations list is west-metro/Minnetonka-focused and does not include 55411) — this Minnetonka cell is its home cell, so it is included here.
- Internal duplicate avoided: Chris Adams Construction (chrisadamsconstruction.com) shares the exact phone (612) 242-6849 and the same Edenvale Blvd address as Lake Minnetonka Services Inc — treated as the same operator; only Lake Minnetonka Services Inc (the handyman-named business, with phone + email on its own site) is included, Chris Adams Construction is excluded below.

## Excluded

- Ace Handyman Services Minnetonka, (952) 698-1267 — franchise network, excluded.
- Mr. Handyman of SW Minneapolis and SW Suburbs, (612) 547-7175 / (612) 400-8624 — franchise network, excluded.
- TruBlue of Delano, (763) 400-3748, 14525 MN-7, Minnetonka — franchise network, excluded.
- Handyman Connection (Eden Prairie), (952) 243-2906 — franchise network, excluded (mn.gov service area includes southern Minnetonka, but it is a franchise).
- Chris Adams Construction, (612) 242-6849 — same phone and same Edenvale Blvd, Eden Prairie address as included Lake Minnetonka Services Inc; construction-named duplicate operator, skipped on dedupe grounds.
- Corbin Construction and Handyman, (952) 977-8279, 3795 Williston Rd, Minnetonka — Google listing only; no verifiable own website/materials found in this pass to confirm on-site handyman work, excluded rather than guessed.
- Dans Handyman Service, (952) 260-9838, 12601 Ridgedale Dr, Minnetonka — listing-only, no own website/materials found; excluded. (The "Dans Handyman Service Co. LLC" (253) 878-6436 in the dedupe baselines is a different Tacoma, WA business.)
- Knights Remodeling and Handyman Service, (952) 373-8736, 10955 Bren Rd E, Minnetonka — listing-only, no verifiable own website found (search results point to the unrelated Knight Construction Design remodeler); excluded.
- Professional Property Services LLC, (952) 412-3721, 12910 Maywood Ln, Minnetonka — Google listing is stump-grinding/tree-leaning and its own site (professionalpropertyservicesmn.com) returned only a robot-challenge screen, so handyman work at homes could not be confirmed from its own materials; excluded.
- 5 Things Handyperson, (952) 392-3850, Eden Prairie — own site confirms handyperson home tasks, but neither its own site nor its service page names Minnetonka or a service area covering it (Expertise describes it as serving Minneapolis and surrounding areas); held out rather than guessed.
- Indoor-Outdoor Services, Chanhassen, (952) 470-6213 on its own contact page / (952) 491-0721 on Google — own materials frame it as a membership home-upkeep/property-management service and name no Minnetonka service area; the two published phones also conflict; excluded.
- Proper Upkeep, (612) 567-1951, Eden Prairie — own site frames its handyman work as services for landlords/rental inspections, publishes no phone in the text read, and names no Minnetonka service area; excluded.
- Honey-Doers, (952) 985-5383, Lakeville — remodeling company with a Minnetonka location page, not a handyman service; outside the cell, excluded.
- Handyman Club Of America, (952) 988-7403, Minnetonka — membership/club listing (only a complaint-site page), not a local handyman operator; excluded.
- Msh Gym Pros / MSH Assembly Pros, (651) 200-5865, Minnetonka — in-home furniture/gym assembly only, Facebook page only; not a general handyman service, excluded.
- JP Handyman & Remodeling, (612) 363-0398 — already included in tonight's Day-70 Minneapolis 55411 cell; not re-listed.

## ZIP / expansion note

- 55345 itself yielded 1 qualifying business based in the ZIP (The Honey Do Handyman, 16505 Linden Dr, Minnetonka, MN 55345, whose own site also lists 55345 in its Locations Served ZIP list). The cell therefore expanded to adjacent west-metro bases in/near Minnetonka, as allowed — noted per business in the table above.
- Adjacent bases: The Minnetonka Handyman Company — Chanhassen 55317; Minnetonka Home Services — Chanhassen (own site gives a Chanhassen street address but no ZIP, so none was recorded); Lake Minnetonka Services Inc — Eden Prairie (Google listing address; no ZIP published in the sources read, so none was recorded).
- service_zips: The Honey Do Handyman carries 55345 plus every ZIP its own site lists under Locations Served (55331, 55391, 55356, 55364, 55386, 55317, 55346, 55447, 55359, 55343, 55344, 55405, 55408, 55409, 55419, 55410). The Minnetonka Handyman Company carries ["55345","55317"] (target + its published Chanhassen base ZIP). The other two carry only ["55345"] — no service-area ZIP list was published in the sources read, so none was invented.

## Notes on emails

- 2 published emails qualify under the rule (business's own website): Minnetonka Home Services — info@minnetonkahomeservices.com, on its own homepage/FAQ contact block; Lake Minnetonka Services Inc — lakeminnetonkaservicesinc@gmail.com, on its own homepage. See -leads.json.
- The Honey Do Handyman: emails (honey@thehoneydo-handyman.com / buzz@thehoneydo-handyman.com) appear only on a mn.gov directory listing, which is neither the business's own website/contact page nor its Google listing, so they were NOT collected as leads (same treatment as TJ's Handyman Service in the Day-70 55411 cell).
- Indoor-Outdoor Services publishes contact@indooroutdoorservices.com on its own contact page, but the business does not qualify for this cell, so the email was not collected as a lead.

## Count

- Included: 4 businesses (3 High, 1 Medium), 4 listings.
- Published email leads: 2 (see -leads.json).
- Files: day-70-mn-minnetonka-zip55345-handyman.md / -inserts.json / -leads.json. Prepared only — NOT inserted.
