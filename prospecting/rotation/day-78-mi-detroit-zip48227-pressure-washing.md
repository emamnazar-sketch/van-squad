# Day 78 — Michigan — Detroit — ZIP 48227 — Pressure washing

Cell: Michigan × Detroit × ZIP 48227 × "Pressure washing" (exact category label).

**Count: 5 qualifying businesses.** No adjacent-ZIP expansion was needed — 5 operators serving Detroit / the 48227 area were verified, each washing on-site at the customer's home or business, confirmed from the business's own materials (Detroit Power Washing from its public LinkedIn company listing, as its own site could not be fetched in this run — marked Medium). No storefront-only, national call-center, or lead-gen listing is included. Every phone is a Michigan local number on a public source; no toll-free-only business is included.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| ForEverClean Services | (313) 279-8002 | Pressure washing | Detroit | https://forevercleanservcies.netlify.app/ | None published found | High — own website fetched: header "MOBILE SERVICE · METRO DETROIT", "We come to you… From Detroit to the surrounding suburbs, we bring the service to your driveway", power washing for driveways, sidewalks, patios, garage floors and house soft wash; phone +1 313-279-8002 printed on the site | https://forevercleanservcies.netlify.app/ |
| Macomb Power Washing Solutions | (586) 284-3810 | Pressure washing | Detroit | https://www.macombpowerwashing.com/commercial/detroit/ | hello@macombpowerwashing.com — business's own website https://www.macombpowerwashing.com/commercial/detroit/ (footer contact block) | High — own Detroit page fetched: exterior washing in Detroit for storefronts, restaurants and loft buildings, sidewalks, brick, patios, dumpster areas and parking decks; "The trucks carry their own water and hot-water equipment, so no spigot is needed"; phone and email printed on the page | https://www.macombpowerwashing.com/commercial/detroit/ |
| Detroit Power Washing | (313) 454-4085 | Pressure washing | Detroit | https://www.detroitpowerwashing.com | None published found | Medium — public LinkedIn company listing: headquarters Detroit, MI 48221, "Metro Detroit's best provider of on-site mobile truck washing services and commercial power washing", service area all of southeast Michigan, phone (313) 454-4085 and website printed on the listing; own website could not be fetched in this run, hence Medium | https://www.linkedin.com/company/detroit-power-washing |
| Wash'Em'Up Pressure Washing | (248) 508-5708 | Pressure washing | Detroit | https://washemuppressurewashing.com/ | washemup177@gmail.com — business's own website https://washemuppressurewashing.com/ (footer: email + "Call or Text (248) 508-5708") | Medium — own website fetched: pressure/soft washing of houses, concrete, decks and fences at homes across Wayne County; its service-area list includes Redford, MI — the community immediately bordering 48227 — plus Livonia, Westland and Canton, but Detroit itself is not named in the list, hence Medium | https://washemuppressurewashing.com/ |
| Mobile Pressure Wash | (248) 961-0800 | Pressure washing | Detroit | https://www.ptpowerwashing.com/ | None published found (the site's "email us" link address was not readable in fetched text, so no address was guessed) | Medium — own website fetched (PT Power Washing): "Mobile Pressure Wash has been growing and expanding its pressure washing services throughout Michigan", cleaning "your house, business, deck, driveway", in operation since 1999, phone 248-961-0800 and Waterford, MI 48329 printed on the site; a public listing for the business states it serves Wayne County (which includes Detroit), but no Detroit-specific page was fetched, hence Medium | https://www.ptpowerwashing.com/ |

## Service ZIPs

All businesses: service_zips = ["48227"] only. None of the included businesses publishes a service-ZIP list (they publish city/county names or no list), and no stated ZIPs were invented.

## Email leads

2 published addresses, recorded in the matching -leads.json only; never on the profiles:

- Macomb Power Washing Solutions — hello@macombpowerwashing.com — source: https://www.macombpowerwashing.com/commercial/detroit/ (business's own website contact block).
- Wash'Em'Up Pressure Washing — washemup177@gmail.com — source: https://washemuppressurewashing.com/ (business's own website footer).
- No other included business publishes a readable email on its own website or public listing in the sources checked.

## Excluded / dedupe notes

- **Crystal Clean Power Washing — (586) 883-2873 — DEDUPE SKIP:** already in the live DB dump (day78-dump-opening.json) and already included in the Day-24 Detroit ZIP 48228 pressure-washing cell; same name + same phone = skip.
- **Eco-Clean Power Washing Solutions LLC, Perfect Power Wash, Wash On Wheels, Inc., Pro Tek Power Washing — DEDUPE SKIP:** all already included in the Day-24 Detroit ZIP 48228 cell / live DB.
- **Reliance Pressure Washing — (734) 883-0972 — EXCLUDED:** commercial & multi-family only on its own site; its own town list names Canton, Westland, Livonia, Plymouth, Northville and Wayne — Detroit is not named (same exclusion as Day-24).
- **Metro Exterior Superior LLC — EXCLUDED:** serves Detroit on its own site and publishes info@exteriorsuperior.com, but its printed phone on the fetched page is garbled/unverifiable ("123) 120-16869"), so no verifiable public phone could be recorded.
- **Redline / Hydro Softwash / The Wash Squad (Detroit pages) — EXCLUDED:** lead-gen booking networks, toll-free (877) 358-5047 only, no identifiable local operator.
- **Slyde N Wash — EXCLUDED:** marketplace/provider-network model for Detroit, no direct local phone for a Detroit operator verified.
- **Applied Pressure LLC (Detroit listing) — EXCLUDED:** shares the 511 Beaubien St, Detroit address with Crystal Clean and no distinct verifiable phone/own website for a Detroit operator could be confirmed (the appliedpressure.org business is in Ocala, FL).
- **Perfect Power Wash / Eco-Clean** also appear above as dedupe skips, not new inclusions.
- Dedupe: every included name AND phone was checked against day78-dump-opening.json and `grep -r` over ~/workspace/van-squad/prospecting/ — no matches for any of the 5 included businesses (name hits for "Mobile Pressure Wash" in other-state files are generic phrases with different phones/businesses).
- No phones, ZIPs, hours, prices, reviews, credentials, or emails were invented.

## Files

- day-78-mi-detroit-zip48227-pressure-washing.md (this file)
- day-78-mi-detroit-zip48227-pressure-washing-inserts.json — 5 businesses + 5 listings, validated with python3 -m json.tool
- day-78-mi-detroit-zip48227-pressure-washing-leads.json — 2 leads, validated with python3 -m json.tool
