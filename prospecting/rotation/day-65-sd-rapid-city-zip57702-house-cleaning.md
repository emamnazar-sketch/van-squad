# Day 65 — South Dakota × Rapid City × ZIP 57702 × House cleaning

Cell researched 2026-12-16 (Day 65 run). Insert-ready: **3 businesses**, **1 lead**.

Rapid City house cleaning was already covered by the Day 9 ZIP 57701 cell (6 businesses: Lemon Fresh Cleaners, Maid To Clean LLC, Peppermint Cleaning Services, Merry Maids of Rapid City, Apex Cleaning Solutions, Cleaning Quality LLC) — all six were deduped out here. Every candidate below was deduped by name AND phone against `day65-dedupe-names.txt` / `day65-dedupe-phones.txt` and by grep across `~/workspace/van-squad/prospecting/` — no name or phone collisions for any insert. "Sanctuary Cleaning" was skipped per tonight's instruction (already inserted in the Sioux Falls wave).

Expansion note: 57702 itself yielded 1 qualifying NEW business based in the ZIP (HavenWorks Cleaning Co.). To reach 3, the cell expanded to adjacent Rapid City service territory as allowed: Kroeger's Cleaning Service is based in Piedmont (immediately northwest of Rapid City) and its own site lists Rapid City first in its service area; Impressive Cleaning LLC is based on Hansen Ln in adjacent ZIP 57703 and markets residential cleaning across Rapid City. Both serve 57702 homes. None of the three states a ZIP-code service list, so service_zips = ["57702"] for each.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| HavenWorks Cleaning Co. | (605) 524-8443 | House cleaning | Rapid City | https://www.havenworkscleaning.com/ | — none published (contact form / phone only) | High — own website prints the same phone and dedicates a full page to recurring residential, one-time, and deep home cleaning; Google listing agrees on phone | Own website + Google listing |
| Kroeger's Cleaning Service | (605) 209-8725 | House cleaning | Rapid City | https://kroegerscleaningservice.com/ | kroegerscleaningservice@gmail.com — published on the business's own website (https://kroegerscleaningservice.com/) | High — own website prints phone and email and offers "Residential Cleaning: weekly, bi-weekly, monthly and one-time house cleaning customized for your home," locally owned, serving Rapid City | Own website + Google listing |
| Impressive Cleaning LLC | (605) 877-1319 | House cleaning | Rapid City | https://www.impressivecleaningpro.com/ | — none published (contact form only) | Medium — own website confirms residential cleaning for homes, but the phone appears only on its Google listing, not on the fetched own-site pages | Own website + Google listing |

Notes per business:
- **HavenWorks Cleaning Co.** — Locally owned Rapid City cleaner (620 Wayside Dr, Rapid City). Own homepage: "We're a locally owned cleaning company serving Rapid City, South Dakota… regular home cleaning, a detailed deep clean," with a Residential section offering recurring weekly/biweekly/monthly, one-time, and deep cleaning, and "Contact us (605) 524-8443" printed on the site. Its /our-services page details Recurring Residential Cleaning, Residential Deep Cleaning, and Move-In/Move-Out Cleaning for homeowners. Residential in-home service confirmed from the business's own materials.
- **Kroeger's Cleaning Service** — Locally owned, licensed & insured. Own site title: "Kroeger's Cleaning Service | Rapid City & Black Hills Cleaning — Serving Rapid City and the Black Hills"; services include Residential Cleaning ("Weekly, bi-weekly, monthly and one-time house cleaning customized for your home"), move-in/out, and deep cleaning; service-area list names Rapid City first (with Piedmont, Summerset, Sturgis, Box Elder, Black Hawk, Spearfish, etc.); "Call or text 605-209-8725, Email kroegerscleaningservice@gmail.com" printed on the site. Google listing (Piedmont base, 3837 Elk Creek Rd) agrees on the phone. Residential in-home service for Rapid City confirmed from the business's own materials.
- **Impressive Cleaning LLC** — Own website: "Impressive Cleaning, LLC provides a range of cleaning services including post-construction, move in/out, office cleaning, and residential cleaning" and lists "Residential Cleaning, Commercial Cleaning, Office Cleaning, Bi-Weekly Cleaning, Move-in/Move-out Cleaning" with a homeowner testimonial for house cleanings. Google listing (5059 Hansen Ln, Rapid City) prints phone (605) 877-1319 and links the same website; no conflicting number found. Residential in-home service confirmed from the business's own materials; phone is Google-only, hence Medium.

## Leads (1)

- Kroeger's Cleaning Service — kroegerscleaningservice@gmail.com — https://kroegerscleaningservice.com/

## Excluded / deduped candidates

- **The 6 Day 9 Rapid City house cleaners** (Lemon Fresh Cleaners (605) 388-2010, Maid To Clean LLC (605) 219-8151, Peppermint Cleaning Services (605) 646-3085, Merry Maids of Rapid City (605) 301-4203, Apex Cleaning Solutions (605) 608-2850, Cleaning Quality LLC (605) 702-4807) — already in the directory; duplicates by name and phone in the Day 65 dedupe files. Skipped.
- **Sanctuary Cleaning (Sanctuary Cleaning Services, sanctuarycleaningsd.com)** — Rapid City–origin company serving residential homes and short-term rentals, but already inserted tonight in the Sioux Falls wave per the coordinator's instruction. Skipped here.
- **Busy Bee Cleaning Service — Rapid City office** ((605) 718-9137) — name already in the directory via the Sioux Falls unit (Day 8). Same-name dedupe skip (unchanged from Day 9).
- **Touch of Sass** ((605) 381-3413, 7175 Prestwick Rd) — Google listing only; the website on its listing, touchofsass.com, is now a domain-for-sale page, so there are no own materials confirming residential house cleaning. Excluded — fails the own-materials confirmation gate.
- **Touch of Class Cleaning Services** ((605) 391-3567, 5470 Cleghorn Canyon Rd) — single Google listing, no website; the same-name website that surfaces in search belongs to a Michigan business with a different phone. No own materials confirming residential service. Near-miss, excluded.
- **Elite Cleaning Solutions** ((605) 415-7343, 959 Summerfield Dr, 57703) — BBB profile lists it as a cleaning service and its hiring posts mention cleaning residential properties, but it has no website or other own materials confirming a residential house-cleaning offer to customers. Near-miss, excluded. (Not the same business as the unverified "(808)" Elite Cleaning Solutions noted in the Fargo files — different phone, not in the dedupe files.)
- **Tough Cookie Cleaning** ((605) 716-9100) — own materials still describe only a generic "cleaning service in Rapid City and surrounding areas / VETERAN OWNED"; residential house cleaning not confirmed. Excluded (unchanged from Day 9).
- **Zagat Cleaning LLC** ((605) 939-5434) — single Google listing, generic category, no website or description; house cleaning not confirmed. Excluded (unchanged from Day 9).
- **Opalescent Cleaning LLC** — only phone is toll-free (800) 757-6032; no own website. Excluded (unchanged from Day 9).
- **A Plus Cleaning** — single listing with an out-of-state (618) phone; no local operator verified. Excluded (unchanged from Day 9).
- **Alpha Cleaning Inc** ((605) 415-8720, 2033 3rd Ave, 57702) — SBA profile (registration expired) describes a janitorial business; no own website or materials confirming residential house cleaning. Excluded.
- **C Clean Corp** — national facility-cleaning operator with a phone conflict (own site 855-210-3288 vs Google (605) 858-0821). Excluded (unchanged from Day 9).
- **Clean Get Away** — Airbnb/VRBO vacation-rental turnover specialist with an out-of-area (308) phone; not general house cleaning. Excluded (unchanged from Day 9).
- **ProClean, LLC** ((605) 209-8668) — own description: commercial cleaning only. **Tim's Cleaning Service** (rapidcityjanitorial.com) — janitorial/commercial-led. **Executive Cleaning Services (Rapid City)** — own site states it does not service residential properties. Commercial-only, excluded.
- **Fish Window Cleaning** — window cleaning only. **Dyna-Kleen Service Unlimited** — furnace/duct/boiler cleaning. **1st Rapid City Carpet Cleaning** — carpet only, possibly temporarily closed. **Bio-One of South Dakota** — biohazard cleanup, not house cleaning. Excluded.
- **Impression's Cleaning Service, Inc.** (3110 W Saint Louis St, 57702, per a city-data entity list) — no phone, website, or listing with verifiable contact details could be found. Fails the phone-required rule; excluded.
- **Homeaglow / Thumbtack / HomeAdvisor-only pros** (e.g., Zoe Life LLC, Saint's Care, All Pro Services — platform profiles only, no own site with a verifiable public phone and residential confirmation) — platform-only, excluded per rules.

## Cell-result summary

SD × Rapid City × 57702 × House cleaning: **3 insert-ready NEW businesses (2 High, 1 Medium), 1 email lead.** ZIP expansion used and noted above (Piedmont-based Kroeger's and 57703-based Impressive Cleaning, both serving Rapid City / 57702 homes). Territory note: Rapid City residential cleaning is now heavily covered (9 businesses across the 57701 + 57702 cells after this cell); most remaining metro cleaners are duplicates, commercial/janitorial-only, specialty (window/carpet/duct/biohazard), platform-only, or lack own-materials residential confirmation / a verifiable local phone.
