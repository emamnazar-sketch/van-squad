# Day 73 — Rogers, AR × ZIP 72758 × Mobile pet grooming

Date: 2026-12-24 (night of Dec 23-24, Day 73, rotation 2, Arkansas)
Cell: Rogers, AR — ZIP 72758 — Category: Mobile pet grooming (exact label verified in js/data.js)
Count: 3 businesses
Status: PREPARED, NOT INSERTED

ZIP note: No expansion needed — 3 qualifying businesses found serving Rogers / 72758. All three are Northwest Arkansas mobile operators that name Rogers in their own published service areas; none publishes a ZIP-code service list, so service_zips = ["72758"] only for all entries. (Rogers 72756 House cleaning was covered in rotation 1, Day 19 — different category/ZIP, not duplicated.)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Posh Pups NWA | (479) 715-5200 | Mobile pet grooming | Rogers | http://PoshpupsNWA.com/ | None published on own site | High — Own site title is "Mobile Pet Grooming in Northwest Arkansas \| Rogers-Bentonville-Cave Springs-Lowell-Springdale-Bella Vista", says "We Come To You!", lists "Servicing the following areas in NWA: … Rogers …" and prints 479-715-5200 on its own site; family business, self-contained grooming van confirmed in its own materials/reviews on site | Own website http://PoshpupsNWA.com/ | No match by name or phone in open-dump.json (6,055 rows), any prospecting/rotation file, or tonight's day-73 files. |
| Pawtastic Mobile Pet Spa | (479) 349-3397 | Mobile pet grooming | Rogers | https://www.nwamobilegroomer.com | None published on own site | High — Own site: "Pawtastic Mobile Pet Spa is your expert mobile groomer in Cave Springs, AR, proudly serving Bentonville, Rogers, Springdale, and nearby areas", FAQ states its mobile salon is fully self-contained (climate control, hot water, electricity on board), service areas list Rogers, and contact 479.349.3397 is printed on its own site. Transparency note: homepage currently says routes are full / waitlist for new clients — the mobile business is operating, not closed. | Own website https://www.nwamobilegroomer.com and https://www.nwamobilegroomer.com/about-your-dog-groomers | No match by name or phone in dump or prospecting files. "Pawtastic Cuts" in the Day 46 Hartford file is a different Connecticut salon — different name, phone and state. |
| Wags to Riches Pet Grooming | (855) 924-7692 | Mobile pet grooming | Rogers | http://wagstorichesnwa.com/ | wagstorichesnwa@gmail.com — source: https://www.wagstorichesnwa.com/wags-to-riches-mobile-service-agreement (contact block on its own site) | Medium — Own site is titled "Mobile & In-Salon Grooming Northwest Arkansas", its FAQ confirms "In addition to mobile grooming, we now offer in-store grooming", and its own Mobile Service Agreement says "we service all of Northwest Arkansas" (which includes Rogers) and publishes phone (855) 924-7692 / 855-WAGS-NWA and the email; Bentonville salon address 1003 SE 28th St, Bentonville, AR 72712 on own site. Medium because mobile is one arm alongside the salon and the published number is its vanity toll-free line, not a 479 local number. | Own website http://wagstorichesnwa.com/ and own Mobile Service Agreement page | No match by name or phone in dump or prospecting files. Email is a lead only — not in businesses table. |

## Dedupe

- Checked every candidate name AND phone against the live DB dump ~/workspace/goals/van-squad-directory-website/hidden_files/day73-work/open-dump.json (6,055 rows), grep of every .md/.json in ~/workspace/van-squad/prospecting/rotation/, AND tonight's day-73 files. No included business matched by name or phone.
- Dat Pooch Mobile Dog Grooming ((870) 324-3647, datpooch.com) — otherwise fully qualified: own site says it is now booking in Bentonville, Rogers, Springdale and Fayetteville with self-contained grooming vans. SKIPPED as a duplicate: already in the live DB (added Day 19, North Little Rock cell, service_zips ["72114"]). Same name + same phone = skip.

## Exclusions

- Bark & Mane of Northwest Arkansas (formerly Aussie Pet Mobile) — Rogers, AR 72758, (479) 696-2600, barkandmane.com — EXCLUDED: national franchise (Aussie Pet Mobile / Bark & Mane franchise system, Home Franchise Concepts).
- Zoomin Groomin NW Arkansas — (479) 408-5787, zoomingroomin.com Northwest Arkansas location page — EXCLUDED: national franchise.
- Furry Land Mobile Groomers (Bentonville/Rogers pages, 877-726-3345) — EXCLUDED: national mobile-grooming franchise / national call number.
- Paw Patrol Mobile Grooming LLC — (479) 601-1327, pawpatrolmobilegrooming.org, Springdale — EXCLUDED on its own current materials: own homepage states "we currently don't have anything available for mobile. We are currently only able to schedule appointments at our salon location in Springdale" and its mobile unit is full / not accepting new clients — currently salon-only, so mobile service to Rogers customers could not be confirmed. Its own-site email was NOT collected as a lead because the business is excluded.
- Storefront-only groomers in/near Rogers, all excluded per brief: Woof Gang Bakery & Grooming Rogers ((479) 412-5220), Petco Grooming Rogers ((479) 636-4214), Marlene's Pet Spa ((479) 270-5025), Hounds Lounge Pet Resort & Spa - Rogers ((479) 372-6047), Fuzzy Bones Rogers ((479) 278-6299), Grooming by Margaret ((479) 335-7277), Barkberry, Raising The Bark, Crystal sPAWs — fixed salons / resorts / national chains with no mobile van service confirmed from their own materials.
- groomlocator.com, themobiledog.com, Yelp and similar list pages — lead-gen / directory platforms; used for discovery only, never as the listing itself.

## Leads

1 lead: Wags to Riches Pet Grooming — wagstorichesnwa@gmail.com (source https://www.wagstorichesnwa.com/wags-to-riches-mobile-service-agreement)

## Files

- day-73-ar-rogers-zip72758-mobile-pet-grooming.md
- day-73-ar-rogers-zip72758-mobile-pet-grooming-inserts.json (3 businesses + 3 listings)
- day-73-ar-rogers-zip72758-mobile-pet-grooming-leads.json (1 entry)
