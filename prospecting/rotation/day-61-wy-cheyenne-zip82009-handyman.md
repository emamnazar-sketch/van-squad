# Day 61 — Wyoming, Cheyenne, ZIP 82009, Handyman

Cell: WY | Cheyenne | 82009 | Handyman (exact label)
Date researched: 2026-12-12 (Day 61 nightly seeding, rotation 2)
ZIP expansion: NOT needed — 3 qualifying businesses found with Cheyenne-wide / 82009 service, meeting the 3-business floor, so adjacent ZIP 82001 was not used as an expansion source (all three state Cheyenne service on their own materials; service_zips carry the target ZIP 82009 only — no business publishes a ZIP-coded service-area list, so none was invented).
Status: Prepared, not inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Galaxies Gruntworks, LLC | (307) 640-7462 | Handyman | Cheyenne | https://galaxiesgruntworks.com/ | comms@gruntw.com — https://galaxiesgruntworks.com/ (business's own website, Contact Us block) | High — own site: "top-tier handyman and landscaping services right here in Cheyenne, Wyoming… From small household repairs… our crew is on call," serving Cheyenne, Ranchettes, Hillsdale, Burns and surrounding areas, with phone 307-640-7462 and email printed on the site; Google listing (420 Randall Ave, Cheyenne) gives the same phone and Handyman as primary category | Business's own website + Google Business listing | Not in any prior prospecting file or live DB (name + 640-7462 grepped / DB-queried, zero matches). Note: the Greater Cheyenne Chamber directory lists a different number, (307) 640-5277 — the batch uses the number corroborated by both the business's own site and its Google listing |
| LGC General Services | (307) 757-7287 | Handyman | Cheyenne | http://ljcgeneral.com/ | — none published that could be verified | Medium — own site (titled "LGC General Services") lists HANDYMAN SERVICES first: "Let us take care of your home repairs and improvements," plus remodeling and painting at customers' homes; Google listing gives 4103 Everton Dr, Cheyenne (82009 area) with phone (307) 757-7287 and Handyman as primary category, but the fetched homepage shows no phone, so confidence is Medium | Business's own website + Google Business listing | Not in any prior prospecting file or live DB (name + 757-7287 grepped / DB-queried, zero matches). Name note: the business's own site titles itself "LGC General Services"; its Google listing spells it "Ljc General Services" — the own-site spelling is used |
| House Calls | (307) 221-1266 | Handyman | Cheyenne | https://sites.google.com/view/house-calls-cheyenne | — none published that could be verified | Medium — the business's own site (a Google Sites page) is titled with its phone (307)221-1266 and states "We are your local Handyman Service for Cheyenne, Wy and surrounding area. From carpentry, to plumbing, we do it all. In home evaluations… Get your House Call today"; marked Medium because it is a single one-page site with no separate listing corroboration found | Business's own website | Not in any prior prospecting file or live DB (name + 221-1266 grepped / DB-queried, zero matches; the "House Calls" hits in older files are a different Oregon cleaning business, House Calls By Magic Maid) |

## Dedupe-skipped
- HandyMation LLC ((307) 369-3636) — DUPLICATE: already seeded in Day 6 Cheyenne ZIP 82003 Handyman (day-06-wy-cheyenne-zip82003-handyman); same name + phone.
- Wyoming All Service ((307) 214-9069) — DUPLICATE: already seeded in Day 6 Cheyenne ZIP 82003 Handyman; same name + phone.
- The Wyoming Handyman ((307) 630-1888) — DUPLICATE: already seeded in Day 6 Cheyenne ZIP 82003 Handyman (its own materials give a Cheyenne 82009 base); same name + phone.
- Allworx Handyman Services ((307) 999-2599) — DUPLICATE: already seeded in Day 6 Cheyenne ZIP 82003 Handyman (Cheyenne 82009 base); same name + phone.
- Oddjobr Services ((307) 274-8374) — DUPLICATE: already seeded in Day 6 Cheyenne ZIP 82003 Handyman (1740 Dell Range Blvd, Cheyenne 82009); same name + phone.
- Live DB check (2026-12-12, vs_rest.py): name queries for Galaxies / Gruntworks / Ljc / House Calls and phone queries for 640-7462, 757-7287, 221-1266 all returned empty arrays.
- Prospecting grep (2026-12-12): every included name and phone grepped across ~/workspace/van-squad/prospecting/ — no matches for any included business.

## Excluded
- Ace Handyman Services, Cheyenne ((307) 337-3377, 1623 Central Ave) — EXCLUDED: national franchise chain; its listing's website points to the chain's Casper page, so no distinct local Cheyenne operator could be verified (same finding as Day 6).
- Home Tech ((307) 632-6677, hometechcheyenne.com) — EXCLUDED: its own site presents it primarily as a licensed general contractor (garage/entry doors, windows, basement finishing, kitchen/bath remodeling); general handyman / small-job service could not be confirmed as its offer (same treatment as Day 6).
- Diemer Renovations LLC ((307) 222-8368) — EXCLUDED: presents as a renovations / construction company; handyman / small-job service at customers' homes could not be verified from its own materials (same finding as Day 6).
- AAA on-Time Handyman ((307) 421-5391) and General Maintenance & Repair ((307) 640-6185) — EXCLUDED: Google listings only, no own website or materials found to confirm handyman service at customers' homes (same finding as Day 6).
- J. Raines and Son Woodworks ((307) 274-7809) — EXCLUDED: woodworks / carpentry shop, listing only; general handyman service could not be verified from its own materials (same finding as Day 6).
- Apex Property Care LLC ((307) 286-9287, windowcleaningcheyenne.com) — EXCLUDED on category fit: presents as a window-cleaning / property-care service, not a general handyman (same finding as Day 6).
- Wallace Household Solutions (wallacehouseholdsolutions.com) — EXCLUDED: its own site describes handyman-style to-do-list help, but no Cheyenne location or public phone could be verified from its materials or listings.
- Fixation Maintenance (mentioned in a Van Squads blog post as a Cheyenne operator publishing an $80/hr rate) — EXCLUDED: no own website, listing, or verifiable public phone for a Cheyenne business of this name could be found in this pass.
- HomeAdvisor / Angi / InstaService Cheyenne handyman matching — EXCLUDED: national lead-gen platforms, no local operator.

## ZIP note
- Target ZIP 82009 is the only service_zip for every business: none of the three publishes an explicit ZIP-coded service-area list (Galaxies Gruntworks names Cheyenne, Ranchettes, Hillsdale, Burns and surrounding areas in words — not converted into invented ZIPs).
- Thin-market note: Cheyenne's handyman market is small and was already well covered on Day 6 (5 businesses, several of them 82009-based — all dedupe-skipped above). This batch is the honest remaining yield: 3 new qualifying businesses, no padding.

Count: 3 businesses, 3 listings, 1 published-email lead (see -leads.json).
