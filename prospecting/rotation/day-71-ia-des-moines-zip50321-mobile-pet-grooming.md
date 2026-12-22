# Day 71 — Iowa / Des Moines / ZIP 50321 / Mobile pet grooming

Date: 2026-12-22
Status: PREPARED NOT INSERTED
Cell: IA | Des Moines | 50321 | Mobile pet grooming (Rotation 2)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Barks & Wags Mobile Grooming | (515) 631-2948 | Mobile pet grooming | Des Moines | http://barksandwagsmobilegrooming.com/ | barksandwags@hotmail.com — published on its own website homepage http://barksandwagsmobilegrooming.com/ | High — own site: local owner-operated (Amanda Jones, est. 2011) "award winning mobile grooming services", booking text number 5156312948 on its own homepage, and its own published service-area list includes Des Moines by name ("Greater Des Moines Metro: Altoona, Ankeny, Bondurant, Pleasant Hill, Des Moines, West Des Moines, Johnston, Colfax, Mitchelville, Baxter, Rhodes, Runnells, Polk City & More!") | Own website http://barksandwagsmobilegrooming.com/ (home + FAQs pages; Google listing corroborates phone +1 515-631-2948) |
| Denise's Doggie Do's Mobile Pet Grooming | (515) 864-8501 | Mobile pet grooming | Des Moines | https://www.iowamobilepetgrooming.com/ | contact@iowamobilepetgrooming.com — published on its own website homepage https://www.iowamobilepetgrooming.com/ ("Call 515-864-8501 to book an appointment or email me at: contact@iowamobilepetgrooming.com") | High — own site confirms mobile in body text ("two state-of-the-art mobile pet grooming salons", services "done in the convenience of your home", "pulls into your driveway"), phone and email on its own homepage, and its own published service-area list includes Des Moines by name (Ankeny, Johnston, Beaverdale, Urbandale, Des Moines, West Des Moines, Clive, Waukee, Grimes, Polk City, Altoona) | Own website https://www.iowamobilepetgrooming.com/ |

## ZIP note
Target ZIP 50321 yielded 2 qualifying NEW businesses — below 3, so the cell was expanded to adjacent Des Moines ZIPs (50315, 50317, 50310, 50311, same city) and re-swept. The expansion surfaces the same Des Moines-metro mobile operators only: both qualifying businesses serve Des Moines citywide by name (neither publishes ZIP-level service areas, so service_zips carries only the target ZIP 50321 — no ZIPs were inferred or invented), and every other Des Moines-serving mobile groomer is either already in the directory (see Dedupe) or excluded below. The count was not padded.

Note on Denise's Doggie Do's: this business was excluded in the Day 17 Clive cell because at that time no own website could be verified and only an aggregator phone existed. That blocker is now cleared — its own website (iowamobilepetgrooming.com) was fetched in full for this cell and publishes its own phone (515) 864-8501 (different from the aggregator numbers 515-289-4469 / 515-661-2969, which were NOT used), its own email, and Des Moines in its service-area list.

## Dedupe
- Checked by name AND phone against every file in ~/workspace/van-squad/prospecting/ AND ~/workspace/van-squad/prospecting/rotation/day71-dump-opening.json (live DB dump, 5,929 businesses):
  - Barks & Wags Mobile Grooming / (515) 631-2948: no match anywhere.
  - Denise's Doggie Do's Mobile Pet Grooming / (515) 864-8501: name appears only as an exclusion note in the Day 17 Clive batch (never inserted); the own-site phone 864-8501 appears nowhere. Not a duplicate.
- SKIPPED AS DUPLICATES (they serve the Des Moines metro, but are already in the directory from Day 17 West Des Moines / Clive cells — same name/phone = skip):
  - Brush & Bubbles Mobile Dog Grooming — (515) 390-9411 — already seeded; its own route table does not list 50321 in any case.
  - Groombar West Des Moines — (515) 316-6838 — already seeded.
  - Zoomin Groomin Central Iowa — (515) 454-5456 — already seeded.
  - The House That Ruth Built Mobile Pet Grooming — (515) 777-4844 — already seeded (Day 17 Clive); its own site does not name Des Moines in its service cities.

## Excluded
- Puppers Mobile Grooming — own website (https://puppersgroomingia.com/, fetched in full) confirms mobile service ("bring the salon straight to your doorstep", mobile spa in your driveway) and Des Moines in its service area, BUT it publishes NO phone and NO email anywhere on its own site; the (515) 603-2947 number appears only on the third-party aggregator dogdog.org. Excluded: no verifiable phone on an own/public business source (same ruling as Day 17).
- FuzzBuzz Grooming — mobile groomer serving Des Moines per themobiledog.com (sourced to a Facebook page); no own website and no verifiable public phone could be found. Excluded: no verifiable public phone.
- Top Dawg Mobile Grooming — Facebook-only presence for West Des Moines per themobiledog.com; no own website and no verifiable local phone found. Excluded: no verifiable public phone.
- Paw Nail Trimz — (515) 604-7387, Des Moines — genuinely mobile/in-home, but its own site limits services to nail trims, ear cleaning and medication administration; no bathing or haircut/full grooming, so it is not a pet grooming business in this category. Excluded (same ruling as Day 17).
- Waggin' Wheels Mobile Grooming (Iowa) — based in Cedar Rapids per themobiledog.com, serving Cedar Rapids / Springville / Anamosa; no Des Moines service and no verifiable local phone. Excluded.
- Woofie's / Furry Land Mobile Grooming / Aussie Pet Mobile / Hydrodog — no Des Moines, IA location with a local published phone found; only national/franchise pages and out-of-state locations. Excluded: national lead-gen / no local operator.
- Storefront salons in/near 50321 with NO mobile service (all excluded): Pet Supplies Plus grooming (4211 Fleur Dr, Des Moines 50321), PetSmart / Petco grooming salons, Doggone Dapper (salon at Downtown Doggy Daycare, 724 Scott Ave), Grooming by Victoria (505 Euclid Ave), Fur Canvas LLC (1575 E Euclid Ave), Glamorous Furs Paws and Spa, Animals Inc. LLC, Clean & Breezy (Johnston salon).

## Count
Qualifying businesses prepared: 2 (Barks & Wags Mobile Grooming; Denise's Doggie Do's Mobile Pet Grooming)
Published email leads collected: 2 (barksandwags@hotmail.com; contact@iowamobilepetgrooming.com — both from the businesses' own websites)
Files: day-71-ia-des-moines-zip50321-mobile-pet-grooming.md, -inserts.json (2 businesses + 2 listings), -leads.json (2 entries)
Shortfall note: 2 qualifying — territory ran thin after dedupe. Des Moines' verified mobile groomers are dominated by the four operators already seeded on Day 17; the remaining candidates failed the own-source phone gate.
