# Rotation Day 78 — Michigan: Livonia × Mobile pet grooming × ZIP 48154

- Researched: 2026-12-29 (nightly rotation, Day 78)
- Cell: Michigan × Livonia × ZIP 48154 × "Mobile pet grooming" (exact label)
- Cell note: Livonia mobile-grooming supply is thin. The two strongest Livonia-serving operators (Gabe's and Furry Land Detroit) are already in the live DB from Day 24 — same name + same phone = duplicate, excluded. Only ONE new operator could be confirmed, from its own materials, to bring a grooming van/spa to a customer's home in Livonia with a local (non-toll-free) phone. No padding was done.
- Expansion note: Because fewer than 3 businesses qualified for 48154, adjacent Livonia ZIPs 48150, 48152 and 48153 (same city) were also swept. They produced no additional new operator: the same duplicate operators serve those ZIPs (Furry Land's own Livonia pages list 48150, 48152, 48153, 48154), and no other mobile groomer names Livonia in its own service-area materials.
- Sources: each business's own website first, then public listings (Google Business, Yelp, Vetster). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Precious Furs Mobile Pet Spa | (734) 262-6262 | Mobile pet grooming | Livonia | https://www.preciousfursmobilepetspa.com | None published as an address — own site offers only a "Contact Us" link, no email address shown, so no lead taken | High — own site confirms a state-of-the-art mobile spa, says "Servicing portions of Livonia, Northville, Novi & Plymouth", is Livonia-based (LinkedIn HQ Livonia 48150), and prints phone 734-262-6262 on its own homepage | https://www.preciousfursmobilepetspa.com |

## Email leads

- None — the included business does not publish an email address on its own website or Google listing (contact is by phone / contact-form link only).
- Total leads in this cell: 0 (see matching -leads.json; leads are kept separate from the directory and never shown on a profile)

## Dedupe

- Live-DB dump (day78-dump-opening.json, 6,373 businesses): "Precious Furs Mobile Pet Spa" / (734) 262-6262 — NO match (only unrelated "Precious Love Mobile Grooming" (940) 299-1891, TX). Gabe's (734) 695-9481 and Furry Land Mobile Grooming Detroit (248) 230-9002 ARE in the dump — duplicates, excluded below.
- All prior files in ~/workspace/van-squad/prospecting/ (grep -r, incl. day-78 files): "262-6262" appears only in day-24-mi-royal-oak-zip48067-mobile-pet-grooming.md's Excluded section (excluded there because Royal Oak is not in its area — Livonia IS). No prior batch includes it. Woofie's (248) 996-1404, Zoomin Groomin West Oakland (248) 864-0016 and Paw Mobile (734) 578-6818 are not in the day-78 dump.
- Within-batch dedupe: 1 entry, nothing to dedupe.

## Excluded (checked, did not pass the gates)

- Gabe's Mobile Pet Grooming, (734) 695-9481, https://gabesmobilepetgrooming.com/ — WOULD QUALIFY (own site service list names Livonia explicitly; fully equipped van parked at customer's door; phone on own site) but EXCLUDED AS DUPLICATE: already in live DB from Day 24 Detroit 48221 cell, same name + same phone.
- Furry Land Mobile Grooming Detroit, (248) 230-9002 — WOULD QUALIFY on coverage (own Livonia pages list 48154 / Burton Hollow Estates explicitly, mobile salon to doorstep) but EXCLUDED AS DUPLICATE: already in live DB from Day 24, same name + same phone. Its generic Livonia pages publish only toll-free (877) 726-3345 in any case.
- Woofie's of Farmington Hills, (248) 996-1404 — EXCLUDED: genuine mobile spa, phone on own site, and an own-site blog post invites Livonia pet owners to ask about mobile grooming — BUT its own "Areas We Serve" page lists only Oakland County, Novi, Franklin and Bloomfield Hills; Livonia (Wayne County) is not in its stated service area. Coverage not confirmed from its own service-area materials (same standard applied Day 24).
- Paw Mobile Grooming, (734) 578-6818, https://pawmobilegrooming.com/ — EXCLUDED: own site confirms a grooming van at the customer's home and phone on own site, but its own service list names Oakland, Farmington, Northville, Novi, Plymouth, Birmingham, West Bloomfield, Farmington Hills and Bloomfield — Livonia is named only on a third-party listing (Voofla), not in its own materials. Also operates a flagship store.
- Zoomin Groomin — West Oakland (Wixom), (248) 864-0016 — EXCLUDED: own location materials list Farmington Hills, West Bloomfield and Southfield; Livonia not in stated service area.
- Bark & Mane of Birmingham, Troy and Rochester Hills (formerly Aussie Pet Mobile) — EXCLUDED: only phone published is toll-free (800) 738-6624; no Livonia coverage. Aussie Pet Mobile Plymouth listing (734) 730-2242 shows Permanently Closed.
- Peticured - Pet Nail Specialists, (248) 633-3199, Livonia — EXCLUDED: nail-trimming only at set locations; not full mobile grooming at customer's home.
- Hydrodog / Groomit / Barkbus — EXCLUDED: no Michigan/Livonia local operator with a local phone verified (national/toll-free only).
- Livonia storefront/salon-only groomers — EXCLUDED as a group (no mobile van to customer's home confirmed): Posh Pup (734) 421-9247, The Dog's Bow Wow, Special Touch Pet Salon, Puff & Fluff, Sittin Pretty Spaw, We Love Your Pets, Furs-A-Flyin, Petco Grooming Livonia, Pet Supplies Plus Livonia.

## ZIP note

- 48154 is the target ZIP. Precious Furs publishes a city list (Livonia, Northville, Novi, Plymouth), not a ZIP list, so service_zips = ["48154"] only. No ZIP was invented. Adjacent Livonia ZIPs 48150/48152/48153 were swept as expansion (see above) but are not added to service_zips, as the business does not publish them.

## Files

- day-78-mi-livonia-zip48154-mobile-pet-grooming.md (this file)
- day-78-mi-livonia-zip48154-mobile-pet-grooming-inserts.json (1 business + 1 listing)
- day-78-mi-livonia-zip48154-mobile-pet-grooming-leads.json (0 leads)
