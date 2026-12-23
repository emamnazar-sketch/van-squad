# Rotation Day 72 — Missouri: St. Joseph × House cleaning × ZIP 64506

- Researched: 2026-12-23 (nightly rotation, Day 72, Missouri)
- Cell note: ZIP 64506 is north St. Joseph (Karnes Rd / N Belt Hwy corridor). House cleaning is done inside the customer's home by definition, so on-site service is the business model itself. St. Joseph is a thin market for general house cleaning: the local supply is dominated by one national franchise, carpet/upholstery specialists, restoration firms, commercial janitorial, and dry cleaners.
- ZIP / expansion note: Fewer than 3 qualifying businesses were found in 64506 itself, so the cell was expanded to adjacent St. Joseph ZIPs (64504, 64503, 64501) as instructed. Even after expansion, only ONE general house-cleaning business passed all gates. The one qualifying business is addressed in adjacent 64504 and its own site states it serves Saint Joseph generally within about 20 miles, which includes 64506. The count is reported honestly and was NOT padded with carpet specialists or the national franchise (see Excluded).
- Sources: each business's own website first, then public listings (Google Business). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers were taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Russell in a Hussell, LLC | (816) 273-8838 | House cleaning | St. Joseph | http://rnh-llc.com/ | russellinahussell@gmail.com — http://rnh-llc.com/ (business's own website, Additional Details / Get in touch blocks) | High — own site: locally owned (explicitly "not a franchise or a national booking app"), licensed/bonded/insured home cleaning in customers' homes since 2016, phone and email printed on the site, based at 6403 King Hill Ave, Saint Joseph, MO 64504 and serving Saint Joseph within ~20 miles, which includes 64506 | Business's own website | No name or phone match in any prior prospecting file or in day72-dump-opening.json (5,985 rows) — checked by exact name and digit-normalized phone grep |

## Dedupe
- Every name and phone in this batch was grepped against ALL files in ~/workspace/van-squad/prospecting/ AND ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows).
- "Russell in a Hussell" / (816) 273-8838: no hits anywhere — not a duplicate.
- Near-names checked and NOT duplicates: the many "Merry Maids of <other city>" rows in the dump are different franchise locations in other states/cities with different phones; none is a St. Joseph location, and the St. Joseph Merry Maids was excluded on the franchise gate in any case (below).

## Excluded (checked, did not pass the gates)
- Merry Maids of St. Joseph (1006 Pacific St, St. Joseph, MO 64503; own location page gives 816-396-7513, listings give (816) 722-2637) — EXCLUDED: national franchise. Consistent with the Day 70 St. Cloud precedent, which excluded Merry Maids of St. Cloud on the same ground (national cleaning franchises excluded for consistency). Its two conflicting public phones are an additional caution.
- The Cleaning Connection (4214 Karnes Rd, St. Joseph, MO 64506 — in the target ZIP; (816) 232-4121 on its own site) — EXCLUDED on category fit: its own website describes carpet & upholstery cleaning and water restoration only, not general house cleaning. Prior House cleaning cells consistently exclude carpet specialists on this ground (Seattle Day 3, Boise Day 4, Billings Day 5, Casper Day 6, and others).
- Musser's Cleaning and Restoration Services (3605 S 40th Terrace, St. Joseph, MO 64503; (816) 233-2392 and musserscleaning@gmail.com on its own site) — EXCLUDED on category fit: its own website describes carpet cleaning, air-duct cleaning, and restoration only, not general house cleaning (same precedent as above).
- EnteX Cleaning and Restoration (4317 Easton Rd, St. Joseph, MO 64503; (816) 233-5557 and Support@entexcleaning.com on its own site) — EXCLUDED on category fit: its own website describes carpet/upholstery cleaning, dryer-vent cleaning, and water restoration only, not general house cleaning (same precedent as above).
- Superior Professional Window Cleaning (5902 N Belt Hwy, St. Joseph; (816) 261-4100) — EXCLUDED on category fit: window-cleaning specialist on its own materials; a listing's mention of house cleaning could not be confirmed as a core service from its own materials.
- I-SHINE Executive Office Cleaning (St. Joseph; (816) 778-1444), Merten Janitorial Services (St. Joseph; (573) 489-3087), Hillyard (201 Jules St; (816) 232-7380), BOSS Better Operation Supply Services (5810 Corporate Dr; (816) 232-4100), Syr Clean (5810 Corporate Dr; (816) 233-3618) — EXCLUDED: commercial janitorial / office cleaning / cleaning-products supply, not residential house cleaning.
- East Hills Cleaners (3603 Faraon St; (816) 364-6141) and Modern Cleaners (2510 Frederick Ave; (816) 279-1461) — EXCLUDED: storefront dry cleaners / laundromats, not house cleaning.
- Advanced Cleaning Systems (5906 N Belt Hwy; (816) 294-9047 per listing) — EXCLUDED: no own website or own materials could be verified, so at-home house-cleaning service could not be confirmed from the business's own materials.
- Mold Remediation St Joseph Solutions (724 Felix St; (816) 300-9319) and Fonseca Pressure Pros (St. Joseph; (816) 385-7552) — EXCLUDED on category: mold remediation / pressure washing, not house cleaning. Homeaglow / Angi-style national lead-gen listings with no named local operator — EXCLUDED on the standing gates.

## ZIP note
- Target ZIP 64506 is in the qualifying business's service_zips. One additional ZIP is used, evidenced above: 64504 (Russell in a Hussell, LLC's own published address, 6403 King Hill Ave, Saint Joseph, MO 64504, on its own website).
- Count: 1 business, 1 listing, 1 published-email lead (see -leads.json). **This cell yields fewer than 3 qualifying businesses even after expansion to adjacent St. Joseph ZIPs — reported honestly, not padded.** St. Joseph's general house-cleaning supply is one local independent plus one national franchise; everything else local is carpet/restoration/janitorial/dry-cleaning.
