# Day 72 — MO / Kansas City / ZIP 64151 / Handyman

Cell: Missouri × Kansas City × 64151 (Parkville / Northland) × "Handyman" (exact label verified in ~/workspace/van-squad/js/data.js).
Date: 2026-12-23 (Day 72 run, rotation 2). Research: public information only — business's own website first, then public listings (Google Business).

**ZIP note:** Only one included business (Good Vibes Handyman Services, 6347 NW 49th St) is addressed in 64151 itself and it is listing-only. The other four are Northland / Kansas City-metro operators in adjacent ZIPs (64154, Gladstone, Liberty) whose own sites state Northland / Greater Kansas City Metro / Kansas City Metro service — i.e. the cell was effectively expanded to adjacent Kansas City ZIPs for website-verified operators, as permitted when 64151 alone yields fewer than 3 website-verified qualifiers. No business self-publishes a ZIP list, so service_zips = ["64151"] only for every included business.

**Count: 5 businesses included.**

## Businesses included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Taskman Home Services LLC | (816) 971-2704 | Handyman | Kansas City | https://www.gotaskman.net/ | — none readable published (own site shows an obfuscated "[email protected]" link; actual address not readable, so none recorded — never guessed) | High — own site: "your go-to partner for all handyman needs in the Northland", home maintenance/repair/remodel at customers' homes, owner Tracy Tomlinson, address 8450 NW Prairie View Rd #1432, Kansas City, MO 64154, phone (816) 971-2704 (Direct) on own site, matching Google listing | Own website; Google listing |
| HandyBros Services LLC | (816) 824-6163 | Handyman | Kansas City | https://www.handybrosservicesllc.com/ | — none published found | High — own site: "SERVICING THE GREATER KANSAS CITY METRO", plumbing/electrical/trim/to-do-list handyman work, reviews describe work done in customers' homes; Google listing: Handyman, 6709 N Wyandotte St, Gladstone, MO, phone + website matching own site | Own website; Google listing |
| Handyman JAK | (816) 297-2887 | Handyman | Kansas City | http://handyman-jak.com/ | jak@handyman-jak.com — own website http://handyman-jak.com/ ("Email: jak@handyman-jak.com") | High — own site: "Northland Handyman / Handyman Liberty MO / Kansas City MO / North of the River", female owned & operated, insured, services performed at customers' homes (painting, wallpaper, cabinets); own site gives "Call or Text: 816-297-2887" — that own-site number is used (Google listing shows a different number, 816-287-2997; own site preferred per brief) | Own website; Google listing (address 600 N Clayview Dr, Liberty, MO) |
| RemodelWise | (816) 301-5076 | Handyman | Kansas City | https://www.remodelwise.com/services/smaller-projects-repairs | contact@remodelwise.com — own website https://www.remodelwise.com/services/smaller-projects-repairs | High — own site page is explicitly "reliable handyman services in Kansas City", honey-do / minor home repairs, on-site walk-through then work in the home, "Serving the Kansas City Metro", phone (816) 301-5076 on own site | Own website |
| Good Vibes Handyman Services | (816) 280-1004 | Handyman | Kansas City | — none found | — none published found | Medium — Google listing only: Handyman category, address 6347 NW 49th St, Kansas City, MO (in/near 64151), local phone; handyman work is performed at customers' homes; no own website found in this run, so on-site wording rests on the listing category | Google listing |

## Published emails / leads (2)

- Handyman JAK — jak@handyman-jak.com — source: http://handyman-jak.com/
- RemodelWise — contact@remodelwise.com — source: https://www.remodelwise.com/services/smaller-projects-repairs
- Taskman Home Services LLC publishes only an obfuscated email link on its own site; the actual address was not readable, so no lead was recorded for it (never guessed).

## Dedupe / exclusion notes

- Dedupe: every included name AND phone was grepped against ALL files in ~/workspace/van-squad/prospecting/ AND checked by name + normalized phone against ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows) — no matches for any of the 5 included businesses (both Handyman JAK numbers, 816-297-2887 and 816-287-2997, were checked).
- **Mr. Handyman of N Kansas City, Liberty and Gladstone — (816) 429-3727 — EXCLUDED:** national franchise.
- **Ace Handyman Services / Westlake Ace Handyman Services — (816) 607-8243 / (816) 945-8591 — EXCLUDED:** franchise chain.
- **House Doctors of Northland KC — EXCLUDED:** franchise chain.
- **Handyman 2 The Rescue LLC — (816) 304-2097 — EXCLUDED, duplicate:** already in the live DB / Day-18 cell (64133 Handyman).
- **The Guys Next Door LLC — (816) 682-8090 — EXCLUDED, duplicate:** already in the live DB / Day-18 cell (64133 Handyman).
- **Moor Maintenance Renovations and Handyman Services — (816) 541-0768 — EXCLUDED, duplicate:** already in the live DB / Day-18 cell.
- **Handyman Jerry KC — EXCLUDED:** own website (handymanjerrykc.com) could not be fetched in this run and no verifiable public phone tied to its own site was found (LinkedIn lists HQ 10805 NW 75th Ter, Kansas City, MO 64152 only); phone not verified, so not included.
- **Skillful Solutions LLC (handyman services) — (816) 206-5433 — EXCLUDED:** listing-only, no own website found; weaker than the included set.
- **My Man Can LLC — (816) 797-5246 — EXCLUDED:** listing-only, no own website found; weaker than the included set.
- **KC Handyman LLC — (913) 263-6573 — EXCLUDED:** Kansas-side (913) number, listing-only, no own website / MO service statement verified.
- **Mr Fix Kansas City Handyman Services — (877) 696-7349 — EXCLUDED:** toll-free number only, Instagram-only presence, no local verifiable phone/website.
