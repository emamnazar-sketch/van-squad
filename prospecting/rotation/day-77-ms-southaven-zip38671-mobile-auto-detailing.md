# Day 77 — Mississippi | Southaven | ZIP 38671 | Mobile auto detailing

Researched 2026-12-28. Public information only; business's own website first, then public listings (Google Business / BBB / city records). No expansion to Olive Branch 38654 was needed — 4 businesses qualified inside 38671 / with an explicit Southaven service claim.

## Qualifying businesses (4)

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Moore Mobile Auto Detailing | (901) 486-2836 | Mobile auto detailing | Southaven | — | none found | High — BBB profile lists the business at 3822 Mary Payton Drive, Southaven, MS 38671, A+ rating; "Mobile" is in the business name itself | https://www.bbb.org/us/ms/southaven/profile/pressure-washing/moore-mobile-auto-detailing-0543-44043787 |
| Best Hands Hand Car Wash and Mobile Detail Service | (662) 806-4587 | Mobile auto detailing | Southaven | — | none found | Medium — Google listing at 5298 Kristy Ln, Southaven, MS 38671 with mobile detail in the name; City of Southaven business-license record lists "BEST HANDS MOBILE DETAIL" of Southaven at the same address; phone from Google listing only, no own website found | Google Business listing (place_id 629020195063128); https://southaven.org/ArchiveCenter/ViewFile/Item/1172 |
| A&A Professional Services | (601) 790-1624 | Mobile auto detailing | Southaven | http://www.aaprofessionalservices.com/ | none found | Medium — the business's own Google listing is titled "A&A Professional Services Southaven - Car Wash - Mobile Auto Detailing - Ceramic Coating" at 384 Goodman Rd E, Southaven; MS company also listing Jackson/Madison locations under the same phone | Google Business listing (place_id 843719960468526); own website http://www.aaprofessionalservices.com/ |
| LT's Mobile Detailing | (662) 288-3765 | Mobile auto detailing | Southaven | — | none found | Medium — Hernando, MS operator whose own Facebook posts state "Serving the Hernando, Southaven & surrounding areas" with this phone in the posts; explicit Southaven service claim, mobile in the name | Business's Facebook page posts, mirrored at https://www.gemlis.com/US/Hernando/111418757236470/LT%27s-Mobile-Detailing |

## Dedupe / exclusion notes

- All 4 names and phones checked against day77-dump-opening.json (6,316 rows) and every file under ~/workspace/van-squad/prospecting/ — no name or phone matches.
- SKIPPED (dedupe): Shine Mobile Car Detailing, Southaven listing, (662) 597-8297, 7900 Rocky Creek Blvd — the exact name "Shine Mobile Car Detailing" already exists in the live DB (Oklahoma listing, (405) 568-6390); same name = skip per rule.
- EXCLUDED: Car Genie Mobile Carwash and Detailing, Southaven — own website publishes only the toll-free 877-339-3133 and presents as a multi-state operation (MS/TN/AR/GA/TX/AZ); toll-free-only / national-style operator.
- EXCLUDED: Perfect Shine Mobile Detailing, Southaven (MS SOS filing, 9070 Kirkwood Ln, 38671) — no verifiable public phone (SOS filing masks it); its published filing email was therefore not collected as a lead (leads are recorded only for businesses in this batch).
- EXCLUDED: Fleming Mobile Detailing (Memphis, TN) — website unreachable (404) and no Southaven/MS service claim verified.
- EXCLUDED: C2 Ocean Wet Mobile Detailing — own UENI site bases it in Horn Lake with no Southaven service claim; not needed since the 38671 cell reached ≥3 without expansion.
- EXCLUDED (fixed storefronts, no mobile service confirmed): 662 Shine Auto Spa, Elite Auto Customs, Wet Wet Paint and Detail, Amiracle Quality Car Care, The Detailer, LVL 10 Detailing (no mobile claim found), Ceramic Pro Desoto County (franchise storefront).

## Leads
No qualifying business in this cell publishes a business email on its own website/listing — leads file is an empty array.
