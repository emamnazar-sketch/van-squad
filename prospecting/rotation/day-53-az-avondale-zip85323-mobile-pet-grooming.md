# Day 53 — Arizona, Avondale, ZIP 85323 — Mobile pet grooming

Cell: State=Arizona, City=Avondale, ZIP=85323, Category="Mobile pet grooming"
Date researched: 2026-12-04. No expansion to an adjacent ZIP was needed to clear the 3-business minimum — 4 qualifying businesses serve 85323/Avondale. The count is below the 5–8 goal because the strongest West Valley groomers were already used by tonight's Peoria 85383 cell or were dedupe skips (see notes) — they were not re-used.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| The Valley Mobile Grooming | (602) 888-2209 | Mobile pet grooming | Avondale | https://www.thevalleymobilegrooming.com/ | info@thevalleygrooming.com — https://www.thevalleymobilegrooming.com/ | High — own site: "SIT, STAY, WE COME TO YOU!", mobile grooming at your doorstep, and its service-city list explicitly includes Avondale (also runs a Goodyear salon, but mobile service to Avondale is stated on its own homepage) | https://www.thevalleymobilegrooming.com/ |
| Puptunias Mobile Grooming LC | (623) 272-5553 | Mobile pet grooming | Avondale | https://sites.google.com/view/puptuniasgrooming/home | None published found | Medium — Phoenix-based (85019, West Valley side) mobile groomer; own materials and BBB A+ listing describe mobile grooming across the Valley, and BBB lists it under Mobile Pet Grooming near Avondale; no Avondale/ZIP-level list published | https://sites.google.com/view/puptuniasgrooming/home |
| Woof Wagon Mobile Pet Grooming | (602) 397-8493 | Mobile pet grooming | Avondale |  | None published on its own site (an email appears only on a third-party pet-club list, so it was NOT collected as a lead) | Medium — Buckeye-based (85326, adjacent West Valley) mobile groomer: BringFido listing quoting the business: "We offer everything your pet may need and we come to you! … We service all of Phoenix and surrounding areas"; its own website (woofwagonaz.com) did not resolve in this pass, so no website is listed | https://www.bringfido.com/resource/dog_grooming/city/buckeye_az_us/ |
| Nails and Tails | (623) 252-2519 | Mobile pet grooming | Avondale | https://sites.google.com/view/nailsandtails/home | NailsandTailsAZ@gmail.com — https://sites.google.com/view/nailsandtails/home | Medium — own site: house-call pet grooming brought directly to your home, available in Maricopa County, Arizona (which includes Avondale 85323); Buckeye mailing address; specializes in grooming "extras" (nail trims, ear cleaning, sanitary trims, mat removal) rather than full haircuts | https://sites.google.com/view/nailsandtails/home |

## Dedupe / exclusion notes

Deduped against ~/workspace/van-squad/prospecting/rotation/day-53-dedupe-baseline.json (4,592 rows), all files under ~/workspace/van-squad/prospecting/, and all tonight's day-53 files — including the Peoria 85383 mobile-pet-grooming cell — by exact name and by phone digits. No included business matches a baseline name or phone, and none repeats a Peoria-cell business.

Skips (name/phone dedupe):
- Paws R Us In-Home Mobile Grooming — own Avondale page (pawsrusmobile.com/avondale, (480) 744-4453) explicitly serves Avondale, BUT the exact name is already in the dedupe baseline (Austin, TX entry) — skipped on name match per the same-name-or-same-phone rule, same as in the Peoria cell.
- Lucky Dog Mobile Groomers — own Phoenix-area materials explicitly list Avondale in its service area, with local Phoenix number (480) 426-9000 and email phoenix@luckydogmobilegroomers.com, BUT the exact name "Lucky Dog Mobile Groomers" is already in the dedupe baseline (Arvada, CO entry, (303) 747-5555) — skipped on name match. (If the coordinator wants the Zoomin Groomin location-suffix exception used in the Peoria cell, this one is the candidate: public listings style the Phoenix operation "Lucky Dog Mobile Groomers Phoenix.")
- All 7 Peoria 85383 cell businesses (Sudz Up Mobile Grooming, Mobile Pet Grooming, Dirty Paws LLC, Cookies N Clean, Cuddly Creations Pet Grooming, AZ Mobile Spaws, Zoomin Groomin West Valley Phoenix) — several also serve or claim Valley/West Valley coverage, but none was re-used here per tonight's no-overlap instruction. Dirty Paws' own "where we come to you" list also does not include Avondale.

Excluded (do not qualify):
- Furry Land Mobile Grooming — its Avondale page explicitly lists ZIP 85323, but booking is only through the national 877-726-3345 toll-free dispatch number with no local operator/number — excluded as national call-center/franchise dispatch (same call as the Peoria cell).
- Barkbus — Phoenix page lists only Phoenix/Scottsdale/Paradise Valley/Tempe/Chandler/Gilbert (no Avondale) and its only phone is (800) 742-9255, toll-free — excluded on both grounds.
- Petagree Mobile Spaw — (602) 329-4284: its own FAQ states "we do NOT service Sun City, Surprise, Vistancia, Avondale, Litchfield Park or Goodyear" — explicitly excludes Avondale.
- Aussie Pet Mobile (Phoenix Metro listing permanently closed; North Scottsdale/Cave Creek successor Bark & Mane serves only the northeast Valley, no Avondale).
- Club Doggie Mobile Grooming Salon — own site limits new clients to Desert Hills/Tramonto/Anthem/New River/Cave Creek (north Phoenix); no Avondale service.
- Sunny Days Mobile Grooming, Furrends Furrever Mobile Grooming, AZ Mobile Spaws-style east/north-Valley operators — East Valley (Gold Canyon/Chandler/Mesa) or already used tonight; no Avondale service confirmed from own materials.
- Shake a Paw - Tiffany's Mobile Nail Trimming — (480) 334-2678, Surprise: mobile nail trimming only, not pet grooming, and no Avondale service confirmed.
- Woof Gang Bakery & Grooming Palm Valley, Petco, PetSmart, Pet Glamour, Bia's Pet Stop, See Spot Clean, Puff & Fluff Litchfield, Day of the Dogs, Hounds Town Avondale — salon/storefront-only in or near Avondale; no mobile/at-home service confirmed from own materials.

## Counts
- Qualifying businesses: 4
- Published email leads: 2 (see -leads.json)
- service_zips for every included business: ["85323"] only — no other ZIP was stated by the business for this cell; no ZIPs invented.
