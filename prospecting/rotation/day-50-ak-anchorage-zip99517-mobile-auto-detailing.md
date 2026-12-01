# Day 50 — AK, Anchorage, ZIP 99517, Mobile auto detailing

- **Cell:** State AK | City Anchorage | ZIP 99517 | Category "Mobile auto detailing" (exact label)
- **Date:** 2026-12-01
- **Expansion note:** Fewer than 3 businesses qualified in 99517, so the sweep was expanded to adjacent Anchorage ZIP 99503 (Spenard/Midtown) as permitted, and in practice covered all of Anchorage, since Anchorage's mobile detailers are citywide operators rather than ZIP-specific. No additional qualifier was found in 99503 or elsewhere in Anchorage.
- **Dedupe note:** Checked against ~/workspace/van-squad/prospecting/rotation/day-50-dedupe-baseline.json (4,378 existing businesses) by exact name and phone, and grepped all of ~/workspace/van-squad/prospecting/rotation/day-50-*.md and *-inserts.json. Wave 1 (ZIP 99502 cell) already claimed Anchorage's four verified mobile detailers — Arctic Car Detailing (907) 759-8138, New Gen Auto Detailing (907) 302-0970, Butler Mobile Detailing (907) 331-9790, Mobile Auto Detail (907) 841-9555 — all skipped here as duplicates (see Exclusions). Candidates were also deduped within the cell.
- **Result:** 0 qualifying businesses. Anchorage's verified mobile-detailing market was exhausted by the wave-1 99502 cell; every remaining candidate failed a gate (fixed shop, mobile service unconfirmed from its own materials, no verifiable public phone, wrong city, or duplicate name in the live database). No padding was added.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| _(none — no business passed all gates in this cell)_ | | | | | | | | |

## Exclusions

- **Arctic Car Detailing** — (907) 759-8138 — DUPLICATE: already claimed in wave 1 (day-50 ZIP 99502 cell). Same name and phone = skip.
- **New Gen Auto Detailing** — (907) 302-0970 — DUPLICATE: already claimed in wave 1 (day-50 ZIP 99502 cell). Same name and phone = skip.
- **Butler Mobile Detailing** — (907) 331-9790 — DUPLICATE: already claimed in wave 1 (day-50 ZIP 99502 cell). Same name and phone = skip.
- **Mobile Auto Detail** — (907) 841-9555 — DUPLICATE: already claimed in wave 1 (day-50 ZIP 99502 cell). Same name and phone = skip.
- **Anchorage Mobile Detailing (anchmobiledetailing.com / "Mobile Clean")** — cached contact page shows (907) 302-1891 and akmobileclean@gmail.com with a mobile-service claim, but the live domain now serves an unrelated life-insurance site (verified by direct fetch 2026-12-01) and the business's current site presents it as a Georgia operation. Conflicting/stale Anchorage attribution — excluded as unverifiable for Anchorage (also excluded in wave 1).
- **Anchorage Mobile Detailing (anchmobiledetailing.com, Squarespace)** — own site says vehicle care "delivered when and where you need it," but no verifiable public phone appears on its site or in any listing found. Excluded: no verifiable phone (also excluded in wave 1).
- **Detail Kings / Detail Kings 907** — PocketSuite booking page (10601 Spruce View Loop, Anchorage) shows no public phone and no explicit mobile/come-to-you claim. Excluded: no verifiable phone, mobile unconfirmed (also excluded in wave 1).
- **Alpenglow Auto Detail** — (907) 202-2849, 1801 McKinley Ave, Anchorage — Google listing phone verified, and an Alaska Business Magazine article (Oct 2026) profiles owner Jacob Thompson, but no own website or own materials confirming mobile/on-site service could be found; the article describes shop-based work on recovered vehicles. Excluded: mobile not confirmed from the business's own materials.
- **Northern Lights Detailing** — (907) 202-0846, 4200 Shoshoni Ave, Anchorage — own Square booking site lists detailing packages but makes no mobile/come-to-you claim. Excluded: mobile not confirmed from own materials.
- **Attention 2 Detail** — (907) 560-3266, 701 W 54th Ave, Anchorage — fixed address; own site (attention2detailak.net) could not be fetched and no mobile claim was found in its listings; the exact name also already exists in the live database (a Portland, OR business, (503) 515-6578), so the name itself is a dedupe collision. Excluded.
- **Anchorage Auto Spa** — (907) 717-4247, 3808 Wilson St — own site presents a fixed-location ceramic-coating/paint-correction studio (Alaska's first System X installer) with no mobile claim. Storefront-only, excluded. (Its site does publish anchoragedetail@gmail.com, but the business does not qualify, so no lead was recorded.)
- **Organic Oasis Auto Detailing** — (907) 903-0006, 5610 Old Seward Hwy Unit J — own site invites customers to come to them ("We're the guys to come to") at a fixed unit; no mobile claim. Excluded.
- **Interior Shine Auto Detailing** — W 46th Ave, Anchorage — only phone found is a (330) Ohio number, no website, and no mobile claim in its own materials. Excluded: no verifiable local public phone, mobile unconfirmed.
- **Mobile Detail N Co (sites.google.com/view/mobiledetailnco)** — Google Sites page advertises mobile detailing with prices including travel/home visits, but publishes no business name beyond the site slug, no phone, and no location. Excluded: no verifiable phone, Anchorage location unverifiable.
- **Kings Auto Detailer (sites.google.com/view/kingsautodetailer)** — own page claims a "mobile/at home detailing service," but publishes no phone and no location; no Anchorage listing could be verified. Excluded: no verifiable phone, location unverifiable.
- **Deoore's Detailing (Mobile)** — (907) 691-8413, 16606 Marcus St, Eagle River — Google listing name states mobile service, but the business is based in Eagle River, not Anchorage, and no own materials confirming Anchorage service were found. Excluded: wrong city for this cell.
- **Valiant Detailing** — (907) 521-4683, 276 E Danna Ave, Wasilla — own site (valiantdetailing.us) lists interior/exterior packages with no mobile/come-to-you claim, and the business is Wasilla-based. Excluded: wrong city, mobile unconfirmed.
- **AK Keeping It Clean** — (907) 301-0743, 700 W 59th Ave — fixed car wash/detail shop, appointment details at its location. Excluded.
- **Meticulous Auto Detailing** — 510 W 41st Ave, Anchorage — no phone published in its listing and no mobile claim found. Excluded: no verifiable phone.
- **Morris Auto Detail, Anchorage Auto Detail, RT Elite Detailing, Twisted Auto Detail, The Purple Turtle Fine Auto Detailing, Cyber Express Car Wash & Detail Center, K Speed Wash, Mountain View Car Wash** — fixed shops / car washes with no mobile claim in their own materials. Excluded (several also covered in wave-1 exclusions).
- **Local Service Group (Anchorage car detailing page)** — lead-gen page with a 1-800 number, no local operator. Excluded.
