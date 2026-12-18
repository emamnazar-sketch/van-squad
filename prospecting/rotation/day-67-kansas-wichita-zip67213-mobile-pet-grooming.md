# Rotation Day 67 — Kansas: Wichita × Mobile pet grooming × ZIP 67213

- Researched: 2026-12-18 (nightly rotation, Day 67)
- Cell: Kansas × Wichita × ZIP 67213 (south Wichita) × "Mobile pet grooming" (exact label verified in ~/workspace/van-squad/js/data.js)
- Cell note: Wichita's mobile-grooming supply remains THIN, as found on Day 11 (ZIP 67212 cell). Only 2 NEW businesses passed all gates for 67213. Adjacent-ZIP expansion was applied — the sweep covered the surrounding south/central Wichita ZIPs (67211, 67212, 67217 and the wider Wichita listings) — but it adds no new operators: the remaining Wichita mobile groomers are citywide operators already captured in the Day-11 67212 cell or excluded on dedupe (below). Both businesses below serve 67213 as part of published Wichita service areas; neither publishes a ZIP-by-ZIP list naming 67213 individually except Vroom and Groom (range note below), so service_zips = ["67213"] only; no ZIP was invented.
- Sources: each business's own website/booking page first, then public listings (BBB, Facebook mirror via Voofla, TheMobileDog Kansas directory). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phones taken from public sources; never invented.
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Vroom and Groom | (316) 246-1931 | Mobile pet grooming | Wichita | https://booking.moego.pet/ol/VroomandGroom126185/landing | None found — no email published on its booking page or listings | Medium — its Facebook-mirror listing (Voofla) gives Wichita, KS, phone +1 316-246-1931, hours Tue–Sat, and a published service-area ZIP range "67201-67221, 67223, 67226-67228, 67230, 67232, 67235, 67260, 67275-67278" which includes 67213; TheMobileDog's Kansas page describes it as "a mobile dog grooming service serving the Wichita area, including Wichita, Andover, and Derby" with breed-specific packages, de-shed, baths and nail trimming booked via its MoeGo page, and active recent Facebook posts (Nov 2026) with customer dogs; CAVEAT: a Sep 2026 post said it was not taking new clients at that moment while staying busy — still operating, re-verify availability on claim. service_zips recorded as ["67213"] only (target ZIP, inside its published range); the full published range is noted here for the coordinator | Facebook mirror (Voofla) listing + TheMobileDog Kansas directory + own MoeGo booking page (JS page, not text-readable on fetch) |
| Comb & Collar Professional Pet Grooming | (316) 816-2464 | Mobile pet grooming | Wichita | None verifiable — no own website found for the Wichita business (see name-collision note below) | None found | Medium — BBB listing (Derby, KS pet-grooming category page) lists "Comb & Collar Professional Pet Grooming" at Wichita, KS 67208 with phone (316) 816-2464, BBB Rating A, categories "Mobile Pet Grooming, Pet Grooming, Pet Services", and a service area of Butler, Harvey, Kingman, Reno, Sedgwick and Sumner counties — Sedgwick County includes ZIP 67213; TheMobileDog's Kansas page also lists a Wichita "Comb & Collar" offering one-on-one mobile grooming in a fully equipped grooming van. Medium (not High) because the evidence is listing-based: no own website for the Wichita operator could be verified | BBB public listing + TheMobileDog Kansas directory |

## Dedupe
- All prospecting files (~/workspace/van-squad/prospecting/): grep for "Vroom and Groom", "Comb & Collar Professional", "246-1931", "816-2464" — no matches. Neither business, name or phone appears in any prior batch.
- Within-batch: no duplicates.

## Excluded (checked, did not pass the gates)
- K9 Design Pet Salon and Mobile Grooming, (316) 322-5024, and QuickClips, (316) 573-7450 — genuine Wichita mobile groomers, but ALREADY captured in the Day-11 Wichita 67212 mobile-pet-grooming cell. Same name + same phone = skip.
- Lucky Dog Mobile Groomers (Wichita page: https://luckydogmobilegroomers.com/wichita-ks/), (316) 600-2364 — genuine local Wichita mobile operator with a local 316 phone on its own site, but the exact business name "Lucky Dog Mobile Groomers" is ALREADY in the live database (Denver operation, inserted Day 6; the Omaha operation was excluded on the same ground on Day 10). Same name = skip under the dedupe rule. Its Wichita page shows an email link, but the address itself is masked in public page text and the business is excluded, so no lead was recorded.
- Dirty Pawz Mobile Grooming (Wichita, per TheMobileDog/Facebook-Instagram pricing posts) — mobile and Wichita-serving, but no verifiable public phone could be found (same-named businesses in Sugar Grove IL, Berkeley Springs WV and Leo-Cedarville IN are different operators). No phone = exclude.
- Zoomin Groomin — Wichita: no Wichita location or local phone verifiable; nearest Kansas operation is Johnson County, KS, (913) 444-5012 (Kansas City metro, not Wichita).
- Furry Land Mobile Grooming — only a toll-free 877-726-3345 number and Kansas City-area service pages; the Wichita result was a franchise-for-sale listing, not an operating local unit. National/toll-free = exclude.
- Aussie Pet Mobile / Bark & Mane, Hydrodog — franchise-availability pages only; no operating Wichita unit or local phone verifiable.
- Pristine Paws LLC, The Hairy Sofa, Lavish Mutts LLC, Tiffany's Dog and Cat Grooming, Dog Days Of Sommer, Barks An Bubbles, Cutie Paw Tootie, David's Dog Spa, Emily's Dog Grooming — storefront salons only; no mobile/at-home service confirmed from their own materials (several already excluded on the same ground in the Day-11 67212 cell).

## Name-collision note (Comb & Collar)
- "Comb & Collar" is also the name of unrelated mobile groomers in Vancouver, WA (combncollar.com, (360) 949-5733), Omaha, NE, and Elkton, MD (thecombandcollar.net, (443) 907-4463). NONE of those websites or phones was attributed to the Wichita business. The Wichita entry rests solely on the BBB listing (Wichita, KS 67208, (316) 816-2464, Mobile Pet Grooming, Sedgwick County service area) plus the Wichita mention in TheMobileDog's Kansas directory. Website left empty rather than guessed.

## ZIP note
- Target ZIP 67213 for both businesses. Vroom and Groom's published service range (67201–67221 et al.) includes 67213; Comb & Collar's published county service area (Sedgwick County) includes 67213. service_zips contains only 67213 for each — no ZIP invented.
- Email leads: 0 (leads file is an empty array).
- Count: 2 businesses prepared, not inserted.
