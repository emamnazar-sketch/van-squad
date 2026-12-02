# Day 51 — Wave 3 — HI, Hilo (Big Island), ZIP 96720 — House cleaning

Date: 2026-12-02. Cell: Hawaii × Hilo × 96720 × "House cleaning" (exact category label).
Target ZIP 96720 yielded 3 qualifying businesses, so no expansion to adjacent ZIP 96721 was needed.
Method: business's own website first, then public listings. Dedupe checked against day-51-dedupe-baseline.json and a grep of all of ~/workspace/van-squad/prospecting/ — no name or phone matches for any business below.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Aloha Maiden Cleaning Services | (808) 933-1745 | House cleaning | Hilo | https://www.alohamaidencleaning.com/ | info@alohamaidencleaning.com — https://www.alohamaidencleaning.com/ | High — own site lists office phone, Hilo head office at 275 Kaiulani Street, Hilo, HI 96720, and its listing describes residential / move-in-out cleaning in Hilo | https://www.alohamaidencleaning.com/ | No match in baseline or prospecting grep for name or 933-1745 |
| Hilo House Cleaning | (808) 746-7900 | House cleaning | Hilo | https://hilohousecleaning.com/ | None published found | High — own site is entirely residential house cleaning: on-site home visit for a quote, whole-home cleaning detail, and "House cleaning in: Hilo, HPP, Pahoa, Keaau, & Nearby" with phone 808-746-7900 on the site | https://hilohousecleaning.com/ | No match in baseline or prospecting grep for name or 746-7900 |
| Ed's Cleaning | (808) 938-5915 | House cleaning | Hilo | https://edscleaning.com/ | None included — own site shows an "Email" link with no readable address, so no address was guessed or taken from third-party press releases | Medium — own About page confirms residential cleaning in family homes, a Hilo office, and service to Hilo, with phone 808-938-5915 for Kona and East Hawai'i; core work is specialty carpet / tile / upholstery cleaning in homes rather than general whole-house cleaning | https://edscleaning.com/about-us/ | No match in baseline or prospecting grep for name or 938-5915 |

## Exclusions

- Precious Cleaning Services, LLC — (808) 854-3833 in listings, Hilo 96720 on its own site, but its own site presents only pool services (filter cleaning, brush/basket/filter, water chemistry) and no phone or house-cleaning service; not a house-cleaning business on its own materials.
- Aloha All Natural Cleaning Services — (808) 315-2081 in listings, Hilo; its own website is under construction (no service confirmation), and published history indicates the founder sold the business in 2017, so current operation / residential service could not be confirmed from its own materials.
- Germ Busters Hawaii — (808) 934-7833, Hilo; disinfecting-only service (home/commercial/auto disinfecting) and its website resolves to a parked GoDaddy page; no regular house cleaning confirmed from its own materials.
- And Clean LLC — Keaau, (808) 443-4887 on its own site; its own site titles itself "Commercial Janitorial Service" — commercial janitorial, not house cleaning at customers' homes.
- C W Maintenance / C W Maintenance Co — Hilo, (808) 935-8543; maintenance / window / carpet-store listing with no website and no confirmation of house cleaning at customers' homes.
- Hawaii Island Hoods — Hilo, (808) 936-1252; commercial kitchen hood cleaning, not house cleaning.
- M E R J Incorporated / Merj Services — Hilo; janitorial listings with no website and no residential house-cleaning confirmation.
- Big Island Dry Cleaners — Hilo; storefront dry cleaner, not in-home cleaning.
- CleanSpace (cleanspace.com Hilo page) — a lead-matching platform connecting customers to independent cleaners, not a local operator; excluded as national lead-gen.

## Notes

- Counts: 3 businesses, 3 listings, 1 published email lead.
- No ZIPs beyond 96720 were assigned: none of the three businesses states additional service-area ZIP codes on its own materials (towns are named, ZIPs are not), so service_zips is ["96720"] for all three.
- Hilo House Cleaning's site also displays a secondary (844) number in its footer; the repeatedly displayed 808-746-7900 was used.
