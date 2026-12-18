# Day 67 — Wichita, KS · ZIP 67204 · Mobile auto detailing

**Insert-ready: 3 businesses (+3 listings). Leads: 2.**

Category label verified in ~/workspace/van-squad/js/data.js: "Mobile auto detailing" (exact).

Cell note: 67204 is northwest/central Wichita (Riverside / North End). No included business is addressed inside 67204 itself except Wichita Detailing Co. (3045 W Columbine Ln, 67204), which was already inserted in the Day-11 67207 cell and is deduped out here. The three included businesses are Wichita mobile operators whose own websites state they come to the customer in Wichita, covering 67204. No adjacent-ZIP expansion was needed — 3 qualifying NEW businesses were found (≥3). service_zips: no included business publishes a ZIP-code list; each states Wichita / Wichita-area mobile service in city names only, so each row carries only the target ZIP 67204.

## Included

| # | Business | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe notes |
|---|----------|-------|----------|------|---------|--------------------------|-----------------------|--------|--------------|
| 1 | RP Auto Detailing ICT | (316) 655-3741 | Mobile auto detailing | Wichita | https://rpautodetailingict.com/ | None collected — its own site shows the email behind an obfuscated "[email protected]" link, so no address could be read verbatim and none was guessed | **High** — phone printed on its own website ("PHONE: (316)655-3741", "Contact us today at 316-655-3741"). Mobile confirmed on its own About page: "your premier mobile detailing service in Wichita and the surrounding areas" and "our mobile team brings convenience and quality directly to you… Whether you're at home, work, or elsewhere" | Own site https://rpautodetailingict.com/about-us/ and https://rpautodetailingict.com/auto-detailing/ | Was a *held near-miss* (never inserted) in the Day-11 67207/67217 cells because its mobile page then read as generic content; its own About page now states its own mobile service directly, clearing it. Grep of all prospecting files: name/phone appear only in those held notes — no insert, no duplicate. |
| 2 | Whips Washing | (316) 249-0040 | Mobile auto detailing | Wichita | https://www.whipswashing.com | whipswashing@gmail.com — own website Book a Detail section, https://www.whipswashing.com | **High** — phone and email printed on its own website ("Phone (316) 249-0040", "Email whipswashing@gmail.com"). Mobile confirmed on its own site: "Service Area Mobile Service — Wichita, KS & Surrounding Areas" and "We come to you or you come to us" (a Park City drop-off shop also exists, but mobile-to-customer is a headline offer). BBB listing agrees: Whips Washing LLC, (316) 249-0040, Park City, KS 67219 | Own site https://www.whipswashing.com ; BBB Wichita mobile-car-wash category listing; own LinkedIn ("mobile service coming straight to you") | Zero hits for name, phone, or email in any prospecting file — new. Not the Florida "WHIPS CLEAN" or other similarly named businesses. |
| 3 | Kelmor Fleet & RV Detailing | (316) 213-2300 | Mobile auto detailing | Wichita | https://kelmordetailing.com/ | kelmordetailing@gmail.com — own website footer, https://kelmordetailing.com/ | **Medium** — phone and email printed on its own website footer ("(316) 213-2300 kelmordetailing@gmail.com"). Mobile confirmed extensively on its own site: "Mobile detailing for fleets and RVs", "We come to you", "Kelmor is a mobile detailing business serving Wichita and Andover, Kansas… cleaned where they're kept". Marked Medium, not High: its scope is fleet/RV/work-van/semi detailing rather than general passenger-car detailing, though work vans and fleet vehicles are core auto detailing | Own site https://kelmordetailing.com/ | Zero hits for name, phone, or email in any prospecting file — new. |

## Leads (2)

- Whips Washing — whipswashing@gmail.com (own website Book a Detail section)
- Kelmor Fleet & RV Detailing — kelmordetailing@gmail.com (own website footer)
- RP Auto Detailing ICT: no lead collected — its site's email is obfuscated and could not be read verbatim; not guessed.

## Dedupe

- Grep of every file under ~/workspace/van-squad/prospecting/ for each included name and phone (formatted and digit forms) and each email: **zero insert collisions**. The only hits were the Day-11 held near-miss notes for RP Auto Detailing ICT (never inserted; cleared here on stronger own-site evidence, see above).
- Strictly deduped against the ten Wichita mobile detailers already inserted in Day-11 cells 67207/67217 — none repeated here: In The Details LLC (316) 247-2233, 2U Auto (316) 302-5668, B&R Mobile Detailing (620) 204-1724, Parker's Detail, LLC (316) 350-7550, Wichita Detailing Co. (316) 272-2417 — the one detailer actually addressed in 67204 (3045 W Columbine Ln) — Mobile Recon Detail Company (316) 371-8042, Derby Mobile Detailing (316) 794-6359, Mac's Mobile Detailing (909) 684-0250, Glazed Auto Detailing (316) 771-9426, MF Auto Detail (316) 640-7346.

## Near-misses (real businesses, held — not included)

- **ICTDeluxe** (100 S Market St, Wichita; (316) 573-8422; ictdeluxe.com) — phone on public listing, but no mobile / come-to-you statement verified from its own materials in this run (a direct fetch of its site failed in this run and was not retried) → held, same as Day-11 cells.
- **Shine Like Mine Detailing & Headlight Restoration of Wichita** (1957 N Bellick Court, Wichita; (620) 200-6616) — its own Facebook posts say "Mobile Detailing – We come to you", but there is no own website and the phone appears only in social posts → held, same as Day-11 cells.
- **At Your Place Detailing** (1435 W Haskell St, Wichita; (316) 644-0325) — name implies at-customer service and a listing phone exists, but no website or own materials confirming mobile service found → held.
- **Keepers Mobile Detailing LLC** (500 N Sheridan Ave, Wichita; (316) 300-1803) — own website previously found hijacked/compromised, so no own-materials verification → held, same as Day-11 cells.
- **Elite Mobile Detail, Inc.** (710 S Goebel Cir, Wichita, KS 67207, per its LinkedIn) and **Extra Mile Auto Detailing** (Wichita, per its LinkedIn; extramileautodetailing.com) — mobile claims rest on LinkedIn only; no verifiable public phone for the Wichita operators found (identically named businesses in other states muddy the search) → held.
- **Xpress Car Care, LLC** (Wichita, KS 67214; (316) 751-6571, BBB mobile-car-wash listing) — the only website under that exact name found belongs to an Auburn, AL business with a different phone, so the Wichita operator's own materials could not be verified → held.
- **Cam's Mobile Detailing** ((620) 720-1314) — Great Bend / Barton County, KS, not Wichita → out of territory. **Road Warrior Mobile Detailing, LLC** ((818) 632-3181) — Topeka, KS → out of territory.

## Excluded (wrong model / unusable)

- Fixed shops in/near 67204 with no mobile claim verified: Hackney's Custom Car Care (340 N Indiana Ave; (316) 262-5326; also possibly temporarily closed; own description calls itself a detailing "shop"), Dave's Detail (406 S Market St; (316) 323-7078), B-Rads Auto Detailing (220 S Washington Ave; (316) 990-7873), Joe's Professional Detail Center (206 N Seneca St; (316) 262-2486), TJ's Detail (614 N Cleveland; (316) 263-3448), Abbott Auto detail (1139 S Water St; (316) 993-0660), Holder's Detailing (3844 W 31st St S; (316) 708-8188), Q Kustoms (1520 W Douglas Ave; (316) 352-7041), Midwest Garage Vinyl & PPF / Snap Restyling (1410 E 2nd St N), Wichita Wrap Company (700 N Market St; wraps/signage).
- **National Detail Pros** (nationaldetailpros.com/kansas/wichita) → national lead-gen with an (800) help line and no local Wichita operator → excluded.

## Cell-result summary

KS × Wichita × 67204 × Mobile auto detailing: **3 insert-ready businesses (2 High, 1 Medium), 2 published-email leads**, no ZIP expansion used (all three serve Wichita citywide from their own materials, covering 67204), 0 dedupe skips among included businesses. The target ZIP's own addressed mobile detailer (Wichita Detailing Co.) was already in the directory from Day 11, so this cell adds three genuinely new Wichita mobile operators.
