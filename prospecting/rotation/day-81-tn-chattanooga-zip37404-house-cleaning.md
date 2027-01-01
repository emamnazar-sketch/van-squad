# Day 81 — Tennessee | Chattanooga | ZIP 37404 | House cleaning

Date: 2027-01-01. Cell: TN / Chattanooga / 37404 / "House cleaning".
Note on coverage: 37404 itself is thin for own-website residential cleaners (the ZIP's best-known residential cleaner, Scenic City Cleaning Company at 1089 Bailey Ave Ste B-10, Chattanooga, TN 37404, is already in the live DB from Day 27 — duplicate, skipped below). The cell therefore expands to adjacent Chattanooga ZIPs in the same city (37411 Brainerd corridor), per the brief's expansion rule — all four included businesses confirm Chattanooga / East Brainerd house cleaning at customers' homes from their own materials, and service_zips = ["37404"] only (none publishes a ZIP list).
Dedupe: name AND phone checked against /tmp/vs81/db-names-phones.txt and grep of ~/workspace/van-squad/prospecting/. Rotation-1 Chattanooga cells (37421 House cleaning, 37415 detailing, 37403 pressure washing) checked carefully — no included business duplicates those inserts.

## Included (4)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Home Clean Heroes of Chattanooga | (423) 933-3930 | House cleaning | Chattanooga | https://homecleanheroes.com/chattanooga/professional-one-time-clean-in-chattanooga/ | chattanooga@homecleanheroes.com — own Chattanooga page footer/contact block on the source URL | High — own Chattanooga page: professional one-time/recurring house cleaning for homeowners across Chattanooga, bonded/insured background-checked cleaners at homes, phone 423-933-3930 and email on the page itself; hiring materials state crews clean homes throughout greater Chattanooga including East Brainerd | https://homecleanheroes.com/chattanooga/professional-one-time-clean-in-chattanooga/ |
| Molly Maid of Chattanooga | (423) 829-1035 | House cleaning | Chattanooga | https://www.mollymaid.com/locations/chattanooga/?cid=LSTL_MLY000192 | None published | Medium — own Chattanooga location pages: locally owned/operated, recurring/customized/deep house cleaning at homes, "proud to clean your home if you live in the Chattanooga area … including Hixson, East Brainerd," free in-home estimates, address 5600 Brainerd Road A20, Chattanooga, TN 37411 (adjacent ZIP) and phone (423) 829-1035 on its location/Google listing; graded Medium because its main location page could not be fetched directly in this run (verified via its own indexed location/service pages and Google listing) | https://www.mollymaid.com/locations/chattanooga/?cid=LSTL_MLY000192 |
| Chattanooga Cleaning Company | (423) 298-2721 | House cleaning | Chattanooga | https://www.chattanoogacleaningcompany.com/ | None published on own site | Medium — own site: residential-cleaning service, mission "to offer personalized cleaning and housekeeping services to our clients to keep their homes clean," locally owned, based on Brainerd Road (5892 Brainerd Rd per Google listing); graded Medium because the fetched own-site pages show no phone — phone (423) 298-2721 is from its public Google listing | https://www.chattanoogacleaningcompany.com/ |
| Well Done Cleaning Co. | (941) 422-3286 | House cleaning | Chattanooga | https://welldonecleaning.co/recurring-house-cleaning-chattanooga-tn/ | None published on own site | Medium — own Chattanooga page: weekly/biweekly/monthly recurring house cleaning across Chattanooga & Hamilton County, deep-clean first visit at homes, service-area list includes Chattanooga and East Brainerd, phone (941) 422-3286 published on the page; graded Medium because the phone is a non-local (941) area code despite the Chattanooga-specific own site | https://welldonecleaning.co/recurring-house-cleaning-chattanooga-tn/ |

## Skips / duplicates (name or phone already in DB or prospecting)

- Scenic City Cleaning Company — (423) 800-5967 — DUPLICATE: already in live DB (Day 27, 37421 cell), although based in 37404 itself.
- Scenic City Sparkle — (423) 653-0515 — DUPLICATE: already in live DB (Day 27).
- Nooga Home Cleaning — (423) 218-6900 — DUPLICATE: already in live DB (Day 27).
- Clean Chatt Fresh — (423) 785-6360 — DUPLICATE: already in live DB (Day 27).
- Two Maids Chattanooga — (423) 894-0346 — DUPLICATE: already in live DB.
- MaidPro Chattanooga — (423) 244-0414 — DUPLICATE: already in live DB.
- Merry Maids of Chattanooga — (423) 205-2854 — DUPLICATE: already in live DB.
- The Cleaning Authority - Chattanooga — (423) 482-0736 — DUPLICATE: already in live DB (its own served-ZIP list already includes 37404).

## Exclusions

- The Standard Cleaning Company ((423) 834-2317) — EXCLUDED: own site is recurring commercial + post-construction cleaning only, no residential house cleaning.
- Cleaning Solutions / cleaningsol.com ((423) 933-1663) — EXCLUDED: fetched own homepage is commercial-focused (medical/office), residential confirmed only in its page title, and no phone appears on the fetched own-site page — residential at-home cleaning not sufficiently confirmed from its own materials.
- MaidThis Cleaning of Chattanooga, Clean My Pad Connect, Homeaglow — EXCLUDED: cleaner-matching / lead-gen platforms, no single local operator.
- Wipe It Down Cleaning Solutions ((423) 605-3677) — EXCLUDED: no own website found in this run; Google/social listings only (also excluded Day 27 on the same ground).

## Leads

1 published email collected (see matching -leads.json): Home Clean Heroes of Chattanooga — chattanooga@homecleanheroes.com, from its own Chattanooga page. Emails are leads only — never written to business profiles.
