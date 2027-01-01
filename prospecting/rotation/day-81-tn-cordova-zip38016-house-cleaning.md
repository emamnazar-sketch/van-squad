# Day 81 — Tennessee | Cordova | ZIP 38016 | House cleaning

Cell: TN / Cordova / 38016 / "House cleaning". Date: 2027-01-01. City field = Cordova for all included businesses (Cordova is a Memphis suburb).

**Adjacent-ZIP expansion note:** Two included businesses are based in Cordova itself / explicitly state Cordova ZIPs. One (Magic Broom) is based in adjacent Germantown and states Shelby County / Memphis-area home service on its own site; Cordova is in Shelby County. No ZIP list is published by Two Maids or Magic Broom, so service_zips = ["38016"] only for those; Fabiola's own page explicitly lists Cordova ZIPs 38016 and 38018.

Deduped against /tmp/vs81/db-names-phones.txt (live DB + tonight's wave 1) AND a grep of ~/workspace/van-squad/prospecting/ — name AND phone checked for every included business, zero matches. Own website / own materials checked first.

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Two Maids of Cordova | (901) 881-0990 | House cleaning | Cordova | https://twomaidsandamop.com/cordova/ | None published on its location page — no email recorded | High — its own Cordova location page confirms residential home cleaning ("schedule a home cleaning service… we help busy families maintain beautiful, clean, and healthy homes"); Google listing gives its local Cordova phone (901) 881-0990 and address 890 Willow Tree Cir, Cordova, TN. Tonight's sibling Memphis cells (38111/38127) excluded it only because it does not serve those ZIPs — Cordova is its home cell. Own page shows only the national (800) line, hence local phone taken from its public listing. | https://twomaidsandamop.com/cordova/ |
| Fabiola's Home Cleaning | (901) 446-4082 | House cleaning | Cordova | https://fabiolashomecleaning.com/memphis-house-cleaning/ | None published — own site shows phone only, no email recorded | High — own site: residential home cleaning serving "Memphis, Arlington, Germantown, Collierville, Lakeland, Cordova and Eads," with its Cordova entry stating "houses plus a large share of apartments and townhomes in the 38016 and 38018 ZIP codes"; phone +19014464082 printed on its own site. | https://fabiolashomecleaning.com/memphis-house-cleaning/ |
| Magic Broom | (901) 446-2442 | House cleaning | Cordova | https://magicbroomco.com/ | magicbroom@magicbroomco.com — own homepage footer (https://magicbroomco.com/) | Medium — own site: home cleaning for Memphis-area homes, "our crew… cleaning your Shelby County… homes," ongoing/seasonal/deep cleaning for homes, with Memphis phone (901) 446-2442 and email on its own site; based in adjacent Germantown (2101 Merchants Row). Kept at Medium because it publishes no explicit Cordova/ZIP list — Shelby County service is the stated evidence. | https://magicbroomco.com/ |

## Dedupe skips (already in DB / tonight's earlier cells — same name or same phone = skip)

- **Memphis Maids ((901) 831-2077)** — SKIP, duplicate: already in the live DB / tonight's wave-1 file.
- **The Cleaning Authority - Memphis ((901) 334-1065)** — SKIP, duplicate: already in the live DB (Day 27 Memphis cell).
- **Molly Maid of Memphis ((901) 425-1078)** — SKIP, duplicate: already in the live DB.
- **Merry Maids of Memphis ((901) 499-4105 in DB)** — SKIP, duplicate by name: already in the live DB.
- **Cleaning Maid Easy ((901) 857-0258)**, **Kimmay Cleaning Services LLC ((901) 578-8361)**, **Hurt Cleaning Services ((901) 531-0631)**, **T&M Clean-Tech Services LLC ((901) 609-5344)** — SKIP, duplicates: all already in tonight's wave-1 DB file via the sibling Memphis 38111/38127 cells, even though Cleaning Maid Easy's own service list includes Cordova.
- **Maids in Pink (Cordova listing, (901) 295-4093)** — SKIP, duplicate by name: "Maids in Pink" already exists in the DB with a different phone ((754) 242-7849); same name = skip under the cell rules. Its own site also currently shows only a "Launching Soon" page, so at-home confirmation from its own materials was weak in any case.

## Exclusions

- **TotalCare Cleaning ((901) 441-9511 on its own Cordova page; (888) 378-7451 nationally)** — EXCLUDED under the standing multi-cell precedent (Days 42, 43, 45, 48, 49, 57, 58, 63, 66, 68, 71, 72, 79 and tonight's 38111/38127 cells): a national multi-market platform (Wyoming LLC, "serving select markets across the U.S.") with no distinct local Memphis operator confirmed. Flagged for the coordinator, as in the sibling cells: its Cordova page is present-tense, explicitly lists 38016/38018/38088, and publishes the local 901 number — if the coordinator overrides the precedent for Memphis, this is the first business to add. Its published email hello@gototalcarecleaning.com was NOT recorded as a lead because the business was excluded.
- **Complete Clean ((901) 233-8804, Cordova)** — EXCLUDED: its own site is air-duct cleaning and mold removal, not general house cleaning.
- **Organize Cleaning ((731) 277-7995)** — EXCLUDED: own Wix site is stale (2020-era copy), publishes no phone on the site, and the only phone is a non-Memphis (731) listing number — no verifiable local phone from its own materials.
- **Clo's Prestigious Cleaning Services ((901) 483-6466), Maid 2 Clean Memphis ((901) 644-7293)** — EXCLUDED: phones appear only in listing aggregators with no verifiable own website/materials confirming residential house cleaning (Day 27 / sibling-cell precedent stands).
- **Crazy Cleanerz ((901) 737-7277, Cordova)** — EXCLUDED: storefront dry cleaner / laundromat, not house cleaning.
- **Fish Window Cleaning, Moore Pressure Power Washing, Caldwell Pressure Washing** — EXCLUDED: window / pressure-washing specialties, not house cleaning.
- **Homeaglow / Thumbtack / Angi** — EXCLUDED as sources/businesses: national lead-gen / referral platforms, no local operator.

## Leads

1 published email collected (see matching -leads.json): Magic Broom — magicbroom@magicbroomco.com, from its own homepage. Emails are leads only — never written to business profiles. Two Maids of Cordova and Fabiola's Home Cleaning publish no email address on the sources checked, so none was recorded for them.

## Files

- day-81-tn-cordova-zip38016-house-cleaning-inserts.json — 3 businesses + 3 listings, validated with python3 -m json.tool
- day-81-tn-cordova-zip38016-house-cleaning-leads.json — 1 lead, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
