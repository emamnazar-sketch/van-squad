# Day 80 — Kentucky — Lexington — ZIP 40511 — Mobile pet grooming

Cell note: ZIP 40511 is in Lexington (Fayette County). All three qualifying businesses state they serve all of Lexington / Fayette County, which includes 40511, so no adjacent-ZIP expansion was needed. No business published a list of service-area ZIP codes, so service_zips = ["40511"] only for each.

| Name | Phone | Category | City | Website | Published email + source URL | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Cute Critters Mobile Pet Grooming | (859) 277-4932 | Mobile pet grooming | Lexington | https://cute-critters.com | None published found | Medium — self-contained grooming van and at-client-location service described in its own-site content, with phone (859) 277-4932, as reproduced on the listing page; own site itself returned image-only pages on fetch | https://www.petservicessupplies.com/6038/cute-critters-mobile-pet-grooming |
| Fancy Fur Mobile Grooming | (859) 469-2016 | Mobile pet grooming | Lexington | https://fancyfurgrooming.com/dog-grooming-services-lexington-ky/ | contact@fancyfurgrooming.com — https://fancyfurgrooming.com/dog-grooming-services-lexington-ky/ | High — own website confirms mobile grooming brought to the customer's doorstep in Lexington, and publishes phone and email on the same page | https://fancyfurgrooming.com/dog-grooming-services-lexington-ky/ |
| Holly Newton Pet Grooming | (606) 356-2028 | Mobile pet grooming | Lexington | https://www.facebook.com/110735175087915/ | None published found | Medium — own Facebook page (its website) confirms in-home grooming set up in the customer's home in Lexington; phone published in its own posts ("Text or call (606) 356-2028") as mirrored on findglocal | https://www.findglocal.com/US/Lexington/110735175087915/Holly-Newton-Pet-Grooming |

## Dedupe notes
- All three names and phones checked against /tmp/vs80/db-names-phones.txt (live DB + tonight's earlier inserts, 6,589 rows) and against all files under ~/workspace/van-squad/prospecting/ — no name or phone matches. No duplicates skipped from this cell.

## Exclusions (checked, not included)
- PawsMobile Lexington (pawsmobile-lexington.site) — EXCLUDED: own website confirms a self-contained mobile van serving all Lexington/Fayette County and publishes email hello@pawsmobile-lexington.site, but publishes NO phone number anywhere on the site — fails the verifiable public phone gate.
- Cruisin' Clips Mobile Pet Grooming — EXCLUDED: mobile vans in Lexington/Nicholasville/Versailles confirmed by BringFido/PuppaDogs, but no verifiable public phone found on any public source.
- On the Go Studio (lexingtongrooming.com) — EXCLUDED: own site historically described full-service mobile grooming at the customer's home in Lexington, but no verifiable public phone found and the domain now resolves to an unrelated web-design page.
- V.I.D Mobile Grooming Salon and Spa — EXCLUDED: doorstep mobile service mentioned on BringFido only; no verifiable public phone or own website found.
- Animal Details (Georgetown, KY) — EXCLUDED: based in Georgetown with a storefront/shop per its own reviews; mobile service not confirmed from its own materials, and city is Georgetown, not Lexington.
- D & S Canine Designs, LLC — EXCLUDED: salon at 3323 Partner Pl, Lexington (drop-off/pick-up) — storefront-only, no mobile service.
- The Trim Room Pet Grooming / Trim Room & Board — EXCLUDED: in-salon only at 383 E New Circle Rd, Lexington (findmykennel: "Mobile grooming: No — in-salon only"); the mobile claim appears only on an aggregator.
- Aussie Pet Mobile / Bark & Mane — EXCLUDED: national franchise; only toll-free (800) 738-6624 booking, no Lexington local operator/number found.
- Furry Land Mobile Grooming — EXCLUDED: national franchise; toll-free-only (877) 726-3345, no Lexington local operator found.
- Zoomin Groomin — EXCLUDED: no Lexington, KY location/phone found (other states only); franchise routes use toll-free numbers.
- L&R Zoom and Groom — EXCLUDED: Northern Kentucky only (Boone/Kenton/Campbell counties), does not serve Lexington.
- Maggie's Mobile Paw Spa — EXCLUDED: Cincinnati, OH service area only, does not serve Lexington.
- Homeridge Mobile Veterinary — EXCLUDED: mobile veterinary service, not a pet grooming business.
