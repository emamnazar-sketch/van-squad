# Day 65 — South Dakota × Sioux Falls × ZIP 57104 × House cleaning

Cell researched 2026-12-16 (Day 65 run). Insert-ready: **3 businesses**, **3 leads**.

Sioux Falls house cleaning is already heavily covered (19 businesses added on Days 8–9 across ZIPs 57103 / 57106 / 57110). Every candidate below was deduped by name AND phone against `day65-dedupe-names.txt` / `day65-dedupe-phones.txt` and by grep across `~/workspace/van-squad/prospecting/` — no name or phone collisions for any insert. No ZIP expansion was needed: 3 qualifying NEW businesses were found for the 57104 cell. None of the three businesses states its own service-area ZIP list, so service_zips = ["57104"] for each.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Elevate Cleaning Co. | (605) 610-8439 | House cleaning | Sioux Falls | https://elevate-cleaning-co-llc.square.site/ | natasha@elevatecleaningcosd.com — Amy Stockberger Real Estate vendor directory profile of the business (https://www.amystockberger.com/elevate-cleaning-co/) | Medium — own booking site confirms home cleaning (Deep, Recurring, Move-In/Out) and "Locally Owned," but the phone appears only in the vendor directory profile, not on the fetched own-site pages | Own site (Square) + Amy Stockberger Real Estate directory |
| Horizon Cleaning LLC | (605) 501-3503 | House cleaning | Sioux Falls | https://site-afhrkg0jk.godaddysites.com/ | horizoncleaning@horizoncleaning.com — Amy Stockberger Real Estate vendor directory profile of the business (https://www.amystockberger.com/horizon-cleaning/) | High — own website prints the same phone (+1 605 501 3503) and states "professional residential and commercial cleaning services in Sioux Falls… come home to a clean, comfortable space"; directory agrees on phone and lists standard/deep/move-in/move-out home cleaning | Own website + Amy Stockberger Real Estate directory |
| Sioux Falls Commercial Cleaning | (605) 731-9331 | House cleaning | Sioux Falls | https://siouxfallscommercialcleaning.com/ | info@siouxfallscommercialcleaning.com — published in the footer of the business's own website (https://siouxfallscommercialcleaning.com/) | Medium — own website carries a dedicated "Residential Cleaning" service and the homepage offers "residential cleaning" alongside its commercial programs, with phone and email printed on the site; residential is a secondary program on a commercial-led business, hence Medium | Own website |

Notes per business:
- **Elevate Cleaning Co.** — Owner-led, locally owned Sioux Falls cleaner. Its own Square booking site lists Deep Cleaning, Recurring Cleaning, and Move-In/Out Cleaning for homes ("a clean home is just the beginning… helping your home feel cared for"). The Stockberger Home Support Team directory profile describes deep / recurring / move-in-out / new-homeowner cleaning for Sioux Falls homeowners and prints phone (605) 610-8439 and the email above. Residential in-home service confirmed from the business's own materials.
- **Horizon Cleaning LLC** — Own GoDaddy website: "We offer professional residential and commercial cleaning services in Sioux Falls and surrounding communities. We make it easier to come home to a clean, comfortable space," with Phone: +16055013503 printed on the site. The Stockberger directory profile agrees on the phone and describes standard, deep, move-in, and move-out cleaning for Sioux Falls homes. Residential in-home service confirmed on the business's own website.
- **Sioux Falls Commercial Cleaning** — Locally owned (604 S. Charlotte Ave, Sioux Falls, SD 57103), insured & bonded. Its own website's service menu includes a dedicated Residential Cleaning program and its homepage states it offers "post-construction, move-out, and residential cleaning" across the Sioux Falls metro; phone 605.731.9331 and email info@siouxfallscommercialcleaning.com are printed in the site footer. It is NOT commercial-only — residential cleaning is a named, offered service — so it qualifies for this residential cell at Medium confidence.

## Leads (3)

- Elevate Cleaning Co. — natasha@elevatecleaningcosd.com — https://www.amystockberger.com/elevate-cleaning-co/
- Horizon Cleaning LLC — horizoncleaning@horizoncleaning.com — https://www.amystockberger.com/horizon-cleaning/
- Sioux Falls Commercial Cleaning — info@siouxfallscommercialcleaning.com — https://siouxfallscommercialcleaning.com/

## Excluded / deduped candidates

- **All 19 Sioux Falls house cleaners already in the directory** (Day 8, 57103: The Cleaner, Siouxland Cleaning LLC, Molly Maid of Sioux Falls, Cleaning by Judy, Busy Bee Cleaning Service, Umi Cleaning Services, Diaz Cleaners LLC, Sunrise Cleaning, Heavenly Clean, Hilda's Cleaning Services, Jolene Mills Cleaning Services, Impeccable Shine, Kurtz Cleaning; Day 8, 57106: Peachy Clean LLC, The Cleaning Company, Diamond Domestics Cleaning; Day 9, 57110: Emerald Cleaning of Sioux Falls, 12-15 Cleaning, C&C Cleaning) — duplicates by name and/or phone in the Day 65 dedupe files; skipped.
- **Lemon Fresh Cleaners (Sioux Falls location, lemonfresh.us)** — the Sioux Falls owner story is on the brand's own site, but the name "Lemon Fresh Cleaners" and the brand phone (605) 388-2010 are already in the directory via the Day 9 Rapid City cell — duplicate by name; skipped.
- **605 Cleaning Services** — (605) 900-6207 is new, but its own website (605cleaning.com, re-fetched this run) is window cleaning / pressure washing / gutters / solar panels / air ducts only; no house cleaning service on its own materials. Excluded (unchanged from Day 8).
- **Let It Shine** — (605) 940-5982, Google listing only again this run; its own website (letitshinecleaningsd.com) still could not be retrieved, so no residential confirmation from its own materials. Near-miss, excluded (unchanged from Days 8–9).
- **Spic n span cleaning** — (605) 215-7179, single Google listing, no website or own materials confirming residential house cleaning. Excluded (unchanged).
- **A-Z cleaning Sioux falls** — (605) 377-5540, Google listing only, no own materials confirming residential house cleaning. Excluded (unchanged).
- **Daisy Simply Clean LLC** — (605) 610-6618 is Google-only and its categories include "Carpet & Flooring Store"; house cleaning could not be confirmed from its own materials. Near-miss, excluded (unchanged from Day 8).
- **Sparkle Cleaning & Disinfecting Solution (Sparkle LLC)** — Google Business profile describes residential + commercial cleaning in Minnehaha County / Sioux Falls 57107, but no public phone number could be found in any source. Fails the phone-required rule; excluded.
- **EV of South Dakota - Natural Cleaning Solutions** — (605) 368-1656; its own Wix site and listing describe in-home demonstrations of a cleaning system and household-supplies/retail categories — a product/demo business, not a house-cleaning service. Excluded.
- **Best Choice Cleaning & Restoration / Xtremely Clean** — carpet, duct, tile, and water-restoration specialists, not general house cleaning. Excluded.
- **All Clean** — commercial janitorial only per its own site (unchanged from Day 9). **For seasons Cleaning (Four Seasons)** — own site: "trusted commercial cleaning experts." Commercial-only; excluded.
- **Wax On Wax Off** — auto detailing. **Michael Junk** — junk removal. **Homeaglow / Thumbtack-only pros** (e.g., Nya's Cleaning Services, EliteSpark LLC, Elvira cleaning services LLC, Clean Girl Revival — platform profiles only, no verifiable public phone on an own site/listing) — platform-only, excluded per rules.
- **Merry Maids of Sioux Falls** — permanently closed (unchanged). **Clean Rite LLC, Property Groomers LLC, S&S Cleaning Services, American Maids LLC, Kierra Keeps Clean, The Aligned Home LLC** — re-checked; still no verifiable public phone. Excluded (unchanged).

## Cell-result summary

SD × Sioux Falls × 57104 × House cleaning: **3 insert-ready NEW businesses (1 High, 2 Medium), 3 email leads.** No ZIP expansion needed. Territory note: Sioux Falls residential cleaning is now very heavily covered (22 businesses across 57103/57104/57106/57110 after this cell); most remaining metro cleaners are duplicates, commercial-only, carpet/restoration specialists, closed, platform-only, or lack a verifiable public phone / own-materials residential confirmation.
