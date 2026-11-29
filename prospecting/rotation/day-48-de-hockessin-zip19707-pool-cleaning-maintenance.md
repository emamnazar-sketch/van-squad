# Day 48 — DE, Hockessin, ZIP 19707, Pool cleaning & maintenance

Cell: State=DE | City=Hockessin | ZIP=19707 | Category="Pool cleaning & maintenance" (exact label, verified in js/data.js)

**Expansion note:** ZIP 19707 itself has no pool-cleaning business based in it that publishes a phone and a residential route. The cell was expanded to adjacent ZIPs in the Hockessin/Wilmington area as instructed. Chlorine Clean Pool Services is based in Wilmington and explicitly lists Hockessin in its own service-area list. Delaware Pool Service LLC is based in adjacent Wilmington ZIP 19810 and is a locally owned weekly residential route operator in Wilmington (its own site does not publish a town-by-town service list; included under the adjacent-ZIP expansion, home city/ZIP noted below). No service ZIPs beyond the target were invented — `service_zips` is `["19707"]` for every business, as none publishes a ZIP list.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / notes |
|---|---|---|---|---|---|---|---|---|
| Chlorine Clean Pool Services | (302) 652-9794 | Pool cleaning & maintenance | Hockessin | https://chlorineclean.com/ | matt@chlorineclean.com — https://chlorineclean.com/ | **High** — own site offers weekly pool cleaning (vacuuming, chemical balancing, skimming, filter checks) for residential properties and explicitly lists Hockessin in "Proudly Serving Northern Delaware" and its FAQ service list; phone on own site | Own website https://chlorineclean.com/ | Not in dedupe baseline (name/phone checked) and no match in prospecting/. Based in Wilmington, DE; serves Hockessin explicitly. |
| Delaware Pool Service LLC | (302) 455-7882 | Pool cleaning & maintenance | Hockessin | https://www.delawarepoolservice.com/ | None published on own site found | **Medium** — own weekly-maintenance page: scheduled weekly visits, testing/chemical balancing, skim/brush/vacuum, "We service in-ground residential pools only", "Locally owned and operated in Wilmington since 2022"; phone and Wilmington, DE 19810 on own site. Included under adjacent-ZIP expansion (19810 is adjacent to 19707); no explicit Hockessin town listing found on its site | Own website https://www.delawarepoolservice.com/weekly-maintenance.html | Not in dedupe baseline (name/phone checked) and no match in prospecting/. Home base: Wilmington, DE 19810. |

## Excluded

- **Hydroscape Pools** — DUPLICATE SKIP: already in the live directory / dedupe baseline as "hydroscape pools" (inserted Day 39, Bensalem cell, phone (267) 573-0405, same website hydroscape-pools.com). Its Delaware office in Newark, (302) 476-4400, explicitly serves Hockessin and lists "Pool Maintenance & Protection", but same business/website = skip per same-name rule.
- **Delmarva Pools** (Wilmington, (302) 499-7946) — own pool-maintenance page states "Pool maintenance services are currently available for existing customers only"; a builder whose cleaning route is not open to new customers does not fit a directory listing for new Hockessin customers. Not counted.
- **Aquatic Management Systems / AMS Pools** (Wilmington 19808, (302) 235-1818) — commercial pool management/lifeguard staffing focus on own site (clubs, apartments, condos, HOA/country-club pools); no residential weekly cleaning route for Hockessin homeowners confirmed.
- **DS Pool Service** (Newark, DE location; (610) 978-5510 listing / (610) 854-9448 on own site) — PA-headquartered (Douglassville, PA), own site describes Southeastern PA & DE generally with no explicit Hockessin/New Castle County residential route list found; conflicting phones across sources. Not counted.
- **Family Pool Maintenance** (302-270-3700) — own site: "Serving Central Delaware with routes focused in Middleton and Dover" — does not serve Hockessin/Northern Delaware.
- **Local Service Group — Pool Cleaning & Maintenance in Wilmington** — lead-gen style listing with 1-800-555-0100 placeholder-style number; excluded as national lead-gen / no local operator.
- **Leslie's Pool Supplies (Wilmington stores), Swift Pools (Newark)** — storefront pool-supply/retail focus; no confirmed residential weekly cleaning route to Hockessin homes from own materials.
- **Rock Water Ponds / AquaReale** — pond and water-feature businesses based/serving Hockessin, not swimming-pool cleaning & maintenance.
- **Glen Mills Pool Service** — no verifiable phone or residential Hockessin service evidence found on its own website (only a boilerplate terms page fetched).

## Leads

| Business | Email | Source URL | City | Category |
|---|---|---|---|---|
| Chlorine Clean Pool Services | matt@chlorineclean.com | https://chlorineclean.com/ | Hockessin | Pool cleaning & maintenance |

Delaware Pool Service LLC publishes no business email on its own site that was found — no lead recorded for it.

## Counts

- Qualifying businesses: **2**
- Leads collected: **1**
- Excluded / duplicate-skipped considered: 9 entries above (including 1 duplicate: Hydroscape Pools)
- Honest shortfall note: Hockessin 19707 is a small residential market; after the adjacent-ZIP expansion only 2 operators met all gates (own-site phone, residential at-home pool cleaning, Hockessin/Wilmington-area service). No padding added.
