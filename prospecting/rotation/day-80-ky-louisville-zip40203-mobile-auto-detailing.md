# Day 80 — Kentucky × Louisville × ZIP 40203 × Mobile auto detailing

- **Cell:** KY | Louisville | 40203 | Mobile auto detailing (exact label)
- **Date:** 2026-12-31 (Day 80 run)
- **Expansion note:** 40203 (downtown / Old Louisville) has few detailing bases inside the ZIP itself. All 5 qualifying businesses below are Louisville-city mobile operators whose own materials confirm service at homes/workplaces across Louisville, which includes 40203; their bases are in adjacent Louisville ZIPs (e.g. 40215, 40217). No separate adjacent-ZIP cell was researched — the cell was filled with Louisville-wide mobile operators serving 40203, as noted here.
- **Dedupe:** The coordinator-supplied dump at /tmp/vs80/db-names-phones.txt was not present at research start, so a live-DB dump was rebuilt via vs_rest.py (1,000-row page) plus a targeted live query for (502) mobile-detailing rows, and every candidate name AND phone was also checked with grep / a JSON scan across all inserts files under ~/workspace/van-squad/prospecting/. No name or phone match for the 5 businesses below. The 7 Louisville detailers already in the DB from Day 26 (40222) were skipped as duplicates — see below.
- **Phone rule:** All phones are Louisville local (502) numbers, verified on the business's own website; none is toll-free-only.
- **service_zips:** No business below publishes a ZIP list on its own site, so all get ["40203"] only — city/neighborhood service-area names were NOT converted into ZIPs.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| On The Spot Mobile Detailing | (502) 224-6554 | Mobile auto detailing | Louisville | https://www.onthespotmobiledetailing.store/ | — none published on its own site that could be verified | High — own site: "Mobile Auto Detailing in Louisville, KY – We Come To You… all performed at your home or workplace. We arrive fully equipped with our own water and power," service areas include Louisville, and "Have Questions? (502) 224-6554" printed on the site | https://www.onthespotmobiledetailing.store/ |
| Monster Car Detailing | (502) 855-2590 | Mobile auto detailing | Louisville | https://monstercardetailing.com/ | — none published on its own site that could be verified | High — own site: "Professional interior and exterior detailing that comes to your home or office — fully equipped," "We come to you… arrive fully equipped at your home, office or wherever your car is parked," "call or text us anytime at (502) 855-2590," service areas include Louisville and the Highlands | https://monstercardetailing.com/ |
| Bluegrass Mobile Detailing | (502) 500-2031 | Mobile auto detailing | Louisville | https://bmdlouisville.com/ | bluegrassmobdetail@gmail.com — https://bmdlouisville.com/ (own site contact block) | High — own site (updated Dec 28, 2026): "We come to your home or workplace… cleans your car inside and out at your home or workplace across Louisville and Southern Indiana," "call or text (502) 500-2031" repeated on the site with the email in its contact block; a second number, (502) 523-1808, is also printed — the primary 500-2031 number was used. Note: Day 26 excluded this business as Instagram/listing-only with an older phone (502) 689-5725; it now has a verifiable own website, which is why it qualifies now with the own-site phone | https://bmdlouisville.com/ |
| Merlin's Magic Mobile Detailing | (502) 388-1160 | Mobile auto detailing | Louisville | http://merlinsmagic502.net/ | MerlinsMagic502@gmail.com — http://merlinsmagic502.net/ (own site CALL US / EMAIL block) | High — own site: "WELCOME TO MERLIN'S MAGIC MOBILE DETAILING… Give us a call, text, or email and we will come to you," with "(502) 388-1160" and the email printed in its CALL US / EMAIL block, Louisville, KY, USA in its site title | http://merlinsmagic502.net/ |
| TipTop Mobile Detail and Wash | (502) 965-3604 | Mobile auto detailing | Louisville | https://www.tiptopdetailing.com/contact | ttopmdw@gmail.com — https://www.tiptopdetailing.com/contact (own site Contact page) | Medium — own site is titled "Tip Top Detail Mobile Detail and Wash," homepage prints "CALL US TODAY AT 502.965.3604" and its Contact page prints "Phone: (502) 965-3604" with the email; graded Medium because the readable homepage text does not spell out a come-to-your-driveway statement — mobile service rests on its own Mobile Detail and Wash branding/site title plus its Google description as a mobile detailer | https://www.tiptopdetailing.com/contact |

## Email leads

Published emails only, from the business's own website — kept separate, never on profiles:

| Business | Email | Source URL |
|---|---|---|
| Bluegrass Mobile Detailing | bluegrassmobdetail@gmail.com | https://bmdlouisville.com/ |
| Merlin's Magic Mobile Detailing | MerlinsMagic502@gmail.com | http://merlinsmagic502.net/ |
| TipTop Mobile Detail and Wash | ttopmdw@gmail.com | https://www.tiptopdetailing.com/contact |

3 leads — see `day-80-ky-louisville-zip40203-mobile-auto-detailing-leads.json`.

## Skipped as duplicates (already in live DB / Day 26 prospecting)

- **Advanced Mobile Detailing** — (502) 398-4361 — already inserted Day 26, Louisville 40222. SKIP.
- **Detail Dash** — (502) 321-7751 — already inserted Day 26. SKIP.
- **Evermint Detailing Co.** — (502) 806-2444 — already inserted Day 26. SKIP.
- **Derby City Auto Spa** — (502) 215-8075 — already inserted Day 26. SKIP.
- **Louisville Mobile Detail** — (502) 792-0906 — already inserted Day 26. SKIP.
- **Tweeked Rides Mobile Detailing** — (502) 718-7057 — already inserted Day 26. SKIP.
- **Onyx Auto Detailing** — (502) 797-6021 — already inserted Day 26. SKIP.

## Excluded

- **CT-Detailing** — (502) 939-2887 — own site FAQ states explicitly: "At this time, we do not offer mobile services"; fixed shop at 134 Outer Loop, Louisville. Excluded as shop-only.
- **ROS Group / Ro's Auto Mobile Detailing** — (502) 677-3332 — its current own site (rosdetailingllc.com) presents a fixed XPEL studio in Jeffersontown with no mobile/come-to-you service; the mobile claim appears only in a third-party guide. Excluded — mobile not confirmed from own materials.
- **Derby City Car Detailing LLC** — (502) 403-4836 — own site shows a fixed shop at 6626 Preston Hwy with no mobile/come-to-you service. Excluded as shop-only.
- **Ethan's Exotic Detailing** — (502) 812-5732 on listing, but its own site is a "Launching Soon" page with no phone and no mobile confirmation. Excluded — no verifiable phone/mobile on own materials.
- **Jake's Mobile Detailing** — website jakesmobiledetailing502.com named in a third-party guide, but no phone could be verified on its own site. Excluded — no verifiable public phone to the standard above.
- **Will's Auto Detailing / Will's Mobile Detailing & Ceramic Coating** — the Wix own site lists a "Mobile Detailing" service but publishes no phone; the (502) 960-5190 listing number could not be tied to that own site. Excluded — phone not verified on own materials.
- **Redline Mobile Detailing (Louisville)** — appears only on a third-party directory (DrivewayGo) with no phone published and no verifiable own website found. Excluded.
- **Walker's Mobile Detailing** — Square booking page with (502) 319-3852, but no Louisville location confirmed on its own materials and the same business name is a San Diego/La Mesa operator with a different phone. Excluded as ambiguous/not confirmed Louisville.
- **DetailXPerts (Louisville)** — national franchise/lead-gen listing at 325 W Main St. Excluded by rule.
- **Car Care Express, Luxdream Car Detailing, Grossman Detail, Classie Express Car Wash, Crystal Clean Car Wash** — fixed-location shops/car washes near 40203 with no mobile service confirmed on their own materials. Excluded as storefront-only.
- **iDetail Mobile Detailing / Derby City Detailing** — (502) 509-9947 listing only, own site not verifiable (same exclusion as Day 26). Excluded.

## Files

- `day-80-ky-louisville-zip40203-mobile-auto-detailing.md` (this file)
- `day-80-ky-louisville-zip40203-mobile-auto-detailing-inserts.json` — 5 businesses + 5 listings, validated with `python3 -m json.tool`
- `day-80-ky-louisville-zip40203-mobile-auto-detailing-leads.json` — 3 leads, validated with `python3 -m json.tool`

No database inserts were made; no files outside this cell's batch files were edited.
