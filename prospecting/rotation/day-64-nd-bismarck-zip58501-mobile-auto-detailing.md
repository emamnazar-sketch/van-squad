# Day 64 — North Dakota — Bismarck — ZIP 58501 — Mobile auto detailing

Researched 2026-12-15. Public sources only (business's own website first, then Google Business / public listings).

**ZIP expansion:** Not needed — 3 qualifying businesses found for the 58501 cell (all serve Bismarck; two are based in adjacent Mandan, ZIP 58554, which is included in their service_zips, not as a cell expansion). Cell total: **3 businesses, 2 email leads.**

Bismarck's detailing market is mostly fixed shops; only three operators could be confirmed as offering mobile/on-site detailing from their own materials (see Exclusions).

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Exclusive Mobile Detailing | (800) 522-4320 | Mobile auto detailing | Bismarck | http://exclusivemobiledetailingclean.com/ | none published found | High — owners Jerry and Joyce Bailey; own site is titled "Exclusive Mobile Detailing / Professional Automobile Detailing – Bismarck/Mandan's Trusted Auto Detailing" and its Google description (written by the business) says "We bring the shine to YOU! … We come to your home, office, or location! … Serving Greenville/Spartanburg SC & Bismarck/Mandan ND! Call Joyce at 800-522-4320" | http://exclusivemobiledetailingclean.com/ | No name/phone match in opening_dump.json (5,489 rows) or any prospecting file. Distinct from "Exclusive Mobile Details," a job-board-only name excluded in earlier cells — this is a local ND LLC (Mandan base, 164 Riverwood Ave SE) with its own site. service_zips = 58501 + its Mandan base ZIP 58554 |
| Triple S Mobile Detailing | (701) 670-3048 | Mobile auto detailing | Bismarck | https://triplesdetailing.com/ | triplesmobiledetailing@gmail.com — published in the Contact block of its own site https://triplesdetailing.com/ | High — own site: detailing "in our Mandan shop or right at your location"; a dedicated "Mobile detailing — Bismarck + Mandan" service: "Shop-quality vehicle care delivered to your home, workplace, or driveway … Fully equipped mobile unit … No water or power hookup needed"; phone 701-670-3048 printed on its own site (mobile service noted "out of season — booking temporarily unavailable" at research time, but the business and its shop services are active) | https://triplesdetailing.com/ | No name/phone match in opening_dump.json or any prospecting file. service_zips = 58501 + its Mandan shop ZIP 58554 (4101 21st St SE, Mandan, ND 58554, on its own site) |
| Sivak Coatings | (701) 391-2675 | Mobile auto detailing | Bismarck | https://www.sivakcoatings.com/ | sivakcoatings@gmail.com — published in the Contact block of its own site https://www.sivakcoatings.com/ | Medium — primarily a Bismarck detailing studio (3600 Global Drive, Bismarck, ND 58501, phone and email on its own site), but its own Google Business description states "Mobile services available for automotive detailing and metal polishing upon request!" — mobile confirmed, on-request only, hence Medium | https://www.sivakcoatings.com/ | No name/phone match in opening_dump.json or any prospecting file. service_zips = 58501 only (site says "Serving all of North Dakota" but publishes no ZIP list) |

## Verification notes

- **Mobile/on-site:** Exclusive is a mobile-only operation ("we come to your home, office, or location"). Triple S runs a self-contained mobile unit alongside its Mandan shop. Sivak offers mobile detailing on request per its own Google description; its own site otherwise describes studio work.
- **Email leads: 2** (Triple S Mobile Detailing, Sivak Coatings) — both read directly from the businesses' own websites. Exclusive Mobile Detailing publishes no email on the pages read. Nothing was guessed.

## Exclusions (7)

1. **A+ Detail, Tint & Protection, (701) 498-6999** — own site (cardetailingbismarck.com) is shop-only: its how-it-works ends "BRING IT IN"; no mobile/on-site service offered.
2. **Prestige Detail, (701) 751-2302** — own site (prestigedetailnd.com) describes a large fixed shop where vehicles are kept indoors until pickup; no mobile service confirmed.
3. **Busy Fox Auto Detailing, (701) 290-0046** — Google listing only (Summit Blvd, Bismarck); no own website or other own materials found confirming mobile/on-site service.
4. **Maximum Detailing, (701) 509-8915** — BBB profile (5601 Apple Creek Dr, Bismarck, ND 58504) confirms detailing and a Bismarck-Mandan service area but does not confirm mobile/on-site service; a "Maximum Detailing — Mobile Detailing Services" Google Site found in search carries a Kentucky (859) phone and a different operator, so it cannot be used to verify this Bismarck business.
5. **Detailing Bliss, (701) 319-2144** — listing/Instagram only (1115 N Washington St, Bismarck); no own materials confirming mobile service.
6. **Dirt Villains Detailing (Bismarck, Square booking page)** — booking page only; no verifiable public phone and no own materials confirming mobile/on-site service found.
7. **Car washes / dealer detail centers** (Simonson Car Wash, Touchless Car Wash, ON the RUN car wash, The Wash Barn, Dvorak Motors Detail Center, Veracity Dent & Detail, Perfection Plus Auto Detailing) — fixed-location operations; no mobile detailing confirmed from their own materials. Perfection Plus also shows as possibly temporarily closed.

## Dedupe

Checked against ~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json (5,489 businesses; the 58501 rows already in the DB are handyman, house-cleaning and pet-grooming businesses — no mobile detailers) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone matches for any of the three qualifying businesses.
