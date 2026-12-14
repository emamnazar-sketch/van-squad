# Day 63 — New Mexico — Albuquerque — ZIP 87104 — House cleaning

Researched 2026-12-14. Public sources only (business's own website first, then Google Business / public listings).

**ZIP expansion taken:** ZIP 87104 (Old Town) proper yielded **0 qualifying new businesses** — every verifiable house cleaner based in or explicitly serving 87104 is already in the live directory (505 Clean Queens is actually based at 2225 Beryl Ct NW, 87104, but is already in the DB) or failed verification (see Exclusions). The cell was therefore expanded to two adjacent Albuquerque ZIPs: **87107** (North Valley, directly north of 87104 — 3 businesses) and **87102** (downtown/Barelas, directly east — 1 business). Cell total: **4 businesses, 0 email leads.**

## Qualifying businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Adove Cleaning Services | (505) 391-4477 | House cleaning | Albuquerque | https://www.adovecleaningservices.com/ | none published on its site | High — family-owned local operator; its own site lists Residential Cleaning, Home Cleaning Services and Maid Services, prints phone (505) 391-4477 and its address 3001 2nd Street NW, Albuquerque, NM 87107 (expansion ZIP) | https://www.adovecleaningservices.com/ | No name/phone match in live DB (5,422 rows) or any prospecting file as a claimed business; a Day-7 Rio Rancho cell had excluded it precisely because it is Albuquerque-based — this is its home cell. service_zips = 87104 + its base ZIP 87107 (site names cities, no ZIP list published) |
| Two Maids Rio Rancho | (505) 404-0182 | House cleaning | Albuquerque | https://www.twomaidscleaning.com/rio-rancho/ | none published on its location page | Medium — franchise, but its own location page gives a local office at 2920 Stanford Drive NE Suite F, Albuquerque, NM 87107 (expansion ZIP), prints phone (505) 404-0182, and confirms home cleaning in customers' homes, proudly serving Albuquerque | https://www.twomaidscleaning.com/rio-rancho/ | Distinct business from the DB's "Two Maids of Albuquerque" ((505) 477-4457, 87109) — different name, phone and office; no match in DB or prospecting files. service_zips = 87104 + 87107 |
| Alondra's Cleaning Service | (505) 200-0194 | House cleaning | Albuquerque | none found | none | Medium — local operator at 211 Headingly Ave NW, Albuquerque, NM 87107 (expansion ZIP); Google listing (category "Cleaning Service", open 7 days) and BestProsInTown's Albuquerque home-cleaning list agree on the same name, address and phone (505) 200-0194; listing-only, no own website found | Google Business listing (211 Headingly Ave NW) + https://www.bestprosintown.com/nm/albuquerque/home-cleaning/ | No name/phone match in live DB or any prospecting file. service_zips = 87104 + its base ZIP 87107 |
| The Cleaning Professionals | (505) 378-9696 | House cleaning | Albuquerque | none found | none | Medium — local operator at 633 Broadway Blvd SE, Albuquerque, NM 87102 (expansion ZIP); Google listing (category "Cleaning Service") publishes phone (505) 378-9696 and long daily hours; listing-only, no own website found, so house-cleaning scope rests on the listing category and name | Google Business listing (633 Broadway Blvd SE, Albuquerque) | No name/phone match in live DB or any prospecting file. service_zips = 87104 + its base ZIP 87102 |

## Verification notes

- **Mobile/on-site:** House cleaning is performed at the customer's home. Adove's own site lists residential/home cleaning and maid services; the Two Maids Rio Rancho location page describes home cleaning with supplies brought to the home. The two listing-only businesses are local operators with Albuquerque bases and no storefront-only model.
- **Email leads: 0.** None of the four publishes a business email on a source that could be read and verified (Adove's and Two Maids' own pages were read in full — no email printed). Nothing was guessed. (Breathe Maids and E&G both publish emails, but both were dedupe-excluded below, so they contribute no lead to this cell.)

## Exclusions (20)

### Dedupe — already in the live DB or already claimed in another prospecting cell (11)
1. **505 Clean Queens, (505) 657-5880** — already in live DB (87109 cell); its actual base, 2225 Beryl Ct NW, is in 87104, but name + phone are already in the directory.
2. **Breathe Maids, (505) 539-1894** — its own Albuquerque page explicitly lists 87104 in its service ZIPs and publishes care@breathemaids.com, BUT the name "Breathe Maids" is already in the live DB (Orlando, FL location, (407) 974-7926) — same name = skip under the dedupe rule.
3. **E&G Quality Cleaning Service LLC, (505) 967-9133** — fully verified from its own site (residential cleaning, 87107 base, publishes egqualityservices@gmail.com), BUT already claimed tonight in the sibling Day-63 cell day-63-nm-albuquerque-zip87118-deep-cleaning (same name + phone in its prospecting file) — skip.
4. **green sweep, (505) 414-7887** — already in live DB.
5. **Sandia Green Clean, (505) 404-3071** — already in live DB.
6. **Merry Maids of Albuquerque, (505) 578-2106** — already in live DB.
7. **Molly Maid of Greater Albuquerque, (505) 407-0704** — already in live DB.
8. **The Maids of Albuquerque Uptown, (505) 296-3714** — already in live DB.
9. **Maid O' Matic, (505) 379-3154** — already in live DB.
10. **Natures Cleaning Services LLC, (505) 267-6730** — already in live DB.
11. **D'Aaron's Housekeeping Co, (505) 514-8826** — already in live DB. (Also already in DB: The Cleaning Authority (505) 273-2875 and Two Maids of Albuquerque (505) 477-4457.)

### Failed verification / wrong scope (9)
12. **Legacy Rayne, (505) 580-3664** — its own website is still a Squarespace "Coming Soon / under construction" parked page (re-checked this run); services unverifiable from its own materials.
13. **Team Hygiene, (505) 382-9182** — its own site is commercial facilities management (offices, showrooms, gyms), not residential house cleaning, and does not print this phone.
14. **ProClean Building Maintenance / "Diamond Shine", (505) 585-5205** — its own site offers commercial cleaning only (schools, churches, offices, stores); no residential house cleaning.
15. **Clean Team - Albuquerque, (505) 888-5130** — commercial janitorial chain headquartered in Toledo, Ohio; its own Albuquerque page is commercial-only.
16. **Finely Finished Housekeeping, (505) 859-0157** — its own domain now serves a "BillingISP License Management" login page and its contact page returns 404; phone/services unverifiable from its own materials.
17. **Mini Maid of Albuquerque, (505) 881-8233** — per the Day-7 87109 cell file, its own website has been hijacked and published phone numbers conflict; not resolvable from its own materials.
18. **Dana's Housekeeping, (505) 275-8888** — per the Day-7 87110 cell file, its website is a Southern California referral agency with no Albuquerque operator or 505 number on its own site.
19. **Reyna's House Cleaning** — two Google listings publish conflicting phones, (505) 907-9179 and (505) 967-6179, and no own website exists to resolve which is correct.
20. **Clean Effect NM, (505) 350-7559** — Google-listing-only with no own website or materials confirming house cleaning, and its listing location is in SE Albuquerque (87106 area), outside this cell and its expansion ZIPs. (Also excluded without a full write-up: American Maid LLC and Clean and Tidy Today, LLC — no verifiable public phone found; Master Cleaners, (505) 265-7971 — carpet-cleaning specialist; Southwest Advanced Cleaning Services, (505) 870-6029 — commercial hood/janitorial; The CoBuilders — national lead-gen platform with a Texas phone; Home Clean Heroes of High Desert, (505) 831-8636 — based in 87112, not an adjacent expansion ZIP for this cell.)
