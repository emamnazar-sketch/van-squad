# Day 65 — South Dakota · Sioux Falls · ZIP 57103 · Handyman

Cell: SD × Sioux Falls × 57103 × "Handyman". Sioux Falls already had 14 handymen in the DB from the 57105 cell (Day 8), so most big names deduped out. No ZIP expansion was needed — 3 qualifying NEW businesses were found serving 57103 / Sioux Falls city-wide. None publishes a ZIP list, so service_zips = ["57103"] for every row.

Insert-ready: 3 · Leads: 1

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| 605 Mobile Services | (605) 812-9102 | Handyman | Sioux Falls | https://605mobileservices.com/ | 605mobileservices@gmail.com — published on its own site https://605mobileservices.com/ | High — own site explicitly offers mobile handyman / honey-do services in Sioux Falls, "We come to you," with phone on the same site | Own website https://605mobileservices.com/ | Name and phone checked against day65-dedupe-names.txt / day65-dedupe-phones.txt and grep of ~/workspace/van-squad/prospecting/ — no match |
| Cooper's Home Repair | (605) 501-7160 | Handyman | Sioux Falls | https://www.coopershomerepair.com/ | — none found on own site or Google listing | High — own site lists "general handyman work" and a Small Home Repairs / punch-list service, crew does free in-person walkthroughs at the home, phone on own site; BBB also lists it under Handyman | Own website https://www.coopershomerepair.com/ and https://www.coopershomerepair.com/service-area/sioux-falls-sd ; BBB listing agrees on phone | Name and phone checked against day65 dedupe files and prospecting grep — no match (unrelated "Cooper's Power Washing" is a different business) |
| Moss Maintenance | (605) 799-3190 | Handyman | Sioux Falls | https://www.mossmaintenance.com | — NOT collected: Michael@MossMaintenance.com appears only on a third-party partner page (amystockberger.com), not on its own site or Google listing, so it does not meet the lead rule | Medium — own site lists handyman-type repairs at customers' homes (drywall, furniture/cabinet, tile, TV mounting, seasonal home watch), but the phone appears only on a public partner listing, not on its own site | Own website https://www.mossmaintenance.com for services; phone from Amy Stockberger Home Support Team partner page https://www.amystockberger.com/moss-maintenance/ | Name and phone checked against day65 dedupe files and prospecting grep — no match |

## Leads (1)
- 605 Mobile Services — 605mobileservices@gmail.com — published on its own website https://605mobileservices.com/

## Excluded / deduped candidates
- **Ace Handyman Services Sioux Falls** — (605) 423-0758 — DUPLICATE: already in DB from the 57105 cell; name and phone in day65 dedupe files.
- **Mr. Handyman of Greater Sioux Falls** — (605) 681-6131 — DUPLICATE: already in DB from 57105; dedupe files.
- **Mullens RPM, Dakota Small Jobs, Cornerstone Handyman Solutions, H & H Mobile Home Service, Craig Stinger Handyman, AAA Handyman Services, Baker's Handyman Service, Handyman Service, Marathon Remodel INC, Carson's Handyman Service, Clean Cut Handyman Services, Rayce's Handyman Service** — DUPLICATES: all already in DB from the 57105 cell; names/phones in dedupe files.
- **Handyman Helper** — EXCLUDED (repeat of Day-8 finding): phone conflict (Google (605) 250-1179 vs other directory copy) and its own/HomeAdvisor copy describes a contractor-matching network ("most trusted source for finding top-notch local contractors," "our network"), i.e. lead-gen, not a single local operator.
- **Handy Ones LLC** — EXCLUDED on service area: Google listing shows a Sioux Falls address and (605) 332-8130, but its own website says it is based in Gettysburg, SD (901 E Blaine Ave, 57442), calls itself "Best Handy Man service in Central South Dakota (Pierre, Onida, Blunt, Gettysburg…)" and lists only central-SD towns as areas covered — Sioux Falls service is NOT confirmed from its own materials.
- **Jabby Handyman** — EXCLUDED on category fit: its own Google/Facebook description says "We specialize in fence and deck construction" — fence/deck is its primary trade; general repairs are secondary. Phone (605) 376-9885 was not a duplicate.
- **Handy Man Home Remodeling Center** — EXCLUDED: retail showroom/store at 910 E 10th St, not a mobile handyman service (same exclusion as Day 8).
- **Handyman Sioux Falls (handymansiouxfalls.net)** — EXCLUDED: no verifiable public phone found (same as Day 8).
- **Dakota Maintenance Inc** — EXCLUDED on category fit (same as Day 8): positions itself as snow removal, lawn care and landscaping / property maintenance, not home-repair handyman work.
- **All Solutions Handyman** — EXCLUDED / near-miss: only a BBB listing found ((605) 366-8317, categories Remodel / Construction / Painting); no own website or own materials confirming a stated handyman service or mobile/on-site work.
- **Polymath Wright LLC** — EXCLUDED: HomeAdvisor/Angi listing describes handyman-for-multiple-small-projects work, but no verifiable public phone was found on any public source checked.
- **Handyman Auto Glass** — EXCLUDED: auto-glass specialty based in Lennox, SD; not home handyman work.
- **ADL Handyman** — EXCLUDED / near-miss (repeat of Day 8): Sioux Falls Google number (605) 728-3276 uncorroborated; its domain now belongs to an unrelated Denver-metro business.

## Dedupe method
Every included name (lowercase) and phone was checked against ~/workspace/van-squad/prospecting/rotation/day65-dedupe-names.txt and day65-dedupe-phones.txt, and grep-searched across ~/workspace/van-squad/prospecting/. No included name or phone matched anywhere.
