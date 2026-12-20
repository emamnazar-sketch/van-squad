# Day 69 — Texas, Waco · ZIP 76712 · House cleaning

Cell researched 2026-12-20 (Day 69 run, Texas rotation 2). Insert-ready: **7 businesses**, **3 leads**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js (`{ name: 'House cleaning', ... }`).
ZIP note: 76712 is Woodway / west Waco. Two businesses are based in the target ZIP itself (Brazos — own-site address in 76712; Sparkling Homes — listing address in 76712), Sally's own site explicitly lists 76712 in its service ZIPs, and Maid My Home serves Woodway/Waco. Two are based in adjacent Waco ZIPs in the same city (English Maids 76706, Merry Maids 76710) and serve all of Waco — noted per business, with the adjacent ZIP added to service_zips only where their own materials state that base. No ZIPs were invented.
Dedupe: grepped all prior files in ~/workspace/van-squad/prospecting/rotation/ for every name and phone below — no collisions. The only name hit was a different "Sparkling Homes" in Martinsburg, WV (different phones/site), not this Waco business.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Brazos Cleaning Services | (254) 412-4508 | House cleaning | Waco | https://www.brazoscleaningservices.com/ | Brazoscleaningservices@yahoo.com — https://www.brazoscleaningservices.com/ | High — own site says "Reliable house cleaning serving the greater Central Texas area", offers home cleaning in homes, prints "call us at (254) 412-4508" (matching its Google listing) and its own contact address "134 Dosher Ln, Woodway, TX 76712" — the target ZIP itself; a second number (254) 666-6737 also appears in its contact block, the 412-4508 number was used because its quote section and Google listing agree on it | Own website https://www.brazoscleaningservices.com/ |
| Sparkling Homes and Offices | (254) 366-3695 | House cleaning | Waco | None found | None published found | Medium — Birdeye listing address "211 Partners Rd, Waco, TX, 76712" (target ZIP) with phone (254) 366-3695, and its own listing description says "We clean Homes and Offices weekly, biweekly, monthly and one time cleanings… started cleaning homes" in 2000; marked Medium because no business-owned website was found to confirm it directly | Birdeye https://reviews.birdeye.com/sparkling-homes-and-offices-156204331686086 ; Google listing |
| Sally's Maid Service | (254) 262-0800 | House cleaning | Waco | https://sallysmaidservice.com/ | None published found | High — own site title "Professional house cleaning and maid service in Waco, TX… recurring house cleaning (weekly, bi-weekly, monthly)", prints (254) 262-0800 on its own pages, and its own Hewitt page lists its service ZIPs as "76643, 76655, 76706, 76712" — the target ZIP explicitly | Own website https://sallysmaidservice.com/ and https://sallysmaidservice.com/hewitt-tx-professional-house-cleaners/ |
| English Maids | (254) 235-6373 | House cleaning | Waco | http://www.englishmaids.biz/ | info@englishmaids.biz — http://www.englishmaids.biz/ | High — own site says "your local Waco Residential & Commercial Cleaning Service… recurring maid visits or a one-time deep clean" in homes, prints "Waco - 254.235.6373" and the email on its own site, and lists Woodway among its Waco service communities; base address 635 N Robinson Dr, Waco, TX 76706 is an adjacent-ZIP expansion (same city) | Own website http://www.englishmaids.biz/ |
| Merry Maids of Waco | (254) 330-8843 | House cleaning | Waco | https://merrymaids.com/home-cleaners-waco-tx | None published found | High — own Waco page offers weekly/biweekly/one-time house cleaning and deep cleaning in Waco homes, and prints the local number 254.330.8843 (not the national 888 number, which was not used) with address "3729 W Waco Dr, Waco, TX 76710" — adjacent-ZIP expansion, same city; independently owned and operated franchise per its own page | Own website https://merrymaids.com/home-cleaners-waco-tx |
| Molly Maid of Greater Waco | (254) 708-0829 | House cleaning | Waco | https://www.mollymaid.com/locations/greater-waco/?cid=LSTL_MLY000192 | None published found | Medium — Google listing for its own location page describes it as "Locally owned and operated… earning trust in Woodway for over 40 years, with customized and deep cleaning plans" for homes, address 146 Midway Center, Woodway, TX (76712 area) with phone (254) 708-0829; marked Medium because mollymaid.com could not be fetched directly in this run, so the phone rests on the public listing for its own location page | Google listing for https://www.mollymaid.com/locations/greater-waco/ |
| Maid My Home - McLennan County | (254) 452-5484 | House cleaning | Waco | https://www.maidmyhome.com/franchises/mclennan-county | mclennancounty@maidmyhome.com — https://www.maidmyhome.com/franchises/mclennan-county | High — own McLennan County page offers "House Cleaning… weekly, biweekly, or monthly" plus deep/move cleaning, says it serves "Downtown Waco, Woodway, Hewitt, or Robinson", names its founder, and prints (254) 452-5484 and the email in its own footer | Own website https://www.maidmyhome.com/franchises/mclennan-county |

## Leads (3)

- Brazos Cleaning Services — Brazoscleaningservices@yahoo.com — https://www.brazoscleaningservices.com/
- English Maids — info@englishmaids.biz — http://www.englishmaids.biz/
- Maid My Home - McLennan County — mclennancounty@maidmyhome.com — https://www.maidmyhome.com/franchises/mclennan-county
The other four publish no readable email on the pages checked.

## Dedupe / exclusion notes

- **Discreet Clean** (biohazard cleaning), **Wacotown Washers / Washer Power / Radiant Softwash / Chaos Power Washing** (pressure washing / exterior), **A-1 Janitor & Carpet Cleaning** (janitorial/carpet, no residential house-cleaning confirmation from its own materials) — excluded on category fit.
- **Vic-Mar Window and House Cleaning, Top Tier Cleaning and Handyman Services, Housekeeping at its Best, Waco Maids, Sweepmyhome, Leslie Cleans Waco, Chore Me Services** — Waco listings with local phones but no business-owned website/materials found to confirm residential in-home house cleaning. Excluded on verification.
- **Two Maids (Temple)** — its own Temple page serves Waco among other cities, but it is a Temple-based operation with no Waco location verified; not counted for this Waco cell.
- **The Cleaning Authority** — no Waco location found (nearest hiring postings were Salado/Killeen–Temple). Excluded: no local Waco operator verified.
- National lead-gen / call-center listings (Handy, Homeaglow, Angi matches) excluded per rules; no toll-free-only business was included (Merry Maids' local 254 number was used, not its 888 number).

## Cell-result summary

TX × Waco × 76712 × House cleaning: **7 insert-ready NEW businesses (5 High, 2 Medium), 3 email leads.** Adjacent-ZIP expansion within Waco (76706, 76710) was used for two businesses based there, as noted above.
