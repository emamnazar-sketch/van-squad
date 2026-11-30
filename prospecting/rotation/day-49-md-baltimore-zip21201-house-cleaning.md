# Day 49 — Maryland, Baltimore, ZIP 21201 — House cleaning

Cell: MD × Baltimore × 21201 × "House cleaning" (exact label verified in js/data.js).
Note on ZIPs: several qualifying Baltimore house-cleaning operators are based in adjacent Baltimore ZIPs (21202, 21217, 21224, 21230) and serve 21201 homes in-home; they are included with service_zips anchored on the target ZIP 21201, as the cell otherwise yields fewer than 3 strictly-21201-based operators with a verifiable own website + phone. Each such business is noted below.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Baltimore HCS Home Cleaning Services | (443) 759-5009 | House cleaning | Baltimore | https://baltimorehcs.com/ | info@baltimorehcs.com — https://baltimorehcs.com/privacy-policy | High — own site confirms house cleaning in Baltimore homes (downtown/high-rises included), phone and email published on own site; HQ 190 W Ostend St, Baltimore 21230 (adjacent ZIP) | https://baltimorehcs.com/ | No name/phone match in day-49 dedupe baseline or prospecting files |
| Maids 2 Mop DMV | (301) 615-2590 | House cleaning | Baltimore | https://www.maids2mopdmv.com/md/house-cleaning-baltimore/ | None recorded — email on own site is Cloudflare-obfuscated and unreadable; not guessed | Medium — dedicated Baltimore house-cleaning page with local team and Baltimore-specific detail, phone on own page; regional DMV operator, listed address 400 E Pratt St, Baltimore (21202, adjacent ZIP) | https://www.maids2mopdmv.com/md/house-cleaning-baltimore/ | No name/phone match in baseline or prospecting files |
| Majestic Maids | (443) 453-8283 | House cleaning | Baltimore | http://www.majesticmaidsmd.com/ | None found published | Medium — own site confirms house cleaning for Baltimore homes and lists 1815 Bolton St, Baltimore 21217 (adjacent ZIP); phone matches Google listing and own-site footer, though own site also shows a second number (443-399-3991) | http://www.majesticmaidsmd.com/ | No name/phone match in baseline or prospecting files |
| CMGLux Services, LLC | (410) 571-4810 | House cleaning | Baltimore | https://cmgluxservices.com/ | None found published | Medium — own site lists Residential Cleaning and the phone used here; Google listing places it in Baltimore with a different number (443-415-2941), so the own-site number was preferred | https://cmgluxservices.com/ | No name/phone match in baseline or prospecting files |
| Glow cleaning DMV | (443) 388-7754 | House cleaning | Baltimore | http://www.glowcleaningdmv.com/ | None found published | Medium — own site confirms residential/Airbnb cleaning at homes; phone and 301 N Charles St, Baltimore 21201 address from its Google listing (phone not visible on fetched homepage) | http://www.glowcleaningdmv.com/ | No name/phone match in baseline or prospecting files |
| House Cleaning Baltimore MD | (410) 216-0182 | House cleaning | Baltimore | https://housecleaningbaltimoremd.com/maid-service/ | housecleaningbaltimoremd@gmail.com — https://housecleaningbaltimoremd.com/maid-service/ | High — own site confirms maid/house cleaning in Baltimore homes, phone and email published on own site; based 2803 Fait Ave, Baltimore 21224 (adjacent ZIP) | https://housecleaningbaltimoremd.com/maid-service/ | No name/phone match in baseline or prospecting files |
| Lulu's Cleaning Service | (240) 203-4322 | House cleaning | Baltimore | https://luluscleaningserviceinc.com/ | luluscleaningservice4@gmail.com — https://luluscleaningserviceinc.com/ | High — own site confirms house cleaning, locally owned and owner-run in Baltimore (not a call center), phone and email on own site | https://luluscleaningserviceinc.com/ | No name/phone match in baseline or prospecting files |
| Worry Gone Cleaning | (410) 397-7790 | House cleaning | Baltimore | https://www.worrygonecleaning.com/contact | info@worrygonecleaning.com — https://www.worrygonecleaning.com/contact | High — own site describes it as Baltimore residential cleaning serving city neighborhoods incl. Mount Vernon/Federal Hill, phone and email on own contact page | https://www.worrygonecleaning.com/contact | No name/phone match in baseline or prospecting files |

## Exclusions
- Imagine Maids of Baltimore — excluded: multi-city cleaning network (imaginemaids.com operates in many US cities with a national 1-833 number); local 21201 listing phone could not be tied to a local operator's own site — lead-gen/network risk.
- D and T Cleaning Service — excluded: own site positions it as commercial janitorial (Timonium-based); house cleaning not confirmed from its own materials.
- The Cleaning Solution Group — excluded: own website does not confirm house/residential cleaning (near-empty site).
- Sanitize 4 Serenity — excluded: specialty carpet/duct/mattress sanitizing, not house cleaning.
- Maid for Kings Cleaning Service — excluded: only phone found is an out-of-state (520) number; local operator not verifiable.
- Youngs Cleaners and Tailors / Urban Hanger — excluded: dry-cleaning storefronts, not house cleaning.
- Mop Master Crew LLC — excluded: no verifiable website and house cleaning not confirmed from its own materials.

## Counts
- Qualifying businesses: 8
- Published email leads: 4 (see -leads.json)
- Inserted: none (research only, per brief)
