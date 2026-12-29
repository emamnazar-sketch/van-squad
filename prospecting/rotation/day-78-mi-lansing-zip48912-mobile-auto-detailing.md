# Day 78 — Michigan, Lansing, ZIP 48912, Mobile auto detailing

Cell: MI | Lansing | 48912 | Mobile auto detailing (exact label)
Date: 2026-12-29 (Day 78 run)
Status: PREPARED, NOT INSERTED — coordinator inserts centrally.
Expansion: None needed — 5 qualifying businesses found. No adjacent-ZIP expansion. After Hours explicitly publishes Lansing ZIP coverage including 48912; the others confirm Lansing / Greater Lansing mobile service on their own materials and are assigned the target ZIP only, except After Hours whose own stated ZIP list is carried in full.
Dedupe: Every candidate name AND phone checked against (a) day78-dump-opening.json (6,373 businesses) and (b) `grep -r` across all of ~/workspace/van-squad/prospecting/ including day-78 files. No name or phone match in the dump or in any prior inserts/leads file for the 5 businesses below. Bless Hands Car Detailing appears only as an *excluded-candidate note* in the Day-14 Houston cell (excluded there for no phone on its own site in that market) — never inserted, so not a duplicate; here its Lansing Google listing phone is verifiable, hence Medium.
Phone rule: All phones are Michigan local numbers — four (517) Lansing-area numbers and one (989) Michigan number (AO Auto Solutions, printed on its own site); none is toll-free-only.

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Chapin Detailing | (517) 599-9076 | Mobile auto detailing | Lansing | https://chapindetailing.com/ | — none published on own site checked (site says "Email Us!" with no address in fetched text) | High — own site: "Premium Mobile Detailing Servicing the Greater Lansing Area", "fully mobile operation—we bring … straight to your driveway or garage", "call 517-599-9076 or 517-388-4620" (first number used) | https://chapindetailing.com/ |
| After Hours Car Detailing | (517) 231-9272 | Mobile auto detailing | Lansing | https://afterhourscardetailing.com/exterior-detailing/lansing | — none usable: own contact page shows only a Cloudflare-protected "[email protected]", address not decoded/guessed, so no lead recorded | High — own Lansing page: mobile detailing company, "we detail at your home, office, or wherever your car is", own water/power, "covering 48910, 48911, 48912, 48915, and 48933"; phone (517) 231-9272 on its own contact page | https://afterhourscardetailing.com/exterior-detailing/lansing ; https://afterhourscardetailing.com/contact |
| Fanatical Detail | (517) 648-6425 | Mobile auto detailing | Lansing | https://fanaticaldetail.com | — none on own site checked (fanatical.detail@gmail.com appears only in a third-party press release, not on its own site, so not recorded as a lead) | High — own contact page: "Contact Fanatical Detail Lansing, MI", "Our mobile detailing service brings … directly to your doorstep, whether you're at work or at home", phone 517-648-6425 / +1 (517) 648-6425 printed on the site | https://fanaticaldetail.com/contact-us/ |
| Bless Hands Car Detailing | (517) 303-8134 | Mobile auto detailing | Lansing | https://www.blesshands2020.com/ | — none found on own site | Medium — own site (search crawl): "Mobile detailing for Houston Metro and Lansing service areas", "Convenient mobile detailing for customers in Lansing"; Lansing Google listing gives address in Lansing, MI and phone (517) 303-8134; graded Medium because its own site was firewall-blocked for direct fetch and the phone is from its Google listing, not its own site | https://www.blesshands2020.com/ (own site, via search crawl); Google Business listing (phone/address) |
| AO Auto Solutions | (989) 488-6773 | Mobile auto detailing | Lansing | https://aoautosolutions.com/ | ejbrodberg@gmail.com — https://aoautosolutions.com/ | Medium — own site: "fully mobile auto detailing company … We bring … directly to you — at your home, office", service-area list includes Lansing, MI and "50-mile radius from Owosso, MI — including Lansing"; phone (989) 488-6773 and email on its own site; graded Medium because it is Owosso-based, Lansing is a served city rather than its home city | https://aoautosolutions.com/ |

## Email leads
1 lead — see day-78-mi-lansing-zip48912-mobile-auto-detailing-leads.json:
- AO Auto Solutions — ejbrodberg@gmail.com — https://aoautosolutions.com/

## Excluded / skipped
- Revive Mobile Auto Detailing (East Lansing, (517) 624-7882 per listing) — excluded: listing marked "Possibly Temporarily Closed", mobile confirmation from own materials not established.
- Mobile Hygienics LLC (DeWitt, (517) 980-1127 per Google listing) — excluded for this cell: own Wix site says "We come to you!" but publishes no phone in fetched text and does not explicitly confirm Lansing service; cell reached 5 stronger verified operators without it.
- Double Sharp Detailing LLC (Lansing, (517) 899-9197), Spot-Less, Kwik Car Wash & Express Detailing, Lansing Detail, Lansing Car Wash, 3D Auto Care — excluded: storefront/shop-based detailing or car wash in their own materials, mobile/on-site service not confirmed.
- Twoeagles Auto Spa, Wash N Go, Stars Auto Detailing, Buff N Shine — excluded: social/listing-only presence, no verifiable own website confirming mobile service (and conflicting phones in Twoeagles' case).
- AllFourCorners (Lansing) — excluded: directory aggregator (cardetailfinder) describes it as mobile, but no own website or verifiable public phone found.

## Files
- day-78-mi-lansing-zip48912-mobile-auto-detailing.md (this file)
- day-78-mi-lansing-zip48912-mobile-auto-detailing-inserts.json — 5 businesses + 5 listings, validated with python3 -m json.tool
- day-78-mi-lansing-zip48912-mobile-auto-detailing-leads.json — 1 lead, validated

No database inserts were made; no js/data.js edits; no git operations.
