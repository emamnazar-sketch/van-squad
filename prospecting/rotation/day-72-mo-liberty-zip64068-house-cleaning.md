# Rotation Day 72 — Missouri: Liberty × House cleaning × ZIP 64068

- Researched: 2026-12-23 (nightly rotation, Day 72, rotation 2, Missouri)
- Cell: Liberty, MO × ZIP 64068 × category "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

## ZIP note
- Target ZIP 64068 yielded 4 qualifying Liberty-based businesses. To reach a fuller cell, the sweep expanded to 2 nearby Kansas City metro businesses whose own websites explicitly state they serve Liberty, MO — Season's Cleanings (based in Shawnee, KS) and Red Kingdom Cleaning (based in Lee's Summit, MO). City is recorded honestly per business in the table below.
- No business published a service-ZIP list, so service_zips is ["64068"] only for every business — no ZIPs were invented or inferred from city names.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Northland Home Cleaning | (816) 718-0561 | House cleaning | Liberty | https://www.northlandhome.cleaning/ | — none published on its own site that could be verified | High — based in Liberty, MO (VoyageKC: "residential cleaning company… based in Liberty, Missouri"); own site testimonials confirm recurring cleaning inside customers' homes; Google listing gives this phone and a Liberty address, 28 Westwoods Dr Ste 108 | Business's own website + Google Business listing + VoyageKC |
| White Oak Residential Kleaning LLC | (816) 200-6742 | House cleaning | Liberty | https://www.workllc4u.com/ | alicia@workllc4u.com — https://www.workllc4u.com/ (business's own website) | High — own site is titled "House Cleaning in Liberty & Kansas City, MO", offers standard/deep/move-in-out residential cleaning in customers' homes, and prints this phone and email; Google listing gives a Liberty address, 112 W Mill St | Business's own website |
| Linda's Cleaning KC | (816) 935-2376 | House cleaning | Liberty | https://lindascleaningkc.com/ | LPizzato51@gmail.com — https://lindascleaningkc.com/ (business's own website) | High — own site: family-owned residential cleaning since 1998, "Family-owned house cleaning in Liberty and the Northland", weekly/bi-weekly/monthly cleans in customers' homes, and prints this phone and email | Business's own website |
| Insight Cleaner LLC | (816) 394-3349 | House cleaning | Liberty |  | — none published that could be verified | Medium — Google Business profile located in Liberty, MO states it provides residential deep cleaning and steam sanitizing in Kansas City, Liberty and the Northland and gives this phone; no own website could be verified, so website is left blank | Google Business profile |
| Season's Cleanings | (913) 603-0008 | House cleaning | Shawnee | https://seasonscleanings.co/house-cleaning-liberty-mo | admin@seasonscleanings.co — https://seasonscleanings.co/house-cleaning-liberty-mo (business's own Liberty page) | High — own Liberty page: locally owned recurring house cleaning for Liberty homes on its Northland route, and prints this phone, the email, and its Shawnee, KS address, 8162 Monticello Ter, Shawnee, KS 66227; expansion business, not Liberty-based | Business's own website (Liberty page) |
| Red Kingdom Cleaning | (816) 623-1497 | House cleaning | Lee's Summit | https://redkingdomcleaning.com/services/ | — none published on its own site that could be verified | Medium — own services page: recurring/deep/move-in-out home cleaning by insured cleaners who come to the home, states "we have most recently expanded to Liberty, Missouri!", and gives "Call or Text (816) 623-1497"; expansion business based in Lee's Summit, not Liberty-based | Business's own website |

## Dedupe
- Every name AND phone above was grepped against ALL files in ~/workspace/van-squad/prospecting/ AND checked by exact name / exact phone digits against ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows). No included business matched any prior file or dump row by name or phone.
- REMOVED AS DUPLICATE NAME: Two Gals & A Broom — otherwise qualifies (own site serves Liberty, North Kansas City base), BUT the exact name is already in the live dump: id c706fe8b-dac4-4053-8b41-14e6484c5e6f, phone (816) 472-4257, service_zips ["64111"]. Skipped per the same-name rule. Note its own site also prints a different call number, (816) 477-1047 — neither number was used here.

## Excluded (checked, did not pass the gates)
- Casa Bella House Cleaning Service (439 N Missouri St, Liberty, MO; (816) 457-5518 per Google listing) — EXCLUDED: no own website or own published materials could be verified to confirm at-home house-cleaning service; a single Google listing alone does not pass the own-materials gate.
- TotalCare Cleaning (Liberty page at gototalcarecleaning.com) — EXCLUDED: its own Liberty/Kansas City pages say it "will service" the area, ask homes to join an "opening list", and say it will reach out "when your area opens" — not a currently operating local service, and no verifiable local phone was published for Liberty.
- Emmy Cleaning — EXCLUDED for this cell: commercial/office cleaning in Liberty only, not house cleaning.
- National franchises, national call-center / lead-gen listings, storefront-only dry cleaners and laundromats in 64068 (e.g. Gene's Cleaners, Pride Cleaners), pressure-washing and carpet-only cleaners — EXCLUDED on the standing gates / category fit.

## Count
- Count: 6 businesses, 6 listings, 3 published-email leads (see -leads.json).
- Leads: White Oak Residential Kleaning LLC — alicia@workllc4u.com; Linda's Cleaning KC — LPizzato51@gmail.com; Season's Cleanings — admin@seasonscleanings.co. All copied exactly from the businesses' own websites listed above; no email was guessed.
