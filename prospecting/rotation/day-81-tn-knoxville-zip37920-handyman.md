# Day 81 — Tennessee × Knoxville × ZIP 37920 × Handyman

- **Date:** 2027-01-01
- **Cell:** TN | Knoxville | 37920 | Handyman (exact label, verified in ~/workspace/van-squad/js/data.js — "Handyman" in Home services & trades)
- **Expansion:** None needed — 5 qualifying businesses found serving Knoxville / 37920. One, I'm Your Handyman, is addressed in the target ZIP itself (8608 Ball Park Lane, Knoxville, TN 37920, printed on its own site). No adjacent-ZIP expansion was required to reach 3+.
- **service_zips:** No business below publishes a ZIP-code list, so every business gets ["37920"] only. City/neighbourhood service areas were NOT converted into ZIPs.
- **Mobile/on-site:** Each business's own website confirms handyman work performed at the customer's home in Knoxville.
- **Dedupe:** Every included name AND phone checked against /tmp/vs81/db-names-phones.txt and a grep of ~/workspace/van-squad/prospecting/ — zero matches for any included business.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| I'm Your Handyman | (865) 978-0489 | Handyman | Knoxville | http://www.imyourhandymanknoxville.com/ | john.blakemore@outlook.com — published on its own site, http://www.imyourhandymanknoxville.com/ | High — own site: owner John Blakemore, handyman for small projects/repairs at customers' homes after relocating to Knoxville, contact block prints "I'm Your Handyman Knoxville, 8608 Ball Park Lane, Knoxville, TN, 37920 — 865-978-0489 — john.blakemore@outlook.com" — in the target ZIP itself; same phone in its Google listing description | http://www.imyourhandymanknoxville.com/ |
| Hard Knox Handyman | (865) 292-8502 | Handyman | Knoxville | http://www.hardknoxhandyman.com/ | Hardknoxhandymantn@gmail.com — published on its own site, http://www.hardknoxhandyman.com/ | High — own site: "Reliable Handyman Services in Knoxville, Tennessee", "Serving Knoxville and surrounding areas", general home repairs & maintenance list (drywall, doors, flooring, TV mounting, furniture assembly, light electrical, basic plumbing) performed at homes, prints "Call or Text: 865-292-8502" and "Email: Hardknoxhandymantn@gmail.com"; same phone on its Google listing | http://www.hardknoxhandyman.com/ |
| Pinky's Handyman | (865) 800-0098 | Handyman | Knoxville | https://pinkyshandyman.com/ | hello@pinkyshandyman.com — published on its own site, https://pinkyshandyman.com/ | High — own site: "Pinky's Handyman – Knoxville Home Repair Experts", "Professional handyman services in Knoxville, TN for drywall repair, home fixes, and installations" for local homeowners, coverage "Proudly Serving Knoxville & Beyond", contact block prints "(865) 800-0098" and "hello@pinkyshandyman.com"; same phone on its Google listing | https://pinkyshandyman.com/ |
| Elder's Ace Handyman Services Knoxville | (865) 213-2078 | Handyman | Knoxville | https://www.acehandymanservices.com/offices/west-knoxville | — none published on its own pages checked | Medium — locally owned and independently operated franchise location; own Knoxville page: "Local Handyman Services in Knoxville, TN", residential handyman repairs/installations at Knoxville homes, business block prints "Elder's Ace Hadyman Services Knoxville, 19670 US-11 N Suite B, Knoxville TN 37772 — (865) 213-2078" and "we offer reliable residential and commercial handyman services throughout Knoxville, TN"; kept at Medium because its own areas are by city name only, with no ZIP list or 37920 naming | https://www.acehandymanservices.com/offices/west-knoxville |
| Mr. Handyman of West Knoxville | (865) 409-0822 | Handyman | Knoxville | https://www.mrhandyman.com/west-knoxville/?cid=LSTL_MHM000197 | — none recorded; an address for this location seen only in a newspaper PDF was NOT recorded, as it was not on its own site or Google listing | Medium — locally owned and operated franchise location; own site: "Mr. Handyman of West Knoxville", home repair / handyman services for Knoxville, TN homeowners (drywall, carpentry, doors, flooring, assembly at homes), contact pages print "(865) 409-0822" and its Knoxville address; same phone on its Google listing; kept at Medium because its own areas are by city name only, with no ZIP list or 37920 naming | https://www.mrhandyman.com/west-knoxville/?cid=LSTL_MHM000197 |

## Leads

3 published addresses collected, all from the businesses' own websites (see table): john.blakemore@outlook.com (I'm Your Handyman), Hardknoxhandymantn@gmail.com (Hard Knox Handyman), hello@pinkyshandyman.com (Pinky's Handyman). Recorded in `day-81-tn-knoxville-zip37920-handyman-leads.json`. Emails are leads only — never written to business profiles.

## Dedupe / exclusion notes

- **Russ'll Fix It ((865) 310-1574), Done Right Home Improvements, LLC ((865) 396-0335), Faithful Hands Home Repairs ((865) 564-3093), Knoxville Pro Handyman ((865) 369-8147), Handyman Knoxville LLC ((865) 284-2323), Top Knox Home Services ((865) 221-7237)** — SKIP, duplicates: all already inserted for Day 27, ZIP 37918 Handyman (in /tmp/vs81/db-names-phones.txt and in day-27-tn-knoxville-zip37918-handyman files).
- **Scout's Home Consultants ((865) 441-0101)** — EXCLUDED, as on Day 27: its own domain now presents a Denver, Colorado deck builder — not a Knoxville handyman.
- **Handyman for a Day ((865) 566-2848)** — EXCLUDED, as on Day 27: its own domain now presents a Syracuse, NY nonprofit — does not verify a Knoxville operator.
- **Knoxville Handyman ((865) 898-0913)** — EXCLUDED, as on Day 27: its own site as fetched shows no phone and no service detail, so the phone and on-site work could not be confirmed from its own materials.
- **Hood's Handyman Service (3101 B Sevier Ave, Knoxville, TN 37920, per LinkedIn)** — EXCLUDED: no verifiable public phone found on its own site (site fetch returned no readable text) or in search results.
- **The Honey Do Service of West Knoxville ((865) 690-7772)** — EXCLUDED for this cell: its own site centres on West Knoxville / Farragut / Powell / Hardin Valley / Karns, with no 37920 / South Knoxville coverage confirmed.
- **HandyMonkey** — EXCLUDED, as on Day 27: no verifiable public phone (Instagram only), remodel-led.
- **Neighbor Helpers Home Services ((423) 999-1421)** — EXCLUDED: found only on a directory/Facebook-style page (homeimprove1.com), no own website whose materials could confirm handyman service at Knoxville homes; out-of-area (423) phone.

## Files

- `day-81-tn-knoxville-zip37920-handyman.md` (this file)
- `day-81-tn-knoxville-zip37920-handyman-inserts.json` — 5 businesses + 5 listings, validated with `python3 -m json.tool`
- `day-81-tn-knoxville-zip37920-handyman-leads.json` — 3 leads, validated with `python3 -m json.tool`
