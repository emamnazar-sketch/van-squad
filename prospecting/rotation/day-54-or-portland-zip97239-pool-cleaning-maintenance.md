# Day 54 — Oregon / Portland / ZIP 97239 / Pool cleaning & maintenance

Rotation 2. Researched 2026-12-05. Portland pool service is thin in 97239 itself (a largely residential/institutional SW Portland ZIP with few pool operators based in it), so the cell was expanded to adjacent Portland ZIPs and Portland-metro operators whose own materials confirm they serve Portland homes — noted per business below. No business below publishes a list of service-area ZIP codes, so `service_zips` in the inserts file is `["97239"]` only for every business.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Wet Kat Pool LLC | (503) 449-8881 | Pool cleaning & maintenance | Portland | http://www.wetkatpool.com/ | None published | High — own site says it has serviced pools since 2000 and offers maintenance/service; phone corroborated on its Google listing and PoolPad | http://www.wetkatpool.com/ | No match by name or phone in ~/workspace/van-squad/prospecting/ or the live DB (both checked, empty). Portland-based (SE 13th Ave). |
| Superb Pool Service | (971) 500-1876 | Pool cleaning & maintenance | Portland | http://superbpoolservice.com/ | None published | High — own site lists pool cleaning, weekly service and maintenance plans and prints the phone on the site; Portland address | http://superbpoolservice.com/ | No match by name or phone in prospecting files or live DB. Based in adjacent ZIP 97223 (SE 143rd Ave) — expansion beyond 97239, noted. Its own service-area list is city names only, no ZIPs added. |
| Neptune Pools | (503) 218-3305 | Pool cleaning & maintenance | Portland | https://neptuneswimmingpools.com/ | None published | High — own site headlines "Pool Installation, Servicing, and Maintenance," offers routine maintenance, prints the phone, and lists Portland in its serving area | https://neptuneswimmingpools.com/ | No match by name or phone in prospecting files or live DB. Based in Clackamas, serves Portland — metro expansion, noted. |
| Classic Pool Spa & Hearth | (503) 656-0021 | Pool cleaning & maintenance | Portland | https://www.classicpoolandspa.com/ | suzanne@classicpoolandspa.com — published on its own Terms page: https://www.classicpoolandspa.com/terms-and-conditions/ | High — own pool-cleaning services page details residential pool maintenance plans (weekly/biweekly visits, vacuuming, chemistry) serving all of Portland; (503) 656-0021 is the service number on its own About page | https://www.classicpoolandspa.com/pool-cleaning-services/ | No match by name or phone in prospecting files or live DB. Clackamas/Beaverton locations serving Portland — metro expansion, noted. Has showrooms but runs an in-house residential service route, so not a retail-only exclusion. |
| Apollo Pools & Spas LLC | (503) 644-0556 | Pool cleaning & maintenance | Portland | http://apollopools.com/ | None published | Medium — retail store plus service operation: own site offers maintenance/cleaning services and regular maintenance contracts, with on-site service visits and the phone/Portland address (97229) on the site | http://apollopools.com/ | No match by name or phone in prospecting files or live DB. Adjacent ZIP 97229 — expansion, noted. Kept because it has a real service route, not retail-only. |
| Elevated Pool and Spa LLC | (503) 858-8732 | Pool cleaning & maintenance | Portland | — none found — | elevatedpoolcare@gmail.com — published in the business's own listing description: https://dashpages.io/oregon/portland/22 | Medium — no own website found; phone consistent across PoolPad, Swimply and DashPages, and its listing description confirms Portland-based residential/commercial pool cleaning and maintenance | https://dashpages.io/oregon/portland/22 | No match by name or phone in prospecting files or live DB. |

## Exclusions (researched, not included)

- **Cover Care** — national pool-cover service; its Portland address is a downtown suite and no local residential cleaning route was confirmed from its own materials. Excluded as national.
- **MC-POOLS, LLC** (oregonmcpools.com) — own site confirms residential weekly pool maintenance (Hillsboro/Raleigh Hills/Dunthorpe), but no public phone number could be found on its site or in listings. Excluded: no verifiable public phone.
- **B-Rod Pools** (b-rodpools.com) — Portland pool cleaning/repair content on its own site, but no phone number published on the site. Excluded: no verifiable public phone.
- **Brett's Pool Service** — aggregators (Swimply/DashPages) describe weekly maintenance serving Portland, but the phone numbers attached to it conflict across listings and no own website could be verified. Excluded: phone not reliably verifiable.
- **Clear Waters Services** — commercial pool service only (Portland/Beaverton/Hillsboro facilities); not residential home service. Excluded.
- **Progressive Pool Service LLC / Precision Pool and Spa Service** — listing-only (PoolPad/HomeAdvisor), repair-focused, no own website or own materials confirming residential cleaning routes. Excluded.
- **Local Service Group — Pool Cleaning & Maintenance in Portland** — lead-gen listing with a placeholder-style 1-800 number. Excluded as national lead-gen.

## Dedupe summary

- Prospecting folder grep (names + all six phone numbers, both formats): no matches.
- Live DB checks via vs_rest.py for each name (`name=ilike.*…*`) and each phone (`phone=ilike.*…*`): all returned HTTP 200 with `[]`.
- Dedupe skips: **none** — no candidate was dropped as a duplicate.
