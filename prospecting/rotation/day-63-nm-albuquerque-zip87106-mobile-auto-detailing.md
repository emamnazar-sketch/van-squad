# Day 63 — New Mexico × Albuquerque × ZIP 87106 × Mobile auto detailing

Researched: 2026-12-14
Result: **5 qualifying businesses** (all verified mobile/on-site from the business's own website; every phone published on a public source, own site preferred). 1 published-email lead.

Cell note: ZIP 87106 is the Nob Hill / UNM area, Albuquerque. No ZIP expansion was needed — 5 businesses qualify (≥3 required), including one based in 87106 itself (Atomic Fleet & Mobile Detail, 2618 Haines Ave NE, Albuquerque, NM 87106, per its own site). The other four are Albuquerque mobile operators whose own sites state they serve the Albuquerque metro / come to the customer anywhere in Albuquerque, which includes 87106. None of the five publishes a ZIP-code service-area list, so every `service_zips` is `["87106"]` only — no ZIPs were invented.

| # | Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|------|-------|----------|------|---------|--------------------------|---------------------|------------|--------------------------|
| 1 | Atomic Fleet & Mobile Detail | (505) 542-1212 | Mobile auto detailing | Albuquerque | https://atomicfleetanddetail.com | jose@atomicfleetanddetail.com (https://atomicfleetanddetail.com) | High — own site: "premium mobile car detailing… in Albuquerque, Rio Rancho, and Los Lunas", "we come to you", "on-site detailing services", self-contained water/power; own site footer gives its address as 2618 Haines Ave NE, Albuquerque, NM 87106 and phone 505-542-1212 | https://atomicfleetanddetail.com | No name/phone match in live DB (/tmp/vs63/active.json, 5,422 rows) or any prospecting file |
| 2 | Stefen's Mobile Detailing ABQ | (505) 595-9416 | Mobile auto detailing | Albuquerque | http://stefensdetailing.com/ | none found | High — own site: "Premium mobile detailing in Albuquerque & Los Lunas. We bring the shop to your driveway", "We Come to You", "Fully mobile setup"; phone (505) 595-9416 published on own site; Google listing address 524 Cardenas Dr SE, Albuquerque | http://stefensdetailing.com/ | No name/phone match in live DB or any prospecting file |
| 3 | Extreme Mobile Detail | (505) 489-9368 | Mobile auto detailing | Albuquerque | https://www.extrememobiledetail.net/ | none found | High — own site: "ALBUQUERQUE'S PREMIER MOBILE AUTO DETAILING SERVICE", "premium services brought directly to you", "We offer mobile on-site detailing as well as shop detailing"; phone "CALL (505) 489-9368" on own site | https://www.extrememobiledetail.net/ | No name/phone match in live DB or any prospecting file |
| 4 | Enchanted Detail Co | (505) 527-3028 | Mobile auto detailing | Albuquerque | https://enchantedetailco.netlify.app/ | none found | High — own site is a mobile-detailing pricing page: "schedule your mobile detail — we bring the power and the water", own power rig and deionized water carried to the customer; phone +15055273028 published on own site as "Contact Enchanted Detail Co — Phone: +15055273028" | https://enchantedetailco.netlify.app/ | No name/phone match in live DB or any prospecting file |
| 5 | Skyline Auto Care | (505) 421-0618 | Mobile auto detailing | Albuquerque | https://skylineauto.care/ | none found | High — own site: "we bring high-end mobile detailing directly to your door", "Our mobile team comes to your home or office"; phone 505-421-0618 published on its own site's About/Seller's pages and its Google listing (4500 Anaheim Ave NE, Albuquerque) | https://skylineauto.care/ | No name/phone match in live DB or any prospecting file |

## Leads (1)

- Atomic Fleet & Mobile Detail — jose@atomicfleetanddetail.com — published on the business's own website (source: https://atomicfleetanddetail.com). Recorded only in the leads file, never in the business record.

## Dedupe

- Live directory checked against /tmp/vs63/active.json (5,422 active rows): no name or phone match for any of the five. Albuquerque mobile detailers already in the directory — Mobile Detail Pros (505) 280-2152, Albuquerque Detailing Pros (505) 295-5375, Four Brothers Mobile Detailing (505) 810-8080 — were NOT re-listed.
- Every candidate name and phone grep-checked against all files under `~/workspace/van-squad/prospecting/`: no matches for the five. The 13 detailers captured in the Day-07 87111 cell and the 6 in the Day-07 87122 cell were not re-listed.
- No two businesses in this cell share a phone number.

## Exclusions

- **Mobile Detail Pros** (505) 280-2152, **Albuquerque Detailing Pros** (505) 295-5375, **DK Mobile Wash** (505) 604-8058, **Apex Mobile Car Clean** (505) 305-9336, **Sparkling Mobile Detailing** (505) 550-6435, **Platinum Mobile Detailing** (505) 307-8955, **Auto Therapy Mobile Detailing** (505) 550-9106, **Sandia Summit Mobile Detailing** (505) 535-5679, **Paradise Auto Detailing**, **1Perfection Auto Spa** — duplicates: already captured in the Day-07 87111 / 87122 cells and/or already in the live directory.
- **Four Brothers Mobile Detailing** (505) 810-8080, **Tony's Mobile Auto Detailing** (505) 348-7720, **Thompson Mobile Detailing** (505) 659-5858, **B's Mobile Detailing** (505) 373-6412 — duplicates: already captured in the Day-07 87122 cell / live directory.
- **No-H2O Albuquerque** (505) 226-6817 — national on-demand franchise/platform; excluded per the Day-06/Day-07 precedent.
- **MobiGleam** — Albuquerque page is a market page of a Washington company (HQ Vancouver, WA; phone (360) 322-1300); no local Albuquerque operator or local phone.
- **Hubb City** (505) 266-6571, 120 Monroe St NE — storefront business ("Come check out the hottest fits, get your car detailed… all at Hubb City!"); no mobile/come-to-you service confirmed from its own materials.
- **NM Auto Details** (505) 688-7487 in listings) — held out: conflicting phones — its own site footer publishes +1 (505) 672-7499 (236 Muriel St NE, 87123) while its Google listings publish (505) 688-7487 — and its own homepage presents it primarily as a full-service detail shop with mobile as a secondary FAQ mention; phone and mobile status not cleanly verifiable.
- **DKP Enchanted Detailing** (505) 225-6326 — its own policies page states it "primarily operates through scheduled drop-off service" with mobile only conditionally available; not a mobile-first operator.
- **The Boss Mobile Detailing** (505) 573-6800) — only source found is a demo page (andresolivas.neocities.org/the-boss-detailing-demo.html); no verifiable real business listing to confirm it operates.
- **Top Class Mobile Detailing** (505) 376-8030 — no website found; mobile service could not be confirmed from the business's own materials (Google listing only).
- **Boosted Detailing, Simply Shine Mobile Detailing, Brotherboyz Detailing** — mobile confirmed in earlier research but no public phone published — excluded, no verifiable public phone.
- **A1A Detail** (505) 804-2811, 5018 Lomas Blvd NE) — fixed-location detailer; no mobile service found.
- **Beyond Auto Detailing, Fin-ish Auto Detailing, Champion Xpress / Mister Car Wash** — fixed shops / express car-wash chains; no mobile detailing service.
