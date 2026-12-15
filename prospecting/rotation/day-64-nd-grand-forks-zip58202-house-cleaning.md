# Day 64 — North Dakota — Grand Forks — ZIP 58202 — House cleaning

Researched 2026-12-15 (night of Dec 14–15). Rotation 2. Cell rule: residential house cleaning at the customer's home in Grand Forks; public phone required (own website first, then Google Business / Yelp / Birdeye); storefront-only, commercial-only, national lead-gen/call-center, and no-verifiable-phone businesses excluded. Nothing invented.

**Expansion note:** ZIP 58202 yielded only 2 qualifying NEW businesses, so the cell expanded to the adjacent Grand Forks ZIP 58203 in the same city, per the cell rule. One included business (Kidwell's Signature Cleaning) is addressed in 58203 and serves homes across Grand Forks, including 58202. Grand Forks house cleaning was previously seeded on Day 8 under ZIP 58201 (with service ZIPs 58201/58202/58203), which is why most established operators below are already in the live DB and were skipped.

## Insert-ready (2)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Spotless Solutions Cleaning and Maid Services | (701) 212-9000 | House cleaning | Grand Forks | https://spotlesssolutionscm.com/ | spotlesssolutionscm@gmail.com — https://spotlesssolutionscm.com/ (own site contact block) | High — own site says it is a licensed/insured cleaning company based in Grand Forks offering cleaning and maid services for the home (standard, deep, move-out cleans) and prints "Tel: +1 701-212-9000"; Google Business listing agrees on name, phone, and website | Business's own website; Google Business listing (University Ave, Grand Forks) |
| Kidwell's Signature Cleaning | (701) 757-0988 | House cleaning | Grand Forks | https://www.kidwellclean.com | office@kidwellclean.com — https://www.kidwellclean.com (own site contact block) | High — own site says "Residential, commercial, construction – we do it all!", has served Grand Forks homeowners since 1998, and prints phone 701-757-0988, the email, and its address (402 University Ave Suite 2, Grand Forks, ND 58203); Minnesota Aging & Disability Resources directory and ContractorsUp listing agree on name, phone, and residential house cleaning | Business's own website; mn.gov directory; contractorsup.com listing |

Service ZIPs used in inserts: Spotless Solutions — [58202] (own site states Grand Forks base and surrounding-area service, no ZIP list published). Kidwell's — [58202, 58203] (58203 is its own published address ZIP; it serves the Grand Forks area).

## Dedupe — already in live DB (opening_dump.json), skipped by name AND phone

- Cleaning Fairies Inc — (218) 280-5920 — already in DB, service_zips include 58202 (Day 8, ZIP 58201 cell).
- SimplyMaid — (701) 765-3069 — already in DB, service_zips include 58202 (Day 8).
- Maid Easy LLC — (701) 289-3034 — already in DB, service_zips include 58202 (Day 8).
- Merry Maids of Grand Forks — (701) 557-0733 — already in DB, service_zips include 58202 (Day 8).
- Yahweh Cleaning Services — (701) 739-7049 — already in DB, service_zips include 58202 (Day 8).
- TLC Cleaning — (701) 412-3298 — already in DB, service_zips include 58201/58202/58203; also noted as a duplicate in tonight's Day 64 Fargo / West Fargo wave-1 files.

Both insert-ready businesses were checked against opening_dump.json (5,489 rows) by name and by phone — zero matches — and grepped against all of ~/workspace/van-squad/prospecting/ (including tonight's Day 64 wave-1 Fargo/West Fargo files): no "Kidwell" hits and no hits for 212-9000 or 757-0988; the only "Spotless Solutions" prospecting hits are different out-of-state operators (different names/phones/cities).

## Exclusions / near-misses

- **Monrovia Cleaning and Restoration Services, LLC — excluded, phone conflict (repeat of the Day 8 near-miss).** Own website still contradicts itself: its Grand Forks contact blocks list both (701) 612-3088 and (701) 613-3088, while its Google listing matches (701) 612-3088. The own-site-first rule cannot resolve which number is the real Grand Forks line. It does publish info@monroviacleaning.com on its own site (noted here only — no lead row, business excluded).
- **TNT Services, LLC — excluded, commercial-only.** Own site (tntservicesnd.com) presents itself as "Commercial Cleaning in Grand Forks, ND" for offices/facilities only; no residential house cleaning.
- **Executive Touch (Grand Forks) — excluded, no verifiable own source.** Phone (701) 213-2347 appears only on its HomeAdvisor platform profile; the website on its Google listing (executivetouchcleaningservice.com) returned 404 when fetched, so no own-site phone or residential confirmation could be verified.
- **Global Cleaning Services, LLC — excluded, platform-only.** Found only on HomeAdvisor/Angi profiles; no own website or Google listing with a public phone verified (same exclusion as Day 8).
- **Swept Away (Grand Forks) — excluded, service type unconfirmed.** Google listing + Facebook page only ((701) 895-4226, 711 N Washington St #207); categories ("Cleaning Service" / "Contractor") do not confirm residential house cleaning and no second source verifies the phone (same near-miss as Day 8).
- **A Walkers Touch LLC — excluded, single-source.** Google listing only ((218) 309-8641, 2210 4th Ave N); no live website or second source confirming the phone or residential house cleaning (same near-miss as Day 8).
- **Comfort Home Cleaning Services — excluded, single-source.** Google listing only, no website, and its listed phone carries a non-local area code with no corroborating source.
- **First Class Exterior Cleaning LLC / Super Clean Windows / Johnny's Line Cleaning / ODRA Sweepers — excluded, not house cleaning** (exterior/window, draft-line, and street-sweeping services respectively).
- **Executive Cleaning Services (executive-clean.com) — excluded, commercial-only national operator** (commercial/janitorial for facilities, 1-800 number, no residential house cleaning).

## Totals

- Insert-ready: 2 businesses, 2 listings (see -inserts.json).
- Email leads: 2 published addresses, both from the businesses' own websites (see -leads.json).
- Shortfall note: only 2 new businesses qualify — Grand Forks was already deeply seeded on Day 8 (6 operators in the DB covering 58201/58202/58203), and the remaining unverified operators fail the phone/residential gates above. No padding applied.
