# Day 78 — Michigan × Detroit × ZIP 48235 × Handyman

- **Cell:** MI | Detroit | 48235 | Handyman (exact category label)
- **Date researched:** 2026-12-29 (Day 78 rotation)
- **Expansion:** None needed. Five qualifying businesses were confirmed serving 48235 / Detroit, so no adjacent-ZIP expansion was used.
- **Method:** Business's own website first, then public listings (Google Business). Mobile/on-site service (handyman travels to the customer's home) confirmed from each included business's own materials. No phone, ZIP, email, hour, price, review, or credential was invented.
- **Dedupe:** Every candidate name AND phone was checked against (a) `day78-dump-opening.json` (6,373 businesses) and (b) every file in `~/workspace/van-squad/prospecting/` via grep. All five included businesses are clear on both name and phone. Already-in-DB Detroit handymen were skipped (see Excluded).
- **service_zips rule applied:** Target ZIP 48235 plus only a business's own published service-area ZIPs. None of the five publishes a ZIP list (Ecosavvy publishes a 30-mile radius around 48235, not ZIPs), so service_zips = ["48235"] for all five.
- **Published-email rule applied:** An email is collected only when the business itself publishes it on its own website/contact page or its Google listing. Three of the five do so (see leads).

## Qualifying businesses (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Ecosavvy Handyman LLC | (313) 918-5579 | Handyman | Detroit | https://ecosavvyhandymanllc.com/ | meco@ecosavvyhandymanllc.com — published in the footer/contact block of its own site, https://ecosavvyhandymanllc.com/ | High — Own site states "Based in Detroit, MI 48235," serves Detroit and communities within about 30 miles, and prints (313) 918-5579 throughout; residential handyman repairs at customers' homes are its core service. This is its home ZIP — it was excluded from the Day 24 48219 cell only as listing-only then; its full own website now verifies it. | https://ecosavvyhandymanllc.com/ |
| Marc of All Trades | (734) 252-9161 | Handyman | Detroit | https://www.handymanmarc.us/ | None published — contact is by phone/text and a web form only | Medium — Own site prints (734) 252-9161, describes a one-person metro Detroit honey-do/handyman visit service (repairs, painting, mounting, assembly at the customer's home), and scopes its area to Oakland & Wayne County; held at Medium because the site names counties, not Detroit or 48235 specifically, and publishes no ZIP list or email. | https://www.handymanmarc.us/ |
| Apex Maintenance Group | (734) 394-9157 | Handyman | Detroit | https://www.apexmaintenance.us/ | info@apexmaintenance.us — published in the Additional Details/contact block of its own site, https://www.apexmaintenance.us/services/home-maintenance-services | High — Own site prints (734) 394-9157, has a Handyman service line (fixture, door, drywall and punch-list repairs in customers' homes), and states "Home Maintenance Services requests from Detroit, Plymouth and Royal Oak and the rest of Metro Detroit route to the same Apex team" across Wayne, Oakland & Macomb counties. | https://www.apexmaintenance.us/services/home-maintenance-services |
| Metro Exterior Superior LLC | (248) 783-6162 | Handyman | Detroit | https://exteriorsuperior.com/ | info@exteriorsuperior.com — published on its own handyman page, https://exteriorsuperior.com/handyman-services/ | High — Own handyman page says "Call or text (248) 783-6162," offers handyman/home-repair work (TV mounting, drywall patching, door adjustments, fixture swaps, punch lists) at customers' homes, and lists Detroit explicitly among the Wayne/Oakland/Macomb communities it serves. | https://exteriorsuperior.com/handyman-services/ |
| Wrench & Hammer Home Repairs | (313) 645-1500 | Handyman | Detroit | http://wnhrp.com/ | None published — no email on its Google listing | Medium — Detroit-based (5995 Eastlawn St per its Google listing, category Handyman) whose Google listing publishes (313) 645-1500, its website wnhrp.com, and its own description "We specialize in carpentry, plumbing and electrical repairs" for homes; held at Medium because its own site could not be fetched directly during research (HTTP 466), so the phone rests on its Google Business listing. | Google Business listing for Wrench & Hammer Home Repairs (phone + website + description); website http://wnhrp.com/ |

## Email leads (3)

- Ecosavvy Handyman LLC — meco@ecosavvyhandymanllc.com — source: https://ecosavvyhandymanllc.com/
- Apex Maintenance Group — info@apexmaintenance.us — source: https://www.apexmaintenance.us/services/home-maintenance-services
- Metro Exterior Superior LLC — info@exteriorsuperior.com — source: https://exteriorsuperior.com/handyman-services/

## Excluded

- **Michigan's Handyman ((248) 506-4000), Precision Handyman ((313) 918-2097), Handyman Detroit ((313) 513-1185), Detroit Handyman ((313) 241-6286)** — SKIPPED as duplicates: all four are already in the live DB (day78-dump-opening.json) from the Day 24 Detroit 48219 cell; Michigan's Handyman's DB service_zips already include 48235.
- **The Detroit Rehab Crew / handyman313.com** — EXCLUDED: only published phone is toll-free (866) 279-1133; toll-free-only numbers are excluded.
- **Guys n Green LLC (Google listing (313) 536-0402)** — EXCLUDED: its own site (guysngreenllc.com) is a generic construction site with no phone in its text and no handyman-at-home confirmation for Detroit, and a second conflicting phone (313-427-5335) appears on its SBA profile, so no single verifiable phone + mobile confirmation could be established.
- **MI Home Handyman ((248) 602-3936, Ferndale)** — EXCLUDED: its domain mihomehandyman.com is now a parked/for-sale domain listing, so no own materials confirm service.
- **Hearth & Home Handyman Services ((248) 514-7501, Royal Oak)** — EXCLUDED for this cell: its own site scopes service to Royal Oak/Birmingham/Bloomfield and surrounding areas and does not name Detroit (same basis as its Day 24 exclusion).
- **First Time Right ((313) 979-1310, 18481 Pinehurst St, Detroit 48235), Oasis Detroit ((313) 241-4340), Ervin Construction LLC ((313) 423-1773), Availability to Help Handyman ((586) 362-0071), DetroitHandyDan ((313) 315-0304, listing possibly temporarily closed), CLR Handyman & Landscaping Service ((313) 377-4540, own site previously found under construction)** — EXCLUDED: listing-only records with no own website confirming mobile handyman service.
- **Handyman Connection of Novi, Mr. Handyman locations, Ace Handyman Services locations, HandyPro** — EXCLUDED: national franchise finder/local-office pages with no local operator confirming service to Detroit 48235 specifically.

## Files

- `day-78-mi-detroit-zip48235-handyman.md` — this batch file.
- `day-78-mi-detroit-zip48235-handyman-inserts.json` — 5 businesses + 5 listings, in the exact specified shape (status "active", is_sample false, verified false, email_verified false, phone_verified false, directory-owner placeholder owner_id, standard claim-it description, one "<Name> — Handyman in Detroit" quote listing per business). No email field is written to any business record.
- `day-78-mi-detroit-zip48235-handyman-leads.json` — 3 published-email leads.

No database inserting, no js/data.js edits, and no git actions were performed by this research worker.
