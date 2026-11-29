# Day 48 — DE | Wilmington | ZIP 19801 | House cleaning

Cell: State=DE, City=Wilmington, ZIP=19801, Category="House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js).
Date researched: 2026-11-29 (Day 48).
Expansion note: No adjacent-ZIP expansion was needed — 3 qualifying businesses were verified for 19801 itself. 19801 is downtown Wilmington (largely commercial), so the qualifying pool is small: Bruna's own service-area page explicitly lists 19801 among its Wilmington ZIPs, Sunshine Cleaning of Delaware explicitly lists Wilmington among the cities it serves, and Partners & Grime is an owner-run Wilmington business cleaning Wilmington homes. Several other downtown names were excluded (see Excluded) for toll-free-only phones, phone conflicts, commercial-only offers, or house cleaning that could not be confirmed from the business's own materials.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Bruna's Cleaning Service | (302) 500-9137 | House cleaning | Wilmington | https://brunascleaningservice.com/ | info@brunascleaningservice.com — https://brunascleaningservice.com/ (own site footer/contact) | High — family-owned since 2014; own site offers regular/deep/move-in house cleaning at customers' homes, is "Based in Wilmington, Delaware" with its office at 300 Cassidy Dr #305, Wilmington, DE 19804, and its own service-areas page lists Wilmington ZIPs 19801, 19802, 19803, 19804, 19805, 19806, 19808, 19810, 19850, 19899; phone and email printed on own site | Own website (home, services + service-areas pages) | No name/phone match in day-48-dedupe-baseline.json (4,204 live businesses) or in a grep of ~/workspace/van-squad/prospecting/ — a Day-47 Newark batch mentions a listing-only "Bruna cleaning services" in Newark, NJ with no website/phone; different business, not a match. service_zips = the 10 Wilmington ZIPs the business itself publishes |
| Sunshine Cleaning of Delaware | (302) 277-6948 | House cleaning | Wilmington | https://www.sunshinecleaningde.com/ | SunshineCleaningDE@gmail.com — https://www.sunshinecleaningde.com/ (own site homepage + its published cleaning checklist PDF) | High — own site: "Professional House Cleaning, Recurring Cleaning, Deep Cleaning… throughout New Castle and Kent County", "Greenville & North Wilmington's top, most trusted cleaning company", service-city list explicitly includes Wilmington; phone (302) 277-6948 and email printed repeatedly on own site and its checklist PDF | Own website (home page + checklist PDF) | No name/phone match in baseline or prospecting/ grep (baseline "Sunshine Cleaning Service" GA / "Sunshine Cleaning Innovations" NE are different businesses, different phones/states). Phone note: the site's structured footer block shows a different number, 3022290978; the (302) 277-6948 number shown in the site's Phone section and checklist PDF was used. service_zips = ["19801"] only — service areas are named by city, not ZIP |
| Partners & Grime Cleaning Services | (302) 669-8453 | House cleaning | Wilmington | https://partners-and-grime-cleaning-services-llc.vercel.app/ | None published found | High — own site: "Residential and commercial cleaning across Wilmington and New Castle County", standard/deep/move-out/recurring house cleaning at customers' homes, "owned and run by Gernail Limberry… a Black-owned, women-owned Wilmington business, not a faceless franchise", phone (302) 669-8453 printed repeatedly on own site | Own website | No name/phone match in baseline or prospecting/ grep. No email is published on the own site checked — none recorded, none guessed. service_zips = ["19801"] only — service area is named by city/county, not ZIP |

## Excluded

- Clean Home Experts (cleanhomeexperts.com; Google listings at 824 N Market St / 919 N Market St, Wilmington) — EXCLUDED: phone conflict with no clear local operator — its own website publishes (360) 644-7429 (a Washington-state area code) while its Google listings show two different Wilmington numbers, (302) 394-7092 and (302) 364-2332; multi-state NJ/PA/DE booking platform with no identifiable local operator.
- Nova Cleaning (novaservicescleaning.com, (302) 703-5311) — EXCLUDED: its own Delaware page recycles Bruna's Cleaning Service's office address ("300 Cassidy Dr #305") as if it were a town and carries a review naming Bruna's staff ("Gabby and Bruna are awesome!!"); a distinct, verifiable local operator could not be confirmed from its own materials.
- TotalCare Cleaning (totalcarecleaning.com Wilmington page) — EXCLUDED: its own page is written in future tense ("TotalCare Cleaning will service Wilmington", "will offer three services") and publishes no public phone on the page checked; no verifiable public phone.
- Black Glove Cleaning Collective (1201 N Market St, Wilmington, (302) 407-0224, BookingKoala site) — EXCLUDED: its own site is a generic cleaning booking page; residential/house cleaning at customers' homes is not confirmed from the business's own materials.
- Exclusive Cleaning / Exclusive Cleaning with Kay (300 Delaware Ave, Wilmington) — EXCLUDED: toll-free-only phone, (888) 297-9257.
- MoveTime 4U Enterprise (Wilmington) — EXCLUDED: toll-free-only phone, (801) 843-4633, and a moving-led business, not a house-cleaning operator.
- Bravo cleaning / Ricarda Bravo cleaning (N Franklin St, Wilmington, (302) 507-6085) — EXCLUDED: its own site frames the business as commercial/office cleaning in Wilmington; residential house cleaning is not confirmed from its own materials (a single template "Domestic Cleaner" line only).
- H&G Pristine Cleaning Services (New Castle, DE, (302) 533-8247) — EXCLUDED for this cell: residential cleaning is confirmed on its own site, but it is New Castle-based and its own site claims only the "Delaware Area" — Wilmington service is not confirmed from its own materials.
- Val's Cleaning Service (HomeAdvisor) — EXCLUDED: Pennsylvania operator serving Bucks/Montgomery/Chester and Delaware County, PA — not Delaware-state/Wilmington; no own website/phone verified.
- ServiceMaster TBS - Delaware, MaidPro, Merry Maids, Molly Maid, The Maids, Homeaglow — EXCLUDED per rules: national franchise systems / national lead-gen platform with no local operator identity for this cell.
- Janitol Cleaning Service & Moving ((302) 547-3685), Fran's Slam Cleaners ((302) 416-1146), Makala's Help ((302) 563-6561), InterClean ((302) 212-4496), Robles cleaning ((913) 310-7214) — EXCLUDED: listing-only Wilmington names with no verifiable own website/materials confirming house cleaning at customers' homes in this run.

## Leads summary

2 published business emails collected (see matching -leads.json), both from the businesses' own websites:
- Bruna's Cleaning Service — info@brunascleaningservice.com (own website footer/contact, https://brunascleaningservice.com/)
- Sunshine Cleaning of Delaware — SunshineCleaningDE@gmail.com (own website, https://www.sunshinecleaningde.com/)

Partners & Grime Cleaning Services publishes no email on its own site — none recorded, none guessed. Emails are leads only — never written to business profiles.

## Counts

- Qualifying businesses found and included: 3 (3 High, 0 Medium confidence)
- Listings in inserts file: 3 (one per business, title "House cleaning in Wilmington")
- Email leads: 2
- Duplicates skipped: 0 (all candidates checked against day-48-dedupe-baseline.json — 4,204 live DB businesses — and a grep of ~/workspace/van-squad/prospecting/; near-name Sunshine/Black Gloves entries are different businesses in other states with different phones)
- Excluded candidates: 11 entries above
- ZIP expansion: none needed (19801 yielded 3 qualifying businesses)
