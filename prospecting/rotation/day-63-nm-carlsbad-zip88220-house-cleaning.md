# Day 63 — Carlsbad, NM × ZIP 88220 × House cleaning

Researched for Van Squads. ZIP 88220 yielded 3 qualifying businesses, so no adjacent-ZIP expansion was needed. All three confirm in-home/residential cleaning in their own materials, publish a public phone, and are local Carlsbad operators.

## Businesses found (3)

| Name | Phone | Category | City | Website | Published email (source) | Confidence + reason | Source | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Paramount Cleaning Services | (575) 941-0345 | House cleaning | Carlsbad | http://www.paramountcarlsbad.com | paramount@831enterprises.com (http://www.paramountcarlsbad.com — Get in Touch section of own site) | High — own site offers "residential & commercial cleaning services, from spring cleaning & housekeeping", lists move-in/out cleaning, prints phone + email and its 910 W Pierce St, Carlsbad, NM 88220 address | Business's own website | No match by name or phone in /tmp/vs63/active.json or ~/workspace/van-squad/prospecting/ |
| Seven Happy Rocks LLC | (575) 201-3194 | House cleaning | Carlsbad | http://www.sevenhappyrocks.com/ | CustomerCare@SevenHappyRocks.com (http://www.sevenhappyrocks.com/ — customer support line on own site) | High — own site says it ensures "homes and offices are not just clean", details Move In & Out Cleaning of kitchens/bathrooms/floors inside homes, and prints phone + email with "Carlsbad, New Mexico" | Business's own website | No match by name or phone in /tmp/vs63/active.json or prospecting files |
| Ultra Clean Carpet & Janitorial Services, LLC | (575) 706-0379 | House cleaning | Carlsbad | http://ultraclean1st.com/ | robertjacquez@hotmail.com (http://ultraclean1st.com/ — mailto link published in own site footer/socials) | High — own site lists "residential cleanings", says "Whether we're cleaning a small office, a large industrial site, or a family home", offers weekly/bi-weekly/monthly recurring cleanings, and prints tel:575-706-0379 on its own site; family-owned, serving Southeast New Mexico 25+ years | Business's own website + Google listing (104 S Ash St, Carlsbad) | No match by name or phone in active.json or prospecting files; same generic "Ultra Clean" words in Wichita/Erie exclusion notes are different businesses in other states, not duplicates |

service_zips = ["88220"] for all three — none publishes a ZIP-code service list, so no ZIPs were added or invented.

## Leads (3)

Recorded only in the leads file, never in business records:
- Paramount Cleaning Services — paramount@831enterprises.com — http://www.paramountcarlsbad.com
- Seven Happy Rocks LLC — CustomerCare@SevenHappyRocks.com — http://www.sevenhappyrocks.com/
- Ultra Clean Carpet & Janitorial Services, LLC — robertjacquez@hotmail.com — http://ultraclean1st.com/ (the mailto address the business itself publishes on its site)

## Exclusions

1. **Shamrock Cleaning Service / Shamrock Cleaning Services** — (575) 650-6286, booking.shamrockcleaningservices.com. Own site confirms its work is EXTERIOR only: windows/sills/tracks, gutters, siding, solar panels, soft wash; testimonials say "external house cleaning". No in-home house cleaning confirmed — excluded for this category (would fit an exterior/window category, not House cleaning).
2. **Springtime Cleaning Service** — (575) 885-4696. Own site (springtimeservices.com) returns 404 on fetch; public listing describes carpet cleaning, janitorial, smoke/fire and water restoration, floor maintenance, construction cleanup — no residential house cleaning confirmed from its own materials.
3. **Limitless Cleaning** — (432) 287-3947, Carlsbad address on a listing aggregator only; no own website or own materials confirming residential house cleaning found.
4. **ALSS Cleaning Services** — (575) 361-2469, Eddy County listing only; no own website/materials confirming in-home cleaning.
5. **Stellar Commercial Cleaning** — commercial by name/category; not residential house cleaning.
6. **All American Dry Cleaners and Laundry / Comet Cleaners** — dry-cleaner/laundry storefront, not house cleaning.
7. **Homeaglow / Angi / HomeAdvisor-type listings** — national lead-gen platforms, excluded by rule.
