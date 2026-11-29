# Day 48 — DE | Newark | ZIP 19713 | Handyman

Cell: State=DE, City=Newark, ZIP=19713, Category="Handyman" (exact label verified in ~/workspace/van-squad/js/data.js). Newark, DELAWARE — not Newark, NJ.

Expansion note: ZIP 19713 itself yielded 2 qualifying businesses with own-site confirmation (Swift Services Pro, whose own site is titled "Newark, DE 19713", and Testa's, whose own site carries a dedicated "Handyman Services Newark DE" page). To reach ≥3, the cell expanded to adjacent Newark, DE ZIP 19711 (Handyman Mark, 213 Mulberry Rd, Newark, DE 19711) and to a New Castle County handyman operator serving the Newark area (T & I Handyman Plus), as noted per business below. No business stated specific service-area ZIP codes on its own materials, so service_zips is ["19713"] (target ZIP only) for every business.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Swift Services Pro | (302) 216-9793 | Handyman | Newark | https://swiftservicespro.com/ | None usable — own contact page shows a masked "[email protected]" link only, so no address was recorded | High — own site is titled "Swift Services Pro - Custom Furniture - Newark, DE 19713", has a dedicated Handyman service, states "FULLY EQUIPPED ON-SITE SERVICE" for residential properties, lists Newark, DE as its service area, and publishes this phone on its own site and contact page | Own website (home + contact pages) | No name/phone match in day-48-dedupe-baseline.json (incl. Wave-1 Delaware inserts) or grep of ~/workspace/van-squad/prospecting/ |
| Testa's Handyman & Construction | (302) 267-3738 | Handyman | Newark | https://testasconstruction.com/ | None published found | High — own site carries a dedicated "Handyman Services Newark DE" page: small repairs to remodels at homeowners' homes across New Castle County, owner Gennaro Testa on every job personally/on-site, and publishes this phone on that page | Own website | No name/phone match in baseline or prospecting grep |
| Handyman Mark | (302) 454-1170 | Handyman | Newark | http://www.handymanmarks.com/ | None published found | Medium — own site confirms a family-run business based in Newark, Delaware serving residential customers in Northern Delaware ("everything from foundation to roof", carpentry/plumbing/electrical repairs at customers' homes, founded in Newark, DE in 2007 per its listing description); the phone was not in the fetched own-site text, so it is taken from its own Google/Birdeye listings (213 Mulberry Rd, Newark, DE 19711), hence Medium. Adjacent-ZIP expansion (19711) | Own website; Google listing + Birdeye listing (phone/address) | No name/phone match in baseline or prospecting grep |
| T & I Handyman Plus | (302) 690-1930 | Handyman | Newark | https://www.tihandymanplus.com/ | build@tihandymanplus.com — https://www.tihandymanplus.com/ (own site) | Medium — own (Google Sites) website publishes its name, this phone and this email, and its own Google listing's primary category is Handyman / Local Service in New Castle County, DE; own site is a thin "new website" placeholder with no service-detail text, so on-site home work rests on the listing category, hence Medium. County-level operator serving the Newark area | Own website; Google listing | No name/phone match in baseline or prospecting grep |

## Excluded

- HandyManLand ((302) 535-3139, handymanland.pro) — DEDUPE SKIP: name and phone both match the updated day-48 dedupe baseline — already inserted in Wave 1 (Day 48 Wilmington 19805 Handyman cell). Not re-added.
- Clineff's Clean Outs ((302) 438-0621, clineffscleanouts.com, 629 W Chestnut Hill Rd, Newark, DE 19713) — EXCLUDED: its own website returned HTTP 404 in this run, so handyman work at customers' homes could not be confirmed from the business's own materials; only its Google listing description (estate clearing, junk removal, painting, yard work and handyman services) remains.
- Expert Handyman and General Contractor / iFixHouse ((609) 213-3506, ifixhouse.com, Newark, DE listing) — EXCLUDED: its own website is now a home-repair information/advice site that states "We are not contractors" and "Nobody pays us to send you their way" — not an operating handyman business; phone is also a New Jersey (609) number.
- Punch List Pros ((302) 577-0904 on its Google listing / (866) 760-3007 on punchlistpros.com) — EXCLUDED: national platform/franchise-style operator — its own .com site publishes only a toll-free (866) number and nationwide service content with no local Newark operator identity; the local .net site had no readable content in this run.
- Shockwave Services llc ((302) 440-3522, shockwaveservicesllc.com, Newark, DE) — EXCLUDED: its own website covers landscaping, electrical, snow removal and home security/entertainment only — handyman work at homes is not confirmed from its own materials (Handyman appears only as a secondary listing category).
- Ferris Home Improvements ((302) 998-4500, ferrishomeimprovements.com, Newark, DE) — EXCLUDED: storefront/showroom home-improvement contractor specialising in roofing, windows, siding, kitchens and baths; no handyman service is offered on its own site.
- Advance Inc ((302) 324-8890, advancemyhome.com, Newark, DE) — EXCLUDED: roofing/windows home-improvement contractor; no handyman service confirmed from its own materials.
- Mr. Handyman / Ace Handyman Services and Thumbtack/Angi/HomeAdvisor listings — EXCLUDED per rules: national franchises and lead-gen platforms with no local operator identity.

## Leads summary

1 published business email collected:
- T & I Handyman Plus — build@tihandymanplus.com (own website, https://www.tihandymanplus.com/)

No emails were guessed. Swift Services Pro's own contact page shows only a masked "[email protected]" link, so no address was recorded for it; Handyman Mark and Testa's Handyman & Construction publish no email on the sources checked.

## Counts

- Businesses found and included: 4 (2 High, 2 Medium confidence)
- Listings in inserts file: 4
- Email leads: 1
- Duplicates skipped: 1 (HandyManLand — Wave-1 insert, name + phone match)
- ZIP expansion: yes — 19713 yielded 2 own-site-confirmed businesses; expanded to adjacent Newark ZIP 19711 (Handyman Mark) and a New Castle County operator serving Newark (T & I Handyman Plus), noted above
- service_zips for all businesses: ["19713"] only — no other ZIPs were stated by the businesses as their own service-area ZIPs in the sources checked (service areas were named by city/county, not ZIP)
