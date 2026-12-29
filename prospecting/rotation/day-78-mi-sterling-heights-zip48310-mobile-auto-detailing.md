# Day 78 — Michigan × Sterling Heights × ZIP 48310 × Mobile auto detailing

- **Cell:** MI | Sterling Heights | 48310 | Mobile auto detailing (exact category label)
- **Date researched:** 2026-12-29
- **Expansion:** None needed — 5 qualifying businesses confirm service to Sterling Heights (including ZIP 48310 where stated) from their own materials.
- **Dedupe:** Every candidate name AND phone checked against (a) day78-dump-opening.json (6,373 businesses) and (b) `grep -r` across all of ~/workspace/van-squad/prospecting/ including day-78 files. All 5 included are clear on name and phone in the dump and were never inserted. Wings Mobile Detailing appears only as an *excluded-candidate note* in the Day-24 Dearborn batch (excluded there because Dearborn is not in its service list; Sterling Heights IS explicitly in its Fraser page service list) — never inserted, so not a duplicate. Already-inserted Metro Detroit detailers were NOT repeated: Hutsell's Attention to Detail (586) 404-5456, Axo Mobile Detailing (248) 275-7750, Dripp Detailing (810) 569-8010, YurCar Detailing (586) 217-8422, R Premium Detailing (586) 489-3930, Vickie V's Mobile Detailing (313) 398-0354, DetailXPerts, Exotic Detailing, Motor City Hand Wash, MEHL's, 313 Mobile Car Wash, Marry Me Mobile Detail, Agape.
- **Method:** Business's own website first for phone, mobile confirmation, service area, and any published email; public listings used only for discovery.

## Businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| P's Detailing Services | (586) 480-7201 | Mobile auto detailing | Sterling Heights | https://www.psdetailingservices.com/ | — none found on own site | High — own site headline "Mobile Auto Detailing", "we service your vehicle at your home or workplace", service list explicitly includes Sterling Heights, drop-offs at its Sterling Heights location; phone 586-480-7201 on site | https://www.psdetailingservices.com/ |
| Wings Mobile Detailing | (313) 572-4352 | Mobile auto detailing | Sterling Heights | https://www.wingsmobiledetailing.com/location/fraser-mi | — none found on own site | Medium — franchise location, but own Fraser page lists Sterling Heights in "Areas we serve", "We come to you" / detailing at doorstep home or office, local Fraser address 16356 Erin St and local phone (313) 572-4352 on page | https://www.wingsmobiledetailing.com/location/fraser-mi |
| A&F Auto Detailing | (586) 330-9136 | Mobile auto detailing | Sterling Heights | https://anfautodetail.com/mobile-detailing/sterling-heights | anfautodetailing@gmail.com — https://anfautodetail.com/mobile-detailing/sterling-heights | High — own Sterling Heights page: fully self-contained mobile (own water tank/generator), done at home or office, "ZIP codes served: 48310, 48312, 48313, 48314"; phone +1-586-330-9136 and email on page | https://anfautodetail.com/mobile-detailing/sterling-heights |
| Jerry Clean Mobile Detailing | (586) 488-6304 | Mobile auto detailing | Sterling Heights | https://jerrycleanmobiledetailingmi.biz/mobile-detailing | — none published on own site (form / "EMAIL US" link only, no address) | High — own site: mobile detailing right to driveway/garage/office, fully self-contained, "We service Sterling Heights, Roseville, Warren, Troy…"; phone (586) 488-6304 in site footer | https://jerrycleanmobiledetailingmi.biz/mobile-detailing |
| Z's Mobile Detailing | (586) 646-6365 | Mobile auto detailing | Sterling Heights | http://zs-mobile-detailing.designdetail.io/services/full-detailing | zsmobiledetailing0@gmail.com — http://zs-mobile-detailing.designdetail.io/services/full-detailing | High — own site: "We come to you anywhere in Warren or Sterling Heights", "We cover Warren, Sterling Heights, and surrounding communities", at home/office; phone 5866466365 and email printed on page | http://zs-mobile-detailing.designdetail.io/services/full-detailing |

## Email leads

2 published emails collected (kept separate from the directory, in the -leads.json file only):

| Business | Email | Source URL |
|---|---|---|
| A&F Auto Detailing | anfautodetailing@gmail.com | https://anfautodetail.com/mobile-detailing/sterling-heights |
| Z's Mobile Detailing | zsmobiledetailing0@gmail.com | http://zs-mobile-detailing.designdetail.io/services/full-detailing |

## Excluded

- **Hutsell's / Axo / Dripp / YurCar / R Premium / Vickie V's / DetailXPerts et al.** — already in live DB (see dedupe note) — skipped.
- **Morales Mobile Auto Detailing** ((586) 864-0675, Troy) — own site (Wix) could not be verified to explicitly confirm Sterling Heights service in accessible text; previously excluded in Warren cell for same reason — skipped on verification.
- **Sterling Heights Car Detailing** — own site confirms mobile service but publishes no phone — excluded, no verifiable public phone.
- **Mobile King Detailing** ((586) 275-7628, Sterling Heights listing) — listing says "Possibly Temporarily Closed", website is a placeholder (noaddress.com), no own materials confirming mobile service — skipped.
- **Cloud 9 Detailing, Brothers Detailing, Auto Protection Detailing, Detail Garage, Elite Restyling, Mfinity, Jax Kar Wash / Ace Auto Wash, CleanHub** — fixed shop/car-wash detailers in Sterling Heights with no confirmed mobile/on-site offer in own materials — storefront-only.
- **National Detail Pros** ((800) 601-0626) — national lead-gen/call-center, toll-free only.

## Files

- `day-78-mi-sterling-heights-zip48310-mobile-auto-detailing.md` — this batch file
- `day-78-mi-sterling-heights-zip48310-mobile-auto-detailing-inserts.json` — 5 businesses + 5 listings (validated with python3 -m json.tool)
- `day-78-mi-sterling-heights-zip48310-mobile-auto-detailing-leads.json` — 2 published-email leads (validated)

No database inserts were made; no files outside this batch were edited.
