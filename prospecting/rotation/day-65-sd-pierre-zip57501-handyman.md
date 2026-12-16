# Day 65 — South Dakota · Pierre · ZIP 57501 · Handyman

Cell: SD × Pierre × 57501 × "Handyman". Pierre is a very small market (~14k). ZIP expansion to adjacent Fort Pierre 57532 was attempted (see Jay Pearson Services exclusion below) and yielded no additional qualifying business, so the cell closes at 2. Neither business publishes a service-area ZIP list, so service_zips = ["57501"] for both rows (Handy Ones lists covered towns by name, including Pierre — towns are not converted into invented ZIPs).

Insert-ready: 2 · Leads: 0

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Handy Ones LLC | (605) 332-8130 | Handyman | Pierre | https://handyonesllc.com/ | — none collected: its site's "Send us an email" address is Cloudflare-obfuscated, not plainly published, so no address was recorded or guessed | High — own site calls itself "Best Handy Man service in Central South Dakota (Pierre, Onida, Blunt, Gettysburg & surrounding area)", lists Pierre under Areas Covered, and prints phone (605) 332-8130 on the same site; repair/remodel work is done at customers' homes | Own website https://handyonesllc.com/ | Name and phone checked against day65-dedupe-names.txt / day65-dedupe-phones.txt and grep of ~/workspace/van-squad/prospecting/ — no match. It appears in tonight's Sioux Falls batch files only as an EXCLUSION note (its own site places it in the Gettysburg/Pierre area, not Sioux Falls), which is not a duplicate; it legitimately belongs in this Pierre cell because Pierre is a stated covered area on its own site. Based in Gettysburg (901 E Blaine Ave, 57442); city recorded as Pierre per this cell, as Pierre is a named service area |
| R.A.Gs In Home Services | (573) 433-0184 | Handyman | Pierre |  | — none found | Medium — no own website found; its Google Business profile (210 N Taylor Ave, Pierre) gives primary category Handyman and its own profile description says "House calls available. No job to small but some can be to big", confirming on-site work; phone is as published on that profile. Caveat: the published number carries a 573 (Missouri) area code, not 605 — recorded exactly as published, not corrected | Google Business profile for R.A.Gs In Home Services, Pierre, SD | Name and phone checked against day65 dedupe files and prospecting grep — no match |

## Leads (0)
- None. Handy Ones LLC's email is obfuscated behind Cloudflare email protection on its own site and is not plainly published anywhere checked; no address was guessed or decoded. R.A.Gs publishes no email.

## Excluded / deduped candidates
- **Jay Pearson Services** — Fort Pierre, 114 E 8th Ave, (605) 280-6868 — EXCLUDED (expansion candidate, ZIP 57532): only a bare Google listing was found — primary category Handyman, but no own website, no profile description, and no own materials confirming handyman service performed on-site at customers' homes. Fails the own-materials confirmation gate; not a duplicate (name/phone not in dedupe files).
- **Wheelhouse Plumbing Inc.** (Pierre, (605) 224-2489), **Mattheis Plumbing** (Pierre, (605) 280-3660), **Allied Plumbing and Heating** (Pierre, (605) 494-2001) — EXCLUDED on category fit: plumbing-only single-trade businesses; no stated general handyman service.
- **Will Clark Electric** (Fort Pierre, (605) 223-2143) — EXCLUDED on category fit: electrical-only single trade.
- **Leingang Home Center** (Pierre, (605) 224-9662) — EXCLUDED: storefront home-improvement/remodel center and building-material store, not a mobile handyman service.
- **ProsNearby / OneElder / KBHomeFix Pierre handyman pages** — EXCLUDED: national lead-gen / referral marketplaces with no local operator of their own.
- **Mr. Handyman (South Dakota page)** — EXCLUDED: national franchise page with no Pierre-area location or local phone confirmed.

## Dedupe method
Every included name (lowercase) and phone was checked against ~/workspace/van-squad/prospecting/rotation/day65-dedupe-names.txt and day65-dedupe-phones.txt, and grep-searched across ~/workspace/van-squad/prospecting/. No included name or phone matched anywhere. Handy Ones LLC's mentions in tonight's Sioux Falls files are exclusion notes only, not inserts.
