# Day 81 — Tennessee — Memphis — ZIP 38120 — Mobile pet grooming

Cell note: ZIP 38120 is in Memphis (East Memphis / University area). Three qualifying businesses were found serving 38120, so no adjacent-ZIP expansion was needed. Star Barks is itself addressed in 38120; Bark & Mane of Greater Memphis and Dawg Team both state on their own sites that they bring mobile grooming to customers in Memphis. No business published a list of service-area ZIP codes, so service_zips = ["38120"] only for each. No business published a business email address on its own site/contact page, so the leads file is empty.

| Name | Phone | Category | City | Website | Published email + source URL | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|
| Star Barks Mobile Pet Spa | (901) 277-0145 | Mobile pet grooming | Memphis | http://www.starbarksllc.com/ | None published found | High — own website says the mobile pet spa "arrives conveniently at your home or place of business," and publishes its address in ZIP 38120 itself (5376 Boswell Road, Memphis, TN 38120) and phone 901.277.0145 on the same page | http://www.starbarksllc.com/ |
| Bark & Mane of Greater Memphis and West TN | (901) 255-2812 | Mobile pet grooming | Memphis | https://www.barkandmane.com/pet-groomers/greater-memphis-west-tn/ | None published found | High — own location page confirms mobile grooming "right at your door," lists Memphis among its areas proudly served, and publishes the local Memphis phone (901) 255-2812 (not only the franchise toll-free number) | https://www.barkandmane.com/pet-groomers/greater-memphis-west-tn/ |
| Dawg Team Apparel USA | (901) 310-4773 | Mobile pet grooming | Memphis | https://www.dawgteamapparelusa.com/mobile-grooming | None published found | High — own mobile-grooming page says "DAWG Team provides mobile grooming in Memphis" and "we come to your approved location," and publishes phone (901) 310-4773 on the same page | https://www.dawgteamapparelusa.com/mobile-grooming |

## Dedupe notes
- All three names and phones checked against /tmp/vs81/db-names-phones.txt (live DB + tonight's earlier inserts) and against all files under ~/workspace/van-squad/prospecting/ — no name or phone matches. No duplicates skipped from this cell.
- Near-name note only: "Star Barks Dog Grooming Salon" in Cypress, TX (281) 758-2620, mentioned in the Day-14 Cypress batch as an excluded salon — a different business with a different phone, not a duplicate of Star Barks Mobile Pet Spa of Memphis.
- Other Bark & Mane locations already in the directory (e.g. Elk Grove/Rancho Cordova, East Denver, Boulder) are different franchise territories with different names and phones — not duplicates of the Greater Memphis location.

## Exclusions (checked, not included)
- DapperTails of Southeast Shelby (dappertailsmobile.com/southeast-shelby-tn) — EXCLUDED: own site confirms mobile grooming brought to the home and publishes local phone 901-201-6792, but its stated service area is only Germantown, Collierville & Southeast Memphis; coverage of ZIP 38120 (East Memphis) is not confirmed from its own materials.
- Zoomin Groomin — Arlington TN location (901-881-9009) — EXCLUDED: its own areas-served page limits service to Lakeland, Bartlett, and Millington; Memphis / 38120 is not in its stated service area.
- Paws 'n Motion (Bartlett) — EXCLUDED: own site says "Currently only serving Bartlett, Cordova, Lakeland and Arlington" (not Memphis 38120), and publishes no phone number (appointment form only).
- Dog On The Run Grooming (901) 209-1985 — EXCLUDED: own website describes salon-style grooming services and a greater-Memphis service-area list but never confirms mobile / at-the-customer's-home grooming; third-party reports classify it as a salon.
- Krewe Du Groom (504) 505-2907 — EXCLUDED: Memphis salon listing only; own website returned 404 and no mobile service is confirmed from its own materials.
- Furry Land Mobile Grooming — EXCLUDED: national franchise; only toll-free (877) 726-3345 booking, no Memphis local operator/number found (its "Memphis" page even mislabels the city as Memphis, FL).
- Bark & Mane corporate email operations@corp.barkandmane.com — NOT recorded as a lead: it is the franchisor's privacy/legal contact in Irvine, CA, not an email published by the Greater Memphis business itself.
- Bonita Pet Grooming, Bark Spot Grooming, Daphne's pet grooming and boarding, Poodle Palace, Kokalaa Pet Salon and Spa, Barks and Recreation — EXCLUDED: salon/storefront or groom-from-own-home businesses in Memphis; no mobile service confirmed from their own materials.
- PetSmart / Petco Grooming (Memphis stores) — EXCLUDED: national store salons, storefront-only.
