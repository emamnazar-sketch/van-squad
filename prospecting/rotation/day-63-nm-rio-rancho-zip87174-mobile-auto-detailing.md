# Day 63 — New Mexico × Rio Rancho × ZIP 87174 × Mobile auto detailing

Researched: 2026-12-14
Result: **4 qualifying businesses** (mobile/on-site confirmed from each business's own materials; every phone published on a public source, own site preferred). 2 published-email leads.

Cell note — ZIP expansion: No mobile detailer was found based in ZIP 87174 itself. The cell expanded to adjacent Rio Rancho ZIPs (87124, 87144) and to an Albuquerque-based mobile operator that explicitly serves Rio Rancho — noted here per the cell rule. All four state service by city name (Rio Rancho / Albuquerque metro), none publishes a ZIP-code service list, so every `service_zips` is `["87174"]` only — no ZIPs were invented.

| # | Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|------|-------|----------|------|---------|--------------------------|---------------------|--------|--------------------------|
| 1 | CarAddicts Mobile Detailing | (505) 615-9480 | Mobile auto detailing | Rio Rancho | https://caraddictsdetailingnm.com/ | none found (own site email is obfuscated/protected, not recorded) | High — own site: "Convenient Mobile Detailing Service in Albuquerque / Rio Rancho / Los Lunas", "all brought directly to you", "our mobile setup"; phone 505-615-9480 on own site and Google listing (4311 Sara Rd, Rio Rancho) | https://caraddictsdetailingnm.com/ | No name/phone match in live DB (/tmp/vs63/active.json) or any prospecting file |
| 2 | Crispy Clean Mobile Carwash | (505) 804-2222 | Mobile auto detailing | Rio Rancho | https://crispycleanmobilecarwash.com/ | support@crispycleanmobilecarwash.com (https://crispycleanmobilecarwash.com/) | High — own site: "Professional mobile detailing packages… All services come to your location", "Complete interior and exterior mobile auto detailing service delivered to your location"; phone and email on own site; address 1637 Twinberry Dr NE, Rio Rancho, NM 87144 | https://crispycleanmobilecarwash.com/ | No name/phone match in live DB or any prospecting file |
| 3 | Detail-N-Stuff | (505) 289-9317 | Mobile auto detailing | Rio Rancho | https://www.detailnstuff.com/albuquerque-ceramic-coating | detailnstuff@gmail.com (https://www.detailnstuff.com/albuquerque-ceramic-coating) | High — own site: "Detail-N-Stuff Mobile Detailing Proudly Serving Residents of Albuquerque, Rio Rancho, Corrales… All of our car detailing services are available on location at any of the listed areas above", plus a dedicated Mobile Detailing booking menu; phone and email published on own site; shop in Rio Rancho | https://www.detailnstuff.com/albuquerque-ceramic-coating | No name/phone match in live DB or any prospecting file |
| 4 | Desert Diamond Mobile Detailing | (505) 228-3347 | Mobile auto detailing | Rio Rancho | https://www.desertdiamonddetailers.com/ | none found | High — own site: "professional mobile auto detailing in the Albuquerque area… we proudly serve Albuquerque, Rio Rancho, Placitas, and Los Lunas, bringing top-tier detailing directly to your home or workplace"; phone 505-228-3347 on own site (based Albuquerque, NM 87122) | https://www.desertdiamonddetailers.com/ | No name/phone match in live DB or any prospecting file |

## Leads (2)

- Crispy Clean Mobile Carwash — support@crispycleanmobilecarwash.com — published on the business's own website (source: https://crispycleanmobilecarwash.com/). Recorded only in the leads file, never in the business record.
- Detail-N-Stuff — detailnstuff@gmail.com — published on the business's own website (source: https://www.detailnstuff.com/albuquerque-ceramic-coating). Recorded only in the leads file, never in the business record.

## Dedupe

- Live directory checked against /tmp/vs63/active.json (includes tonight's wave 1): no name or phone match for any of the four.
- Every candidate name and phone grep-checked against all files under `~/workspace/van-squad/prospecting/`: no matches for the four.
- No two businesses in this cell share a phone number.

## Exclusions

- **Platinum Mobile Detailing** (505) 307-8955, **DK Mobile Wash** (505) 604-8058, **B's Mobile Detailing** (505) 373-6412, **Sparkling Mobile Detailing** (505) 550-6435, **Mobile Detail Pros** (505) 280-2152 — duplicates: already in the live directory / captured in Day-07 Albuquerque cells, even though several serve Rio Rancho.
- **Atomic Fleet & Mobile Detail** (505) 542-1212 — duplicate: already inserted in tonight's Day-63 wave 1 (87106 cell); serves Rio Rancho per its own site but captured once there.
- **NM Mobile Detail** — held out: its own site presents a facility ("EXPERIENCE & PROFESSIONALISM ALL IN ONE FACILITY", 1511 Golf Course Rd, Rio Rancho 87124) with no come-to-you mobile service confirmed, and phones conflict — own site publishes 505-990-2444 (and email NMmobiledetail@gmail.com) while its Google listing publishes (505) 525-8532.
- **On The Spot Automotive Detailing** (505) 337-4105 / otsdetailing.com — in-shop detailing in Rio Rancho; its own site FAQ in prior research states in-shop only, no mobile.
- **Dynamic Detail Mobile Service** (505) 227-5383, 405 Valle Alto Dr NE, Rio Rancho — held out: only a Google listing and a Linktree page were found; mobile service could not be confirmed from the business's own readable materials.
- **Dobbs Mobile Detailing** (505) 520-5195 — Google listing shows "Possibly Temporarily Closed" and no website; not verifiable.
- **NM Auto Details** (505) 688-7487 in listings) — held out per prior cells: conflicting phones between its own site and listings, and its own homepage presents a shop first with mobile as a secondary mention.
- **Boosted Detailing, Simply Shine Mobile Detailing** — mobile confirmed in earlier research but no public phone published — excluded, no verifiable public phone.
- **No-H2O Albuquerque** — national on-demand franchise/platform; excluded per prior precedent.
- **Mister Car Wash / Champion Xpress Carwash** — fixed express car-wash chains; not mobile detailing.
