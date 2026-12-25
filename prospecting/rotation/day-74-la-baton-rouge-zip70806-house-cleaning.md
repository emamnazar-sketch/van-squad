# Day 74 — Louisiana / Baton Rouge / ZIP 70806 / House cleaning

Cell: LA | Baton Rouge | 70806 | "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-25
Status: PREPARED, NOT INSERTED
Email leads: 0 published addresses collected (see leads file — empty array)

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Dapper Dazzlers | (225) 223-5163 | House cleaning | Baton Rouge | https://www.dapperdazzlers.com/ | None published found | Medium — own homepage: "a cleaning company locally owned and operated in Baton Rouge, Louisiana… we understand just how important a clean house is," detailed cleaning, and prints "Call or Text (225) 223-5163"; Expertise.com confirms one-time/weekly/bi-weekly/monthly residential cleaning of bedrooms, bathrooms, living rooms and home offices in Baton Rouge; Medium because its own homepage is sparse on service detail | https://www.dapperdazzlers.com/ | Grep of ~/workspace/van-squad/prospecting/ batch files and the Day-72 DB dump for name and (225) 223-5163: no match. DB contains unrelated "Dapper Pros" / "DapperTails" businesses in other states — different names, phones, trades. |
| Heaven Scent Cleaning | (225) 234-1874 | House cleaning | Baton Rouge | https://heavenscentbrla.com/ | None published in readable text — its own site shows an Email heading/icon only, no address that could be verified verbatim, so none was used | High — own site: "Professional residential and commercial cleaning… Serving Baton Rouge & Surrounding Communities," General / Deep / Move-Out / One-time / Recurring cleaning with "Keep your home consistently clean," prints Phone (225) 234-1874 and Location 765 O'Neal Ln #194, Baton Rouge, LA 70816 — in-home cleaning, local phone and Baton Rouge base all confirmed from own materials. NOT the commercial-only Heaven Scent Cleaning Service at heavenscentcleaningservice.com (a different site that states it does not provide residential cleaning) and NOT Heaven Scent Housekeeping of Boise (208) 407-8576, already seeded Day 58 | https://heavenscentbrla.com/ | Grep of prospecting batch files and Day-72 DB dump for name and (225) 234-1874: no match for this Baton Rouge business. |
| Masterco Cleaning | (225) 244-6061 | House cleaning | Baton Rouge | https://mastercorfm.com/cleaning/ | None published found | Medium — own cleaning page now explicitly lists "Residential Cleaning Services: A clean home is a happy home… one-time deep cleans, regular maintenance, and move-in/move-out services" for homes (kitchens, bathrooms, living areas, bedrooms), and prints "Call (225) 244-6061"; its Google listing gives 723 N 20th St, Baton Rouge, LA and describes maid / deep / move-in-out cleaning in Baton Rouge; Medium because the business also offers commercial janitorial work. NOTE: Day-20's 70808 cell excluded Masterco as commercial-only based on its materials at that time — its current own cleaning page expressly confirms residential house cleaning, so it qualifies for this cell; it was never inserted in Day 20 or any other batch | https://mastercorfm.com/cleaning/ | Grep of prospecting batch files and Day-72 DB dump for name and (225) 244-6061: only the Day-20 exclusion mention; no prior insert by name or phone. |

## Dedupe

- Checked every candidate name AND phone by grep against ~/workspace/van-squad/prospecting/ (batch .md / -inserts.json files, plus the Day-72 full DB dump, 6,055 businesses), including Day-20 Baton Rouge files and all Day-74 files written so far.
- **Come Back Clean ((225) 376-2065, comebackclean.com) — DEDUPE SKIP.** Its own Baton Rouge page confirms locally owned house cleaning throughout Baton Rouge, HQ address 5055 S Sherwood Forest Blvd, Baton Rouge, LA 70816, and phone (225) 376-2065 — but the same business name "Come Back Clean" was already included in the Day-20 Lafayette ZIP 70503 house-cleaning cell (with its Lafayette number (337) 735-7616) and is in the live DB dump. Same name = skip under this cell's dedupe rule. Its email link was masked in fetched text on both its Baton Rouge and Lafayette pages, so no email could be verified verbatim and none was collected.
- **Mid City Maids of Baton Rouge / Mid City Cleaning of Baton Rouge LLC ((225) 332-8063) — DEDUPE SKIP.** Same business and same phone as "Mid City Maids of Baton Rouge," already included in the Day-20 Baton Rouge 70808 house-cleaning cell.
- **Geaux Maids of Baton Rouge ((225) 725-9824), MaidPro Baton Rouge ((225) 435-4260), Guarantee Maid Services ((225) 756-3900), The Maids of Baton Rouge ((225) 755-8383), The Cleaning Authority - Baton Rouge ((225) 399-4485) — DEDUPE SKIP.** All already included in the Day-20 Baton Rouge 70808 house-cleaning cell (same names + phones).
- No included business matches any earlier batch or the DB dump by name or phone.

## Excluded

- Daisy Dust Maid ((225) 535-4917, 1120 N Ardenwood Dr, Baton Rouge) — EXCLUDED: its own website daisydustmaid.com now returns a Namecheap "Domain registration has expired" page, so residential in-home cleaning could not be confirmed from its own current materials; listing-only presence remains.
- CottageCare Baton Rouge ((225) 766-8778 / (225) 753-0250, 270 Sharp Rd) — EXCLUDED, same reason as Day 20: its own Baton Rouge pages still print two different local numbers for two purposes ("Current customers: (225) 753-0250 / Pricing info: (225) 766-8778") with no single public contact number — ambiguous, not used.
- Molly Maid of Baton Rouge — EXCLUDED, same posture as Day 20: its own site could not be fetched in this run to settle its local number, and public listings have disagreed on its phone — no unverified phone was used.
- Merry Maids of Baton Rouge ((225) 414-6689) and Two Maids & A Mop Baton Rouge ((225) 400-9534) — EXCLUDED: both Google listings show "Permanently Closed."
- Mrs Clean Maid Service ((225) 664-9053) — EXCLUDED for this cell: its own site states "We're owner-run out of Denham Springs" with its office at 115 Centerville St NE, Denham Springs, LA 70726; it does most of its work in Baton Rouge but its base city is Denham Springs, not Baton Rouge — held for a Denham Springs cell. Its site email link was masked in fetched text, so no email was collected in any case.
- Angie Maid the Day LLC ((225) 452-5866, angiemaidtheday@gmail.com published on its own site) — EXCLUDED for this cell: its own site titles itself "Cleaning Company | Prairieville, LA" and gives its address as Prairieville, LA — base city is Prairieville, not Baton Rouge; held for a Prairieville cell. Its email was therefore NOT collected as a lead for this cell.
- Platinum Cleaning Services LLC ((225) 238-6113) — EXCLUDED: based in Plaquemine, LA (58017 Plaquemine St / 23415 Railroad Ave, Plaquemine) on its own site and listings, and primarily janitorial — not a Baton Rouge operator.
- Carissa's Cleaning Services, LLC — EXCLUDED: no verifiable own website or public phone found (Expertise/Angi listing presence only; Expertise gives a Plaquemine address for it).
- Toni Poppins Cleaning Services ((225) 333-8283) — EXCLUDED: no own website found; Instagram/Google listing only, so in-home residential cleaning could not be confirmed from its own materials.
- Masterco note: see the transparency note in its included row above regarding the Day-20 exclusion.
- Core Clean LLC, Jani-Care, Baton Rouge Sanitizing, SERVPRO, Bio-One, Budget Cleaning & Maintenance — EXCLUDED: commercial janitorial / sanitizing / restoration focus, not general homeowner house cleaning confirmed from their own materials.
- Tiger Wash, Primeaux Exteriors, Superior Softwash, SuperClean, Baton Rouge SoftWash — EXCLUDED: exterior pressure/soft washing, not interior house cleaning.
- Homeaglow, Angi, Thumbtack, HomeGuide, Care.com, National Cleaner Connect — EXCLUDED: lead-gen / marketplace platforms with no local operator of their own.

## ZIP note

ZIP 70806 (Mid City / Florida Blvd corridor) itself yielded fewer than 3 qualifying, non-duplicate operators addressed inside it, so per the expansion rule the sweep covered adjacent ZIPs within the same city of Baton Rouge: the included businesses are Baton Rouge-based / Baton Rouge-serving operators (Heaven Scent Cleaning addressed in 70816; Masterco Cleaning addressed on N 20th St, Baton Rouge; Dapper Dazzlers locally owned and operated in Baton Rouge) and all serve the city including 70806. None publishes a ZIP-code service list, so service_zips is ["70806"] for all three — no ZIP was invented for any business.

## Count

- Qualifying businesses prepared: 3
- Email leads: 0 (no included business publishes a readable email address that could be verified verbatim; Come Back Clean's and Mrs Clean's email links were masked in fetched text, and Angie Maid the Day's published email belongs to an excluded, different-city business)
- Files: day-74-la-baton-rouge-zip70806-house-cleaning.md, -inserts.json (3 businesses + 3 listings), -leads.json (empty array)
- Status: PREPARED, NOT INSERTED
