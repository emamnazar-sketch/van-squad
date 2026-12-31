# Day 80 — Kentucky | Louisville | ZIP 40208 | Pressure washing

Cell: KY / Louisville / 40208 / "Pressure washing" (exact label verified in ~/workspace/van-squad/js/data.js). 5 qualifying businesses found — no adjacent-ZIP expansion was needed for the count; all five serve Louisville city-wide (including 40208, the Old Louisville / University area) from their own materials. Each was verified from its own website first (pressure/soft washing performed at customers' homes/properties in Louisville), then deduped against the live-DB dump at /tmp/vs80/db-names-phones.txt (name AND phone checked) and a grep of ~/workspace/van-squad/prospecting/ — no name or phone matches for any included business.

## Included (5)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Hydro Solutions Power And Soft Washing LLC | (502) 599-0987 | Pressure washing | Louisville | https://kypressurewashing.com/ | None published on own site (phone / quote form only) | High — own site: professional pressure & soft washing for Louisville homes and businesses (house washing, driveways, decks, roofs) performed at the customer's property, phone 502-599-0987 printed repeatedly on the site, own address 612 N English Station Rd #12, Louisville, KY 40223 on the site | https://kypressurewashing.com/ |
| HydroCleanerz | (502) 416-3276 | Pressure washing | Louisville | https://www.hydrocleanerz.com | info@hydrocleanerz.com — own site contact block (https://www.hydrocleanerz.com) | High — own site: Louisville-based team offering residential and commercial pressure washing at customers' properties (plus curbside bin cleaning), "Give Us a Call: 502-416-3276" on the site, own address 1300 Crosstimbers Dr, Louisville, KY 40245, email on own site | https://www.hydrocleanerz.com |
| Powell's Pressure Washing | (502) 888-7100 | Pressure washing | Louisville | https://www.powellspressurewashing.com/ | None published as an address on own site ("Email Us" link only, no address shown) | High — own site: soft washing for home exteriors and pressure washing for driveways/patios at residential and commercial properties across the Louisville Metro, phone (502) 888-7100 and own address 2700 Holloway Rd, Louisville, KY 40299 on the site | https://www.powellspressurewashing.com/ |
| TLC Pressure Washing | (502) 645-5810 | Pressure washing | Louisville | https://www.tlclouisville.com/ | None published on own site (phone / estimate form only) | High — own site: owner-operated pressure washing and soft washing for homes and businesses across Greater Louisville, owner Tanner on every job, phone (502) 645-5810 on the site | https://www.tlclouisville.com/ |
| Longevity Power Wash | (502) 276-6309 | Pressure washing | Louisville | http://www.longevitypowerwash.com/ | None found published | Medium — own site confirms residential/commercial powerwashing and soft wash in Louisville (est. 2016, Louisville-based, BBB-listed Louisville address 312 S 4th St Ste 700, Louisville, KY 40202 — adjacent to 40208), but its own site's fetched text carries no phone; the phone (502) 276-6309 comes from its public Google/BBB listings, hence Medium | http://www.longevitypowerwash.com/ (services) + BBB/Google listing (phone) |

service_zips notes: Hydro Solutions = [40208, 40223] (target ZIP + its own stated Louisville address ZIP); HydroCleanerz = [40208, 40245]; Powell's = [40208, 40299]; TLC = [40208] (no ZIP list published; Greater Louisville-wide service stated); Longevity = [40208, 40202] (target ZIP + its BBB/SOS-listed Louisville address ZIP).

## Dedupe / exclusion notes

- **Already in the live DB (skipped as duplicates, from the Day-26 Louisville 40241 pressure-washing cell and other Louisville cells):** EasyPro Property Services ((502) 732-6363), Island Exterior Services ((502) 676-8469), Louisville Housewash ((502) 777-8024), ShineBrite Solutions ((502) 799-5074) — all present by name and phone in /tmp/vs80/db-names-phones.txt; not re-researched for inclusion.
- **Freeman's Pressure Washing ((502) 314-9009, housewashky.com)** — EXCLUDED: its own site again returned HTTP 404 on fetch (same result as Day 26), so services/phone could not be confirmed from its own materials.
- **Garrett's Pressure Washing ((502) 767-3236)** — EXCLUDED: public listings conflict on its phone ((502) 767-3236 vs (502) 369-1676) and its base is Shelbyville, KY; phone could not be reconciled from its own materials (same exclusion as Day 26 Lexington cell).
- **Flawless Finish Pressure Washing** — EXCLUDED: the Louisville listing traces to a Mishawaka, IN operator ((574) 286-5700, Indiana service-area list); no Louisville-based own website/phone verifiable.
- **First Response Pressure Washing ((502) 427-1090)** — EXCLUDED: based in Mt. Washington, KY (not Louisville), and the near-identical name "First Response Pressure Wash" ((813) 600-8043, Tampa) is already in the live DB — skipped to avoid a same-name collision.
- **Men In Kilts** — EXCLUDED: national franchise; only toll-free numbers ((888) 292-1176 / (844) 541-7164) found, no local Louisville number.
- **Advance Pressure Washing and Lawn Care ((812) 510-5335)** — EXCLUDED: based in Jeffersonville, IN, not Louisville.
- **PowerWash 502** — EXCLUDED (as on Day 26): no verifiable business website of its own found (listing only).

## Leads

1 published email collected (see matching -leads.json): HydroCleanerz (info@hydrocleanerz.com, from its own website contact block). Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40208-pressure-washing-inserts.json — 5 businesses + 5 listings, exact coordinator shape.
- day-80-ky-louisville-zip40208-pressure-washing-leads.json — 1 lead.
