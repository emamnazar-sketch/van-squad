# Day 71 — Iowa | Ankeny | ZIP 50021 | House cleaning

Cell: IA / Ankeny / 50021 / "House cleaning" (exact label per task brief)
Date researched: 2026-12-22 (Day 71, rotation 2)
Method: Public information only — business's own website first, then public listings (Google Business). No insertion performed by this worker.

ZIP note: Target ZIP 50021 yielded 4 qualifying businesses, so no expansion to adjacent Ankeny ZIP 50023 was needed. No included business publishes a ZIP-code service list on its own materials (they list cities/areas), so service_zips is ["50021"] only for every entry. Note: Ankeny 50021 Mobile auto detailing and 50023 Pressure washing were covered Day 17 — this is a different category, and no business already in the DB was re-included regardless of category (see Dedupe).

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source |
|---|---|---|---|---|---|---|---|
| Rubio's Services, LLC | (515) 633-7067 | House cleaning | Ankeny | http://rubiosservices.com/ | rubiosservices@gmail.com — https://rubiosservices.com/ | High — Own site says "Based in Ankeny, IA 50021", "service-area business — we come to your property", offers residential cleaning and recurring weekly/biweekly/monthly house cleaning, and prints phone and email on the site | Own website https://rubiosservices.com/ ; Google listing (1311 SE Rio Dr, Ankeny, same phone) |
| Krystal Clean Services | (515) 554-9713 | House cleaning | Ankeny | http://www.krystalcleanservices.com/ | None published found | Medium — Google listing at 114 NW 5th St #203, Ankeny, IA 50021 (in target ZIP) categorizes it as Cleaning Service / Maid & Butler with this phone and its own website; LinkedIn confirms HQ at 114 NW 5th St, Ankeny 50021 — own site itself returned no extractable text in this run, hence Medium | Google listing ; LinkedIn company page (Krystal Clean Subcontracting Services, LLC, Ankeny) ; own website http://www.krystalcleanservices.com/ |
| Diamond House Cleaning Iowa | (515) 513-3187 | House cleaning | Ankeny | https://diamondhousecleaningiowa.com/ | diamondhousecleaningiowa@gmail.com — https://diamondhousecleaningiowa.com/service-areas/house-cleaning-ankeny-iowa/ | High — Own Ankeny page says "If you are in Ankeny, we cover you", Ankeny is "inside our core service area", offers recurring/deep/move-in-out cleaning in Ankeny homes, locally owned (Stephanie Dacey), not a franchise, and prints phone and email on the page; base address is Urbandale, service to Ankeny confirmed from own materials | Own website https://diamondhousecleaningiowa.com/service-areas/house-cleaning-ankeny-iowa/ |
| Rodan Cleaning | (515) 276-1618 | House cleaning | Ankeny | https://www.rodancleaning.com/ | info@rodancleaning.com — https://www.rodancleaning.com/service-areas/house-cleaning-services-ankeny | High — Own Ankeny house-cleaning page says family-owned since 1998, "not a national franchise", cleans homes in Ankeny at the customer's home, and prints phone (515) 276-1618 and email info@rodancleaning.com on the site | Own website https://www.rodancleaning.com/service-areas/house-cleaning-services-ankeny |

## Dedupe

- Grepped every candidate name AND phone against ALL files in ~/workspace/van-squad/prospecting/ AND ~/workspace/van-squad/prospecting/rotation/day71-dump-opening.json (5,929 businesses).
- Result: No matches for any included business by exact name or phone.
- Near-name checks (not duplicates): DB contains "Rubio's Cleaning" — (530) 415-2505, Roseville, CA ZIPs 95661/95678 — a different business with a different name and phone from Ankeny-based Rubio's Services, LLC (515) 633-7067. DB also contains "Krystal Klear Car Detailing" — (864) 766-8126, SC — unrelated to Krystal Clean Services.
- Duplicate exclusions from this grep are listed under Excluded (phClean, The Queen of Clean, Xtreme Services, Des Moines Cleaning Services).

## Excluded

- phClean — (515) 985-2929 in DB (also an Ankeny listing at (515) 954-7521, 114 NW 9th St, Ankeny) — DUPLICATE: same business name already in DB/prospecting (Day 17 Des Moines 50310 cell); skipped per dedupe rule regardless of the second phone.
- The Queen of Clean, LLC — Google listing shows (515) 289-9835 at 629 S Ankeny Blvd, but its own website thequeenofcleania.com prints (515) 528-8723, which is already in the DB as "The Queen of Clean" (Day 17 West Des Moines 50265 cell) — DUPLICATE by own-site phone; skipped.
- Xtreme Services — (515) 420-0440, Ankeny — already in DB (Day 17 Ankeny 50023 Pressure washing cell); skipped regardless of category.
- Des Moines Cleaning Services — (515) 744-8082 — already in DB (Day 17 Des Moines 50312 cell); serves Ankeny but is a duplicate.
- MaidPro Des Moines — (515) 505-3996 — national franchise; excluded.
- Two Maids / Molly Maid / Merry Maids / The Cleaning Authority / ecomaids (Ankeny locations) — national franchises with no distinct local operator confirmed; excluded.
- Stacy's Custom Clean — (515) 865-5177, 1410 SE Cortina Dr, Ankeny — Facebook page is its only web presence found; no own website/materials confirming residential house cleaning at customers' homes (Google categories are janitorial/carpet); not included rather than guessed.
- Humbly Superior Window and Carpet Cleaning — (515) 783-3086, Ankeny — window and carpet cleaning only, not house cleaning.
- Night Shift Central Iowa — (515) 343-9780, Ankeny — commercial janitorial only, no residential house cleaning.
- Central Power Washing — (515) 639-6076 — pressure washing only; also already in DB.
- CJ's Window Cleaning Services — (515) 689-4508 — window cleaning only; also already in DB.
- Homesheen (house-cleaning-services.com, Ankeny page) — (877) 549-4411 — toll-free-only online-booking platform, no local Ankeny operator confirmed; excluded.
- A&M Home And Cleaning Services — 3209 NE 4th Ln, Ankeny 50021 — listing marked Closed; excluded.
- Bio Solution Cleaning Services — Ankeny per a MapQuest-generated blurb only; no verifiable public phone or own website found; excluded.

## Count

- Included: 4 businesses, 4 listings prepared (not inserted).
- Email leads: 3 published addresses collected (see -leads.json).
