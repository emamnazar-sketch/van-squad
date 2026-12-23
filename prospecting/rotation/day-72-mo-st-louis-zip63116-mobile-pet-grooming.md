# Day 72 — Missouri / St. Louis / ZIP 63116 / Mobile pet grooming

Cell: MO | St. Louis | 63116 | "Mobile pet grooming" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-23
Status: PREPARED, NOT INSERTED
Area note: 63116 is St. Louis Hills / Lindenwood Park / Clifton Heights / Southampton / Princeton Heights (South City). Fewer than 3 businesses qualified in 63116 itself, so the cell was expanded to adjacent St. Louis ZIPs (63109, 63111, 63118, 63139, 63110, 63119) per the brief — the expansion still yielded only 1 new qualifying business (see Excluded). No business published a service-area ZIP list, so service_zips is ["63116"] only — no ZIPs were invented.

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Pup Buzz Mobile | (636) 999-2899 | Mobile pet grooming | St. Louis | https://pupbuzzmobile.com/ | info@pupbuzzmobile.com — https://pupbuzzmobile.com/ | High — own site is a family-owned (founded 2025) mobile groomer whose fully self-contained van "shows up at your doorstep," prints phone (636) 999-BUZZ = (636) 999-2899 and the email in its footer, and its own service-area list includes "St. Louis City" plus the St. Louis metro | Own website https://pupbuzzmobile.com/ and https://pupbuzzmobile.com/faq |

## Dedupe

- Checked every candidate name AND phone against day72-dump-opening.json (5,985 rows) and grep of every file in ~/workspace/van-squad/prospecting/.
- Pup Buzz Mobile: no name or phone match anywhere — new.
- Four Pretty Paws Mobile Pet Spa ((636) 400-7297) — otherwise fully qualified (family-owned, own site fourprettypaws.com confirms its van comes to your door across metropolitan St. Louis) — SKIPPED as a duplicate: already in the live DB (dump row a6610113-d00b-4532-a136-0cc1ff748a42, service_zips ["66212"], from an earlier Kansas City cell) and already in day70/day71/day72 leads files. Same name + same phone = skip per brief.

## Excluded

- Bark & Mane of Central and South St. Louis ((314) 788-2889, barkandmane.com) — national franchise: its own location page states it is the former Aussie Pet Mobile of Central and South St. Louis, carries "© Aussie Pet Mobile, Inc." and sits in Home Franchise Concepts' "Family of Brands." Excluded per brief (the separate West St. Louis location already in the DB is a different territory/phone and was not re-listed).
- Aussie Pet Mobile / Zoomin Groomin (incl. Ladue and Chesterfield locations) / Woofie's / DapperTails (franchising brand, NYC HQ; its Missouri unit serves St. Charles County, not St. Louis city) / Furry Land — national franchises, excluded per brief.
- Pups Mobile Spa ((314) 252-0146, pupsmobilespa.com) — genuine local mobile van groomer, but its own site limits its territory to Kirkwood, Webster Groves, Ladue, Clayton, Des Peres, Richmond Heights, Brentwood and Maplewood (plus limited Lake St. Louis); 63116 / South City is not in its published territory, so it was not stretched into this cell.
- Paws At Your Door ((314) 567-7297, pawsatyourdoor.com) — genuine local van groomer, but its own site limits service to mid-county St. Louis (Frontenac, Ladue, Clayton); 63116 is outside its published area.
- Less Stress House Call Grooming (Facebook: AllySouthCityGroomer, South City / 63118) — in-home house-call groomer in an adjacent ZIP, but it has no website and the only public phone found (+1 618-408-8714, an Illinois area code, from an aggregator place listing) could not be verified on the business's own materials; no verifiable public phone = excluded per brief.
- All Fur Love Mobile Dog Grooming LLC (allfurlovegroom.com, 63139) — own site confirms a mobile van that comes to the customer, but the business publishes two different phones (614-756-8618 on its own site, an Ohio area code; (314) 645-7008 on its Google listing) and its own site states it is fully booked and not accepting new customers; no single verifiable phone = excluded rather than guessed.
- Furry & Fabulous Mobile Pet Grooming — mobile groomer described in local roundups (Town & Country to Central West End), but no own website or public phone for the St. Louis operation could be verified (search results resolve to unrelated same-name businesses in other states); excluded per brief.
- Fast and the Furriest Mobile Dog Grooming (St. Louis HQ per LinkedIn) — its website could not be fetched and no public phone could be verified from its own materials; excluded rather than guessed.
- STL Bark Boutique — mobile groomer based in Lake St. Louis (outside this cell's city scope) with only a Square booking page and no verifiable public phone found.
- Jackie's Grooming — in-home groomer known only through a directory summary sourced to Facebook; no own website or verifiable public phone found.
- On the Spot LLC Mobile Dog Grooming ((314) 565-6676) — appears only in an old St. Louis Magazine pet guide and stale directory listings; no current own website or listing could verify it is still operating.
- Bowser Grooming Express-Mobile ((314) 378-7702) — appears only in stale directory listings (MerchantCircle/GroomScout) with no own website or current listing; could not be verified as an active mobile operator.
- Storefront-only groomers in/near 63116, all excluded per brief: A Walk In The Park (5210 Chippewa St), Groomingdales (6041 Chippewa St), House Of Phideau (6925 Hampton Ave), City Bark (5322 Macklind Ave), The Proper Pup Grooming (4916 Hampton Ave), Spotlight Pet Services (5411 Hampton Ave), St. Louis Muttropolitan (5280 Fyler Ave), Flying Fur Grooming Salon (3206 Morgan Ford Rd), The Matted Doodle (1221 Wilmington Ave), Mary's Pet Grooming (3551 Brannon Ave), Fuzzies Pet Grooming LLC (1155 Dover Pl — home-based salon where pets are brought to the groomer's home, not grooming at the customer's home), Therapeutic Dog Grooming (708 Lagro Ave — pickup/delivery salon), PetSmart Grooming (4621 Chippewa St) and Petco Grooming — national chains / fixed salons with no mobile service.
- Homeaglow, Angi, Thumbtack, Yelp, Rover, themobiledog.com, groomerlocator.com and similar list pages — lead-gen / directory platforms with no single local operator; used for discovery only, never as the listing itself.

## ZIP note

Target ZIP 63116 yielded only 1 new qualifying business (Pup Buzz Mobile, whose own service-area list includes St. Louis City). The cell was expanded to adjacent St. Louis ZIPs (63109, 63111, 63118, 63139, 63110, 63119) as the brief allows; the expansion surfaced only borderline cases, each excluded above for a stated reason (franchise, published territory elsewhere, or no single verifiable public phone). The one other fully qualified operator, Four Pretty Paws, was already in the database. Shortfall is reported honestly — the count was not padded.

## Count

- Qualifying businesses prepared: 1
- Email leads: 1 (Pup Buzz Mobile — info@pupbuzzmobile.com, from the business's own website)
- Files: day-72-mo-st-louis-zip63116-mobile-pet-grooming.md, -inserts.json (1 business + 1 listing), -leads.json (1 entry)
- Status: PREPARED, NOT INSERTED
