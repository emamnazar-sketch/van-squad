# Day 64 — North Dakota · West Fargo · ZIP 58078 · Handyman

Rotation 2. Researched 2026-12-15 (public web sources only). Cell: ND / West Fargo / 58078 / Handyman.
Dedupe: checked against ~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json (name OR phone match = skip) AND grep of ~/workspace/van-squad/prospecting/.
Result: **4 qualifying businesses, 0 published-email leads.** No adjacent-ZIP expansion needed (≥3 qualify in 58078 / West Fargo service area).
service_zips: ["58078"] for all — none of the included businesses publishes an explicit ZIP list of its own, so only the target ZIP is used; no ZIPs invented.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Amazing Handyman Services | (701) 200-8082 | Handyman | West Fargo | https://handymanfargo.com/ | — none found | High — own site shows phone +1-701-200-8082 and West Fargo/Fargo/Moorhead handyman services; Google listing at 125 Main Ave E, West Fargo agrees | Own site https://handymanfargo.com/ + Google Business listing |
| Rock Solid Handymen Services | (701) 261-6340 | Handyman | West Fargo |  | — none found | Medium — Google listing at 212 5th St E, West Fargo with phone; its description says home repair/maintenance throughout Fargo and surrounding areas, in-home service; no own website found, phone is single-source | Google Business listing (via search results) + ContractorsRanked West Fargo handymen list |
| Fargo Fix It Handyman Services | (701) 799-8281 | Handyman | West Fargo | https://www.fargomoorheadhandyman.com | — see note below | High — own site shows 1-701-799-8281 and residential handyman repairs/services at customers' homes in Fargo-Moorhead area (serves West Fargo); Google listing agrees | Own site https://www.fargomoorheadhandyman.com + Google Business listing |
| Miller Construction Services | (701) 235-1700 | Handyman | West Fargo | https://miller-services.com/ | — none found | Medium — own site confirms a Handyman Services offering (ceiling fans, faucets, toilets, pressure washing, deck staining, blinds) and West Fargo address 738 Homestead Ct, 58078; phone from Google listing, corroborated on ContractorsRanked profile, not in own site's readable text | Own site https://miller-services.com/ + Google Business listing / ContractorsRanked |

Notes:
- Fargo Fix It email: its own site's contact block rendered ambiguously in fetched text ("fixit<fargo@gmail.com") — not a cleanly verifiable published address, so NO lead was recorded rather than guessing.
- Mobile/on-site confirmed for all included: handyman/home-repair work performed at the customer's home (own-site service descriptions and/or Google "In-Home Service" / home-repair descriptions).
- Day-08 Fargo (58104) file listed Amazing, Fargo Fix It, and Miller as near-misses/exclusions only because their own sites could not be fetched then / phone was single-source then. Their own sites were fetched successfully this run, which is why Amazing and Fargo Fix It are now High; none of the three was ever inserted (not in opening_dump.json, no name/phone match).

## Dedupe / exclusions

Already in live DB (opening_dump.json) — skipped, name and/or phone match:
- Ace Handyman Services Fargo Moorhead — (701) 428-1019 — phone match in DB (also a locally-owned franchise unit at 405 Main Ave W, West Fargo 58078)
- Bigwoods Quality Handyman Services — (701) 361-9670 — name + phone match in DB
- Fargo Handyman LLC — (701) 566-1174 — phone match in DB (listed as "Fargo Handyman")
- Preferred Property Maintenance LLC — (701) 566-1051 — name + phone match in DB
- Advance Building Repairs LLC — (218) 329-3617 — in DB for Fargo 58104
- Lacroix Painting & Handyman Services — (720) 273-4227 — name + phone match in DB
- Rixs Fixs — (701) 412-1767 — name + phone match in DB

Excluded — other reasons:
- Above The Rest Handyman Services — (701) 541-9547 — Google-only; its profile description describes a differently named operation ("CRP Handyman Services"), data too murky to verify
- Wagner Handyman Services, LLC. — Moorhead/Fargo-Moorhead operator with reviews, but no verifiable public phone found in public sources this run
- TT Complete Home Improvement LLC — (701) 429-7062 — Google-only this run; own site not verifiably fetched, phone single-source
- Steck's Handyman LLC / Odd Job Squad FM — platform (HomeAdvisor/Angi) copy only; phone attribution in that copy is ambiguous, no own presence verified
- Dakota Supply Group — wholesale supply storefront, not a handyman service
- Urent — equipment rental / yard work via a platform listing, not home-repair handyman
- 2 Guys And A Bucket Outdoor — snow removal, lawn care, gutter and dog-waste outdoor services, not home-repair handyman work

## Leads
None. No included business cleanly publishes a business email on its own website/contact page or Google listing found this run. leads.json is [].
