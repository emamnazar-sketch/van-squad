# Rotation Day 61 — Wyoming: Casper × Mobile auto detailing × ZIP 82601

- Researched: 2026-12-12 (Day 61 nightly seeding run)
- Cell: Wyoming × Casper × ZIP 82601 × "Mobile auto detailing" (exact category label)
- Note: Casper was covered in rotation 1 for other categories only (82601 Mobile pet grooming, Day 6; 82604 House cleaning, Day 6) — this cell is Mobile auto detailing, a different category, not a re-research of those cells.
- Sources: each business's own website first, then public listings (Google Business place data, Casper Buzz, Fieldd's Casper mobile-detailer list). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.
- Yield: 3 qualifying businesses — a THIN cell. Casper's detailing market is mostly fixed shops (see Excluded). ZIP 82601 yielded exactly 3, so no expansion was required; the adjacent 82604 area was still spot-checked during the sweep (Rk Mobile Detailing, held out — see below).

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Marquez Mobile Auto Detailing LLC | (307) 441-3418 | Mobile auto detailing | Casper | https://marquezautodetailingllc.com/ | — none published (own site shows phone and a Book Now flow only, no readable email address, so none was guessed) | High — own site: "We come to YOU… we bring professional-grade products and tools right to your driveway or parking spot," "As a mobile car detailing service, we offer comprehensive cleaning packages… whether you're at home or the office," phone (307) 441-3418 printed on the page | Business's own website | No name/phone match in prospecting files or live DB (see Dedupe) |
| Express Mobile Detail | (307) 851-3322 | Mobile auto detailing | Casper | — none found | — none found | Medium — Google Business listing at 414 N Beverly St, Casper names the business "Express Mobile Detail," category Auto Detailing Service, phone (307) 851-3322; its own description carried on Casper Buzz ("At Express Mobile Detail we book appointments 24hrs a day… Pick up and Drop off services as well") confirms an appointment-based mobile/pickup model, but no own website could be found, so verification rests on its listing + its published description | Google Business listing + Casper Buzz business description | No exact name/phone match in prospecting files or live DB (see Dedupe) |
| Cowboy Custom Detailing | (307) 337-7592 | Mobile auto detailing | Casper | — none found | — none found | Medium — Google Business listing in Casper, WY with NO street address (service-area style listing), category Auto Detailing Service, phone (307) 337-7592, and Fieldd's Casper list ranks it among the city's mobile auto detailers; no own website could be found, so verification rests on public listings only | Google Business listing + Fieldd Casper mobile list | No name/phone match in prospecting files or live DB (see Dedupe). NOT Cowboy Auto Detailing LLC of Laramie, WY ((307) 314-1248) — a different business, checked and not used |

## Dedupe
- Every included name and phone was grep-checked against all files in ~/workspace/van-squad/prospecting/ on 2026-12-12 and against the live Supabase businesses table via vs_rest.py (name ilike + phone ilike): (307) 441-3418, (307) 851-3322, (307) 337-7592 and the names Marquez Mobile Auto Detailing, Express Mobile Detail, Cowboy Custom Detailing — NO matches in either store.
- Near-name grep hits checked and cleared (different businesses, different names/phones): "Davis Express Mobile Detailing Service LLC" (Huntsville, AL, Day 28 file), "Cha Cha Express Mobile Detailing" (Tampa, FL, Day 32 file), "Toro Marquez Detailing" (Miami, FL, Day 31 file), and an email local-part "Marquez@" belonging to Signature Auto Detail Hawaii (Day 51 file). Live-DB "Express" hits (Idaho Express Detail, Lex Express Detailing, Mobile Detail Express, etc.) and "Cowboy" hits (No Cowboy Services OR, The Cowboys Handyman Service AZ) are all different businesses with different phones.
- No dedupe skips this cell.

## Excluded (checked, did not pass the gates)
- Baileys Auto Solutions LLC, (307) 262-3546, 4641 Pontiac St, Mills, WY — EXCLUDED: its Google description mentions mobile detailing, but its OWN website presents a fixed shop throughout ("FROM OUR SHOP," "Shop services only," gift cards for "shop services") with no come-to-you service — fails the own-materials mobile gate. (Also based in Mills, not Casper.)
- King's Auto Spa By 307 Motors, (307) 337-3830, 1701 E Yellowstone Hwy, Casper, WY 82601 — EXCLUDED: own site: "see us in person! Located inside 307 Motors" — fixed shop, no mobile service.
- Pristine Auto Solutions, (307) 337-3103, 821 E 2nd St, Casper, WY 82601 — EXCLUDED: own site presents a fixed "automotive refinement center" at its 2nd St address; no mobile service.
- ViVE Auto Styling, (307) 337-9573, 1819 E Yellowstone Hwy, Casper, WY 82601 — EXCLUDED: own site: "From our studio at 1819 E Yellowstone Hwy in Casper" — fixed studio for tint/PPF/coatings; no mobile detailing.
- Rk Mobile Detailing, (701) 739-8290, 8500 Airport Pkwy, Casper, WY (82604) — HELD OUT from the 82604 spot-check: mobile is in its name and it has a Booksy booking page, but the Booksy page would not render for verification, its Google listing miscategorizes it as "Beauty Salon," and its only published phone is an out-of-area 701 number — too shaky to seed.
- Degel's Mobile Detailing (Casper) — HELD OUT: appears only on Fieldd's Casper mobile list; no phone, website, or Google listing could be found — fails the verifiable-public-phone gate.
- Exclusive Mobile Details (Casper) — HELD OUT: known only from a job posting ("detailing services directly at our clients' locations," Casper); no public phone or listing could be found.
- Dustline Detail LLC, FastLane Mobile Detailing LLC, LuxeDetailing307, Meag's Detail, J&T Auto Detailing, AK Detailing Services, Phantom Finish (all Casper, from Fieldd's list) — HELD OUT: no verifiable public phone or own materials found for any of them.
- Taterchips Car Detailing, (307) 302-3281, 3530 Big Horn St, Casper — EXCLUDED: fixed street address on its listing; no mobile service confirmed.
- Nelly's Detailing, (307) 337-7777, 228 E 8th St, Casper — EXCLUDED: fixed office address on its listing and flagged "Possibly Temporarily Closed"; no mobile service confirmed from its own materials.
- The Homeboys Detailing Shop, (307) 315-3404, 1111 E B St, Casper — EXCLUDED: a named "Shop" at a fixed address, flagged "Possibly Temporarily Closed"; no mobile service.
- Mobile Detailing Expert, (469) 949-6065, 312 W 2nd St, Casper, WY 82601 — EXCLUDED: national lead-gen style operator claiming 80+ metro areas from a Casper "main office" address with an out-of-area 469 phone — no local operator confirmed.
- National Detail Pros (Casper page) / DetailXPerts (Casper page) — EXCLUDED: national lead-gen booking funnels with toll-free numbers and no local Casper operator.
- Wonder Wash, Let 'Er Buck Car Wash, Wash and Glow Car Wash, Super Tunnel Car Wash (Casper) — EXCLUDED: fixed car-wash facilities, not mobile detailing.

## ZIP note
- Cell ZIP is 82601; exactly 3 qualifying businesses were found, so the ≥3 threshold was met without expanding the batch to 82604. The 82604 area was spot-checked anyway (Rk Mobile Detailing, held out above).
- No included business published any service-area ZIPs of its own, so every service_zips is just ["82601"] — no ZIPs were invented.
- Full set of ZIPs in this batch's service_zips: 82601.

## Email leads
- 0 published emails collected. None of the 3 included businesses publishes a readable email address (Marquez's own site shows phone + booking only; Express Mobile Detail and Cowboy Custom Detailing have no website). The matching -leads.json is therefore an empty array.
- Emails seen on EXCLUDED businesses' own sites (Baileys Auto Solutions, ViVE Auto Styling, King's Auto Spa / 307 Motors) were NOT collected — leads are gathered only for businesses included in the batch.
