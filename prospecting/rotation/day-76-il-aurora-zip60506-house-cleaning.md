# Day 76 — Illinois × Aurora × ZIP 60506 × House cleaning

Researched 2026-12-27, Day 76
Cell: Illinois | Aurora | ZIP 60506 | House cleaning
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Angie's Cleaning Services | (331) 205-7131 | House cleaning | Aurora | https://www.angiescleaningservicesllc.com/ | angie.cleaning0@gmail.com — https://www.angiescleaningservicesllc.com/ | High — own site says family-owned in Aurora since 2014, offers standard/deep/move-in-out house cleaning in customers' homes, states it serves all five Aurora ZIP codes "60502 – 60506", and prints phone (331) 205-7131 and that email | Business's own website https://www.angiescleaningservicesllc.com/ ; Google listing: 446 S 4th St, Aurora, same phone |
| Titi's Cleaning Services | (630) 801-1502 | House cleaning | Aurora | https://www.titiscleaningservicesinc.com/ | None published found | High — own site gives address 661 Woodlawn Ave, Aurora, IL 60506 and phone (630) 801-1502, is family owned since 2004, and offers residential cleaning including move-in/move-out home cleaning; FAQ says it serves Aurora | Business's own website https://www.titiscleaningservicesinc.com/ |
| Presidential Cleaning Services | (630) 618-2165 | House cleaning | Aurora | https://presidentialcleaningservices.com/ | None published found | High — own site footer gives 356 N Lake St Suite B, Aurora, IL 60506 and +1 630 618 2165, and describes basic and deep residential home cleaning services performed in customers' homes | Business's own website https://presidentialcleaningservices.com/ ; Google listing: 356 N Lake St Ste 2, Aurora, same phone |
| Chavira 365 Solutions Inc. | (630) 809-7523 | House cleaning | Aurora | https://chaviracleaningservices.com/ | chavira365solutions@gmail.com — https://chaviracleaningservices.com/ | Medium — own site (as Chavira 365 Solutions Inc., formerly Chavira's Cleaning Services) prints (630) 809-7523 and that email, gives Aurora address 848 Meadow Terrace, Aurora, IL 60505 (adjacent ZIP), and explicitly says it also offers residential cleaning with home-cleaning customer reviews; marked Medium because its primary focus is commercial/janitorial | Business's own website https://chaviracleaningservices.com/ |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json (including Day-76 wave-1 Chicago files) AND checked against /tmp/day76-opening.json (live DB dump, 6,241 businesses). None of the four included names or phones appear in any prior file or in the live DB dump.
- Excluded — Molly Maid of Aurora-Naperville Area, (630) 581-2418, 75 Executive Dr, Aurora: its own location page could not be fetched in this run, so house-cleaning confirmation from its own materials could not be verified; it was also previously noted (not inserted) in the Day 22 Naperville cell. Not counted.
- Excluded — Armstrong Maintenance Services Corp, (630) 340-2053, Aurora: janitorial/commercial maintenance focus; residential house cleaning not confirmed from its own materials.
- Excluded — Vides Cleaning Service, JCC Cleaning Services, Ruth's Maids Cleaning Services, Heco Cleaning Co (Aurora listings): no verifiable own website found (Instagram/listing only), so mobile house cleaning could not be confirmed from the business's own materials.
- No toll-free-only numbers were used; every included phone is a local Aurora-area number found on the business's own website.

## ZIP note

- No expansion was needed to reach 3+ businesses: three included businesses are in 60506 itself or explicitly serve it (Angie's own site lists Aurora 60502–60506). Chavira 365 Solutions Inc. is addressed in adjacent 60505 and serves Aurora — noted above.
- service_zips in the inserts file is ["60506"] for every business: no included business published an enumerated list of service-area ZIPs on its own materials (Angie's published a range, not a list), so no ZIPs were invented beyond the target ZIP.
- Published emails: 2 of 4 businesses publish a business email on their own website (Angie's Cleaning Services, Chavira 365 Solutions Inc.), so the leads file has 2 entries.
