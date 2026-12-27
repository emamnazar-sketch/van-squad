# Day 76 — Illinois × Chicago × ZIP 60642 × Handyman

Researched 2026-12-27, Day 76
Cell: Illinois | Chicago | ZIP 60642 | Handyman
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| A Chicago Handyman | (773) 891-6737 | Handyman | Chicago | https://www.achicagohandyman.com/ | info@achicagohandyman.com — https://www.achicagohandyman.com/ (site displays "info@Achicagohandyman.com") | High — own site prints 773-891-6737, its email, and "Licensed & Insured" with its Chicago address 660 W. Lake St., STE 350, Chicago, IL 60661; Google listing describes it as "Home Repair & Remodeling" — work performed at customers' homes | Business's own website https://www.achicagohandyman.com/ ; Google listing: 660 W Lake St Ste 350, Chicago, same phone |
| Denis Handyman | (312) 667-8649 | Handyman | Chicago | https://localhandymanchicago.com/ | None published found | High — own site prints (312) 667-8649 and its Chicago address 1516 W Fullerton Ave, Chicago, IL 60614, and describes in-home work in detail: painting/drywall, TV mounting, furniture assembly, door repairs, tile, minor plumbing and electrical, with floors/furniture protected in the customer's home | Business's own website https://localhandymanchicago.com/ |
| David Home Repairs | (773) 584-5550 | Handyman | Chicago | http://www.davidhomerepairs.com/ | None published found | Medium — Google listing at 1960 N Lincoln Park W, Chicago, as Handyman / Plumbing Service / Carpenter with local 773 phone (773) 584-5550 and its own website on the listing; a handyman ranking for West Town (which includes 60642) lists it as "In West Town"; its own site returned no extractable text in this run, so on-site confirmation rests on the listings rather than the site's own text | Google Business listing: 1960 N Lincoln Park W, Chicago, website http://www.davidhomerepairs.com/ ; DIRT Finds handyman listing, same phone |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *-inserts.json (formatted phone forms) AND against /tmp/day76-opening.json (live DB opening dump, 6,241 businesses). The three included businesses and their phones do not appear in any prior inserts file or in the opening dump.
- Denis Handyman note: a different business named "Denis Handyman Service" in Citrus Heights, CA, phone (916) 719-5295, was inserted on Day 52 — different exact name, different phone, different state; not a duplicate under the same-name-or-same-phone rule, noted here for transparency.
- SKIPPED as duplicates (already in the live DB, verified in /tmp/day76-opening.json) — Chicago Handyman, (773) 982-5500, inserted Day 22 for ZIP 60618 (its own address, 1500 N Halsted Ave, Chicago, IL 60642, is in this cell's ZIP, but same name + same phone = skip; its lead info@chicagohandyman.net was already collected Day 22 and is not re-listed); Fix It People, (312) 898-9300, inserted Day 22 for Cicero ZIP 60804 (its service-area page names Noble Square and Ukrainian Village, but it is already in the directory); Chicago Handy, (773) 503-0500, and Master Handymen, (847) 287-0449, both inserted Day 22 for ZIP 60618.
- Excluded — HandiCo, (773) 862-6363: excluded on Day 22 for a phone conflict on its own website, which publishes both 773-862-6363 and 312-725-6635; re-verified this run — its own site still shows both numbers, so the exclusion stands.
- Excluded — Big City Home Repair LLC, (708) 937-2579: excluded on Day 22 for a phone conflict; re-verified this run — its own site still shows both 708.937.2579 and 312.714.5244, so no single phone is trustworthy.
- Excluded — Handyman Ford, (872) 282-6444: its own site's contact section and Google listing show (872) 282-6444, but the site's footer/structured data shows a different number, (872) 204-1427 — phone conflict, excluded under the same standard applied to HandiCo and Big City.
- Excluded — Genuine Handyman Services, (650) 495-0132: Chicago listing address but a non-local 650 (California) phone — no local corroboration.
- Excluded — Fixer (fixer.com): a booking platform / lead-gen marketplace, not a single local operator; its only phone is toll-free (888) 413-3313 — toll-free-only and lead-gen, both excluded by the brief.
- No toll-free-only numbers were used; every included phone is a local 312/773 number found on a public source, preferring the business's own site where one exists.

## ZIP note

- No expansion to an adjacent ZIP was needed: the cell yielded 3 qualifying, non-duplicate businesses. All three are Chicago-based operators whose own materials/listings cover Chicago including the West Town / 60642 area (A Chicago Handyman is based in adjacent 60661, Denis Handyman in adjacent 60614, David Home Repairs is listed as "In West Town").
- service_zips in the inserts file is ["60642"] for every business: no included business published a specific list of service-area ZIPs on its own materials, so no ZIPs were invented beyond the target ZIP.
- Published emails: only A Chicago Handyman publishes a business email (on its own site), so the leads file contains 1 entry.
