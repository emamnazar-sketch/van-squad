# Day 64 — Fargo, ND — ZIP 58106 — Mobile auto detailing (Rotation 2)

Researched 2026-12-15. Target ZIP 58106 yielded 3 qualifying businesses, so no adjacent-ZIP expansion was needed. Fargo's two established mobile detailers (Premium Mobile Car Detailing LLC, In & Out Auto Detailing) are already in the live directory and were skipped as duplicates — see Dedupe below.

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Khan's Detailing | (701) 738-9454 | Mobile auto detailing | Fargo | https://autodetailingfargo.com/ | None recorded — an email link is shown on the business's own site but the address itself is obfuscated in the fetched copy, so it was not guessed or recorded | High — own site explicitly says "mobile detailing that comes straight to your driveway" / "I bring my equipment and expertise directly to you," serves all of Fargo, and the phone is on the business's own site; own site also links its Yelp profile | https://autodetailingfargo.com/cities/fargo/ (own site, fetched) |
| Buff & Beyond | (218) 252-5172 | Mobile auto detailing | Fargo | https://buffandbeyondbooking.netlify.app/ | None published found (call/text + Facebook only) | High — own booking site is headed "Mobile detailing · We come to you," says detailing is "brought right to your driveway," lists Fargo by name in its mobile service area, and the phone is on the business's own site | https://buffandbeyondbooking.netlify.app/ (own site, fetched) |
| Bender Detailing LLC | (701) 561-2680 | Mobile auto detailing | Fargo | (none — Facebook page only, website left blank) | None published found | Medium — the business's own Facebook post (mirrored on its AutoYas/Google listing) says "Drop off or mobile available!!" and the phone is published on that listing, but there is no standalone website and the mobile claim rests on that own-page post rather than a website | https://www.autoyas.com/US/Fargo/105113605493192/Bender-Detailing-LLC (listing of the business's own Facebook/Google posts, fetched) |

Notes on service_zips: none of the three publishes a ZIP list — each claims Fargo generally (Khan's: "Serving All of Fargo"; Buff & Beyond: Fargo named in its service-area list; Bender: Fargo, ND listing). Only the target ZIP 58106 is recorded for each, per the service-area precedent.

## Excluded / dedupe notes

### Duplicates — already in the live DB (opening dump, 5,489 rows)
- **Premium Mobile Car Detailing LLC** — (701) 893-6853 — name + phone match in opening dump (service_zips include 58102/58103/58104/58078). Skip.
- **In & Out Auto Detailing** — (701) 630-4348 — name + phone match in opening dump. Skip.

### Near-misses (mobile unconfirmed on own materials, or phone single-source)
- **Melo Mobile Auto Detailing** — (701) 770-9823 appears only in its Google listing; its own website could not be verified showing the phone or a mobile/at-customer offer. Fails own-materials confirmation.
- **Limitless Auto Detailing** — (701) 364-5489; Google description mentions "mobile detailing," but its own website is shop-focused (1290 46th St N, Fargo) with no mobile offer confirmed from its own materials. Excluded per the own-materials rule (same finding as Day 8).
- **Grey's Auto Spa** — genuinely mobile per its own social posts, but (701) 997-5309 still appears only in its own Instagram promo material with no website/Google/directory corroboration found this run.
- **FM Mobile Detailing** — (701) 409-0848; Google still flags it "Possibly Temporarily Closed" — not confirmed operating.
- **Detailing of Fargo** — (701) 715-8382 on its own Webador page only; model described is pickup & drop-off within 15 miles, not confirmed on-location detailing.

### Excluded — fixed shop-only / wrong model / out of area
- Gloss Boss Detailing, Diamond Auto Detailing, Car Kings Detailing LLC (moved to a permanent facility July 2024 per its own About page), X-Treme Detailing, Dr. Detail, Straight Line Detailing, The Auto Salon LLC, TK AutoShine, Luxor Autosports, Detail City, Valley Reconditioning, Corwin Detail Center, Auto Detailing & Accessories, Inc. — fixed Fargo shops/studios, pickup/drop-off at most, no mobile at-customer offer.
- **Matt's Automotive Service Center** — its own truck-detailing page mentions mobile detailing, but it is primarily an auto repair/service center chain, not a detailing business; excluded as wrong model.
- **Fargo Detailing** (West Fargo) — Google listing shows Closed; (701) 566-9709.
- **Touch Of Grace Detailing** — the (701) 412-2429 SimplyBook listing could not be tied to a Fargo business; the verifiable Touch of Grace Auto Detailing is in Frederick, MD — out of area, excluded.
- National Detail Pros and other national lead-gen/booking platforms — excluded by rule.

## Dedupe performed
All 3 included businesses were checked by exact name AND phone against:
- `~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json` (5,489 rows) — no name match, no phone match for any of the three (fuzzy "Buff" hits are unrelated businesses in other states with different phones).
- All files under `~/workspace/van-squad/prospecting/` (grep for names and phones) — no hits.

## Leads
No qualifying published business email was recorded for any included business (Khan's own site shows an obfuscated email link whose address could not be read verbatim, so nothing was guessed). Leads file is an empty array.
