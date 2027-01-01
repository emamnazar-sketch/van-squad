# Day 81 — Tennessee × Memphis × ZIP 38104 × Mobile auto detailing

- **Cell:** TN | Memphis | 38104 | Mobile auto detailing (exact label)
- **Date:** 2027-01-01 (Day 81 run)
- **Expansion note:** No expansion was needed — 5 qualifying Memphis mobile operators serving 38104 were verified. 38104 is Midtown Memphis; none of the businesses below is based inside 38104 itself, so, following the Day 80 pattern, the cell was filled with Memphis-city mobile operators whose own materials confirm service at homes/workplaces across Memphis, which includes 38104.
- **Dedupe:** Every candidate name AND phone was checked against the live-DB dump at /tmp/vs81/db-names-phones.txt (6,637 rows) AND grep across ~/workspace/van-squad/prospecting/. No name or phone match for the 5 businesses below. One same-name skip (Elite Mobile Detailing) — see below.
- **service_zips:** No business below publishes a ZIP list on its own site, so all get ["38104"] only — city/neighborhood service-area names were NOT converted into ZIPs.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Scrub'n Bubbles | (901) 335-2068 | Mobile auto detailing | Memphis | https://www.scrubnbubblesmobile.com/ | — none published on its own site that could be verified | High — own site (styling "ScrubnBubble Mobile Detailing"): "Our team of professionals come to you, bringing the highest quality detailing services right to your doorstep," "We service the Memphis area," and "Phone: 901-335-2068" printed on the site | https://www.scrubnbubblesmobile.com/ |
| Mid South Auto Details | (901) 609-4115 | Mobile auto detailing | Memphis | https://www.midsouthautodetails.com/ | — none verifiable (email on its own site is obscured as [email protected] in readable text) | Medium — own site: "Professional Mobile Auto Detailing in Memphis… delivering high-quality care directly to your home or workplace… We come to you," phone +19016094115 printed on the site; graded Medium because its published address is 222 West Danner Avenue, West Memphis, Arkansas 72301 — Memphis is its stated service city, not its base | https://www.midsouthautodetails.com/ |
| Before and After Pressure Washing & Mobile Detailing | (901) 218-1713 | Mobile auto detailing | Memphis | https://beforeandafterclean.com/ | — none published on its own site that could be verified | High — own site, titled "Memphis Mobile Detailing \| Memphis, TN, USA": "expert mobile team provides a hassle-free experience that comes to you… just a professionally-detailed car, anywhere you like," phone 9012181713 printed on the site. Note: a third-party listing showed (901) 208-1713 — the business's own-site number (901) 218-1713 was used, per the own-site-first rule | https://beforeandafterclean.com/ |
| Father And Son's Mobile Detailing | (901) 513-7261 | Mobile auto detailing | Memphis | https://father-son-s-mobile-detailing-an-ect.ueniweb.com/ | — none published (message form only, no address printed) | Medium — its own UENI site: "We're a passionate team of auto detailers based in Memphis," lists a "Mobile Detailing" service, and prints "Call us today on +19015137261" / "(901) 513-7261"; graded Medium because the readable site text does not spell out a come-to-your-driveway statement — mobile service rests on its own Mobile Detailing name/service listing | https://father-son-s-mobile-detailing-an-ect.ueniweb.com/ |
| Legendary Detailing | (901) 483-8862 | Mobile auto detailing | Memphis | https://legendarydetailingmemphis.com/ | xavierwade38@gmail.com — https://legendarydetailingmemphis.com/ (own site Contact block) | High — own site: "Legendary Detailing is a Memphis mobile auto detailing service… We bring the detail to you, wherever your vehicle is parked in the city," "at home, at work, or wherever it's parked," with "Call (901) 483-8862" and the email printed in its Contact block; service areas are named Memphis neighborhoods (Downtown, Midtown, East Memphis, etc.), not ZIPs | https://legendarydetailingmemphis.com/ |

## Email leads

Published emails only, from the business's own website — kept separate, never on profiles:

| Business | Email | Source URL |
|---|---|---|
| Legendary Detailing | xavierwade38@gmail.com | https://legendarydetailingmemphis.com/ |

1 lead — see `day-81-tn-memphis-zip38104-mobile-auto-detailing-leads.json`.

## Skipped as duplicates

- **Elite Mobile Detailing (Memphis)** — (901) 668-8390, https://elitedetailingmemphis.com/ — its own site confirms mobile service ("Mobile Detailing - We Come To You!"), BUT the name already appears in the live DB as "Elite Mobile Detailing Llc" (Jackson, MS, (601) 920-9655) — same name = skip under the batch rules, following the Day 27 Nashville precedent where an "Elite Mobile Detailing" in another city was skipped on the same ground. SKIP. (Its published email hello@elitedetailingmemphis.com was therefore NOT collected as a lead.)

## Excluded

- **Mobile Detailing of Memphis** — (901) 446-1103 on listings — its own domain mobiledetailmemphis.com now serves an unrelated gambling ("Firmanbet") page; no verifiable phone or mobile confirmation on its own materials. Excluded.
- **Fleming Mobile Detailing** — (901) 286-8877 on listings — its own site flemingmobiledetailing.com could not be read at research time (HTTP 429), so mobile service could not be confirmed from its own materials. Excluded.
- **Mr Reflection Mobile Detailing** — (901) 230-9910 on listings — its own site mrreflection.net homepage carries no phone in readable text; phone not verified on own materials. Excluded.
- **J's Mobile Detailing and Power Cleaning** — (901) 337-3401 on its own site — its own site gives its base as Olive Branch, MS 38654, not Memphis. Excluded for this Memphis cell (wrong city on own materials).
- **Gleam Mobile Detailing** — own site gleammobiledetailing.com (base Cordova, TN) publishes only a toll-free number, +1-877-460-1756, while a third-party listing shows a different number (+6623103732); no verifiable local phone on own materials. Excluded.
- **Enfield's Detail** — (901) 372-1560 — own site shows a garage address (2370 Covington Cove, Memphis, TN 38134) and a "you drive away" process, with no mobile/come-to-you service. Excluded as shop-only.
- **Premium1 Mobile Detailing** — (901) 468-3843, **Outstanding Mobile Detailing** — (901) 562-4920, **Mr. Kleen Mobile Car Wash and Detailing** — (901) 859-0394, **CPR Mobile Detailing** — (901) 610-7051, **Mayberrys Mobile Detailing and Pressure Washing** — (901) 485-4282 — listing/Facebook-only; no verifiable own website confirming mobile service and phone. Excluded.
- **Gloss Mobile Detailing** — (901) 289-3785 on listings — own site glossmobiledetailing.com returned no readable content, so phone/mobile could not be verified on own materials. Excluded.
- **Auto Mobile Detailing** — (901) 364-0177 — fixed address at 2289 Young Ave, Memphis (38104 area) listed as a car wash; no mobile service confirmed. Excluded as storefront-only.

## Files

- `day-81-tn-memphis-zip38104-mobile-auto-detailing.md` (this file)
- `day-81-tn-memphis-zip38104-mobile-auto-detailing-inserts.json` — 5 businesses + 5 listings, validated with `python3 -m json.tool`
- `day-81-tn-memphis-zip38104-mobile-auto-detailing-leads.json` — 1 lead, validated with `python3 -m json.tool`

No database inserts were made; no files outside this cell's batch files were edited.
