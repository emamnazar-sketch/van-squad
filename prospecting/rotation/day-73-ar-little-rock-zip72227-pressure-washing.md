# Rotation Day 73 — Arkansas: Little Rock × Pressure washing × ZIP 72227

- Researched: 2026-12-24 (nightly rotation, Day 73, Rotation 2, Arkansas)
- Count: 4 businesses
- Category label: "Pressure washing" (exact label, verified in ~/workspace/van-squad/js/data.js)
- Sources: each business's own website first, then public listings. Public information only.
- Status: PREPARED, NOT INSERTED — batch files only; the coordinator inserts centrally.

## ZIP note
ZIP 72227 is residential west Little Rock (Chenal-area). No pressure-washing operator based in 72227 itself could be verified from its own materials, so — per the cell-expansion rule — the batch is drawn from Little Rock-based operators in adjacent Little Rock ZIPs (72212, and citywide Little Rock operators) whose own materials confirm pressure washing performed at customers' Little Rock homes. No business stated additional service ZIPs on its own materials, so service_zips is ["72227"] only for every entry.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| River City Power Wash | (501) 920-9531 | Pressure washing | Little Rock | https://rcpowerwash.com/ | — none published on its own site (quote form / phone only) | High — own site: "locally owned, licensed and insured power wash business" serving central Arkansas families/business owners, with house wash, concrete cleaning (driveways, patios) and pressure-washing approach pages; phone and address (135 Pebble Beach Drive, Little Rock, AR 72212 — adjacent ZIP) published on the site itself | Business's own website + BBB profile (same phone/address) | No name or phone match in any prospecting file, in tonight's day-73 files, or in open-dump.json (6,055 rows); it appeared in a day-19 house-cleaning file only as an excluded wrong-category name, never inserted |
| Royal House Wash | (501) 804-9857 | Pressure washing | Little Rock | https://www.royalhousewashes.com/ | — none published on its own site (phone only) | High — own site: "Pressure Washing Little Rock Arkansas", family and locally owned, trained and insured; exterior soft washing, roof cleaning and concrete cleaning (sidewalks, driveways, patios) at the customer's home, with the phone printed on the site; LinkedIn gives HQ Little Rock (a Google listing shows an 824 Trammel Rd, North Little Rock address) | Business's own website + LinkedIn/Google listing | No name or phone match in any prospecting file, in tonight's day-73 files, or in open-dump.json; it was excluded from the day-73 North Little Rock house-cleaning cell only on category fit (it is a pressure-washing company, which is this cell's category) |
| Drone of Ark | (501) 812-9999 | Pressure washing | Little Rock | https://www.droneofark.com/ | — none published on its own site (phone only) | High — own site: pressure washing and house washing for Little Rock homeowners performed at the property (residential pressure washing, driveways, patios, siding), "proudly based in Little Rock", address 15 Portland Rd, Little Rock, AR 72212 and phone published on the site | Business's own website | No name or phone match in any prospecting file, in tonight's day-73 files, or in open-dump.json |
| Little Rock Power Washing Co | (501) 382-8197 | Pressure washing | Little Rock | https://littlerockpowerwashingco.com/services/house-washing/ | Info@littlerockpowerwashingco.com — published on its own website (house-washing page, same URL) | Medium — own site states it is locally owned and operated in Little Rock and publishes its phone and email on its own pages (house washing with soft-pressure equipment at the home); the site itself served a bot-challenge on direct fetch, so its content was verified through the search index of its own pages rather than a direct page read | Business's own website (via search index of its own pages) | No name or phone match in any prospecting file, in tonight's day-73 files, or in open-dump.json |

## Dedupe
- Grepped every name and phone above against ALL files in ~/workspace/van-squad/prospecting/rotation/ (including tonight's day-73 files already written) AND the live DB dump ~/workspace/goals/van-squad-directory-website/hidden_files/day73-work/open-dump.json (6,055 rows): no same-name or same-phone matches.
- No name or phone is repeated within this batch.

## Excluded (checked, did not pass the gates)
- Diamond Pressure & Soft Washing, (501) 779-0987 — EXCLUDED: already in the live DB from the Day 19 Little Rock 72205 pressure-washing cell.
- Diamond State Power Washing, (501) 485-3033 — EXCLUDED: already in the live DB.
- Streamline Pressure Washing, (501) 533-9274, and Pressure Perfect Pressure Washing, (501) 424-7663 — EXCLUDED: already in the live DB.
- American Services AR, Conway, (501) 289-5623 — EXCLUDED: already in the live DB.
- C & S Roof Cleaning, Little Rock, (501) 442-3100 — EXCLUDED for this category (same finding as Day 19): its own site is roof soft-washing only and explicitly says it will not pressure wash roofs; primary service is not pressure washing.
- Natural State Home Wash — EXCLUDED: its own website publishes no phone in its readable content, and public sources conflict — a Google listing gives (501) 650-8010 with a Clinton, AR address while a vendor list gives (501) 628-9274 — so no phone could be verified from the business's own materials.
- Performance Softwash LLC — EXCLUDED: no Arkansas own website could be verified (the performancesoftwash.net site found is a St. Cloud, Florida business with a 407 phone); the Arkansas operator appears only in ranking/expertise listings.
- Little Rock Softwash — EXCLUDED: no verifiable public phone found on its own materials (website/LinkedIn carry no phone).
- Flash Pressure Wash, Inc., North Little Rock — EXCLUDED: no verifiable public phone found on its own materials.
- Premier WashPros LLC, (501) 316-7227 — EXCLUDED for this cell: based in Hot Springs, AR (8223 Park Ave, Hot Springs, AR 71901 on its own site); Little Rock is only one of many listed service areas and the cell requires a Little Rock business.
- Riverside Exterior Cleaning, (501) 547-8749 — EXCLUDED: no own website found, and public sources conflict on its base (Little Rock 72211 vs Sheridan, AR); on-site Little Rock service could not be confirmed from its own materials.
- Hydro Softwash (877) 358-5047 — EXCLUDED: lead-gen booking network ("we book a crew"), toll-free only, no local operator.

## Files
- Batch table: day-73-ar-little-rock-zip72227-pressure-washing.md (this file)
- Inserts: day-73-ar-little-rock-zip72227-pressure-washing-inserts.json — 4 businesses + 4 listings
- Leads: day-73-ar-little-rock-zip72227-pressure-washing-leads.json — 1 published email (Little Rock Power Washing Co, from its own website); leads are a separate store and are never written into the businesses table
