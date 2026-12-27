# Day 76 — Illinois × Chicago × ZIP 60631 × House cleaning

Researched 2026-12-27, Day 76
Cell: Illinois | Chicago | ZIP 60631 | House cleaning
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Maiden Poland Cleaning Service | (773) 339-5614 | House cleaning | Chicago | https://maidenpoland.com/ | None published found | High — own site is a residential cleaning service in Chicago, IL ("fully equipped cleaners to arrive at your doorstep"); public listings place it at 5673 N Crescent Ave, Chicago, IL 60631 (Norwood Park), in the target ZIP itself, with this phone; Yelp describes free on-site estimates and coming to your home | Business's own website https://maidenpoland.com/ ; Google/Yelp listing: 5673 N Crescent Ave, Chicago, IL 60631, same phone |
| Spotless Home Cleaners of Chicago | (847) 499-7075 | House cleaning | Chicago | https://spotlesshomeclean.com/ | spotlesshomemaids@gmail.com — published on its own website https://spotlesshomeclean.com/ | High — own site footer/address is 7100 W Devon Ave, Chicago, IL 60631, in the target ZIP itself, with phone (847) 499-7075 and the published email; site offers recurring/deep house cleaning in Chicago homes and lists Edison Park and Norwood Park among neighborhoods served | Business's own website https://spotlesshomeclean.com/ |
| A1 Polish Services | (773) 792-3621 | House cleaning | Chicago | https://a1polishservices.com/ | None published found | High — own website's service-area list explicitly includes "Norwood Park – 60631" and describes weekly/bi-weekly/monthly house cleaning ("We clean houses…"); Google listing at 5151 N Harlem Ave, Chicago with local 773 phone (773) 792-3621 | Business's own website https://a1polishservices.com/ ; Google listing: 5151 N Harlem Ave, Chicago, same phone |
| TSU Cleaning | (708) 914-8330 | House cleaning | Chicago | https://tsu-cleaning.com/ | tsu.cleaning.cor@gmail.com — published on its own website https://tsu-cleaning.com/ | High — own site offers standard/deep/move-in-out house cleaning for Chicago houses and apartments, prints phone (708) 914-8330 and the published email, and gives its location as 5604 N Nagle Ave, Chicago, IL 60646 — adjacent ZIP expansion (see ZIP note) | Business's own website https://tsu-cleaning.com/ |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json and against /tmp/day76-opening.json (6,241 opening businesses, name + normalized phone). None of the four included businesses or their phones appear in any prior file or in the opening DB dump.
- Excluded — E&K Cleaning Service, (773) 387-8222, eandk@maidschicago.com (published on its own site): own site confirms Chicago house cleaning, but its main office is 7110 W Higgins Ave, Chicago, IL 60656 and no 60631-specific service confirmation was found on its own materials in this run; held out in favor of businesses with explicit 60631 coverage/address. Its email is therefore not collected as a lead here.
- Excluded — Organic Brazilian Cleaning LLC, (773) 231-0100, 6447 W Devon Ave, Chicago: listing-only confirmation (Google/Instagram, no own website found in this run) and the Devon Ave address is in adjacent 60646; TSU Cleaning, with full own-site confirmation, was preferred for the one adjacent-ZIP slot.
- Excluded — JOLA's Cleaning Services, (773) 865-7927: based in Norridge, IL, not Chicago — city does not match this cell.
- Excluded — No Questions Asked Cleaning and Lawn Care, (773) 954-5939, 6911 W Foster Ave, Chicago: mixed cleaning + lawn-care listing with no own website found to confirm house cleaning from its own materials in this run.
- No toll-free-only numbers were used; every included phone is a local Chicago-area number found on a public source, preferring the business's own site where one exists.

## ZIP note

- Three businesses are anchored in the target ZIP itself: Maiden Poland (address in 60631), Spotless Home Cleaners of Chicago (address in 60631), and A1 Polish Services (own site explicitly lists Norwood Park – 60631 as a service area).
- Adjacent-ZIP expansion, noted per the brief: TSU Cleaning is based at 5604 N Nagle Ave, Chicago, IL 60646, the ZIP immediately east of 60631, and cleans Chicago homes citywide from its own site. It is included as the fourth business under this expansion; its service_zips still records only the target ZIP 60631, as no specific service-area ZIP list was published on its own materials.
- service_zips in the inserts file is ["60631"] for every business: no included business published a specific list of service-area ZIPs to copy (A1 Polish publishes neighborhood/ZIP pairs including 60631, but not a discrete service-ZIP list for this profile), so no ZIPs were invented beyond the target ZIP.
- Published emails: 2 of the 4 included businesses publish a business email on their own website (Spotless Home Cleaners of Chicago and TSU Cleaning) — both are in the leads file with their source URLs. No email was guessed for the other two.
