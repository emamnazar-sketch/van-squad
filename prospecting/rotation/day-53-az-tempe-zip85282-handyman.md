# Day 53 — Arizona, Tempe, ZIP 85282, Handyman

Cell: State=Arizona | City=Tempe | ZIP=85282 | Category=Handyman
Researched: 2026-12-04 (public sources only; own website first, then Google Business/Yelp listings)
Result: 7 qualifying businesses. ZIP 85282 and immediately surrounding Tempe yielded enough qualifying businesses — no adjacent-ZIP expansion needed (all service_zips = ["85282"]; no business stated additional service-area ZIPs in its own materials — cities/areas were named, not ZIPs).
Note: Tempe 85281 house cleaning was covered Day 2 — different category and ZIP; dedupe below was run against that batch's businesses as part of the baseline (no handyman name/phone overlaps).

| # | Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL |
|---|---|---|---|---|---|---|---|---|
| 1 | Tempe Handyman Pro | (480) 265-7565 | Handyman | Tempe | https://tempehandymanpro.com/ | None published found | High — Own site confirms handyman/home-repair work at Tempe homes (drywall, doors, fans, TV mounting) and lists this phone on the site | https://tempehandymanpro.com/ |
| 2 | Bleuwave Handyman | (480) 863-5975 | Handyman | Tempe | https://phoenixhandyman.net/ | None published found | Medium — Own site confirms on-site home repairs with phone on the site and a Tempe address (1031 W Geneva Dr) on its Google listing; site describes a wider Phoenix-metro base, so base city is less Tempe-specific | https://phoenixhandyman.net/ |
| 3 | Phoenix Handyman Services | (602) 833-2336 | Handyman | Tempe | https://www.handymanservicesphx.com/ | None published found | High — Own site is locally owned, confirms home maintenance/repairs/remodels at customers' homes, and lists its Tempe address (505 S Madison Dr) and this phone on the site | https://www.handymanservicesphx.com/ |
| 4 | The Cowboys Handyman Service AZ LLC | (928) 940-5618 | Handyman | Tempe |  | None published found | Medium — Google listing at 1522 E Southern Ave, Tempe (85282 area) classifies it In-Home Service, describes family-owned handyman work at homes serving Tempe, and publishes this call/text phone in the listing; no own website found | Google Business listing (search result, Tempe) |
| 5 | Right Hand Handyman | (623) 275-9886 | Handyman | Tempe |  | None published found | Medium — Google listing at 1215 E Lemon St, Tempe lists Handyman category and this public phone; handyman work is performed at customers' homes; no own website found | Google Business listing (search result, Tempe) |
| 6 | The HandyManBulance | (480) 528-4453 | Handyman | Tempe |  | None published found | Medium — Google listing at 1360 E Lemon St, Tempe lists Handyman category and this public phone; work is performed at customers' homes; no own website found | Google Business listing (search result, Tempe) |
| 7 | Granny's Little Helper, LLC Handyman | (480) 516-2569 | Handyman | Tempe |  | None published found | Medium — Google listing at 1753 E Broadway Rd, Tempe lists Handyman category and this public phone; work is performed at customers' homes. The website on the listing is an unrelated real-estate site, so no website was recorded | Google Business listing (search result, Tempe) |

## Dedupe / exclusion notes

- Dedupe checked against ~/workspace/van-squad/prospecting/rotation/day-53-dedupe-baseline.json (4,592 rows), all files under ~/workspace/van-squad/prospecting/, AND tonight's wave-1 day-53 files: **no name or phone matches** for any of the 7 businesses above — 0 duplicate skips among included businesses.
- Dedupe skip (wave-1): Grayhawk Handyman ((480) 491-6000, info@grayhawkhandyman.com) has a Tempe service-area page but was already included in tonight's wave-1 Gilbert 85295 handyman cell — not re-used here.
- Excluded — national franchise / dispatch-style listings: Mr. Handyman of Mesa, Tempe and Gilbert (national franchise), House Doctors Handyman, Tempe ((480) 940-9606, franchise), Ace Handyman Services East Valley (Ace Hardware franchise).
- Excluded — website not verifiable as the business's own: Az Valley Home Services LLC ((602) 699-5922, Mesa) — its listed website now serves an unrelated gambling page, so the business could not be verified from its own materials.
- Excluded — out of area on re-check: Consider It Done Handyman Service ((602) 281-0850) — own site now shows a Wickenburg, AZ base, not Tempe; AZ Fox Handyman ((602) 737-7282) — Glendale, AZ business, no Tempe confirmation; Hire A Son AZ ((480) 498-0057) — own site names Phoenix/Ahwatukee and surrounding areas only, no Tempe confirmation.
- Excluded — generic/lead-gen style listing with no identifiable local operator name: "Handyman Services" at 60 E Rio Salado Pkwy, Tempe ((480) 561-6561, usmapi.com directory page only).
- Emails: no business in this cell publishes an email address on its own website or listing that could be verified — leads file is empty ([]). No addresses were guessed. Emails are leads only — never written into any business profile.
