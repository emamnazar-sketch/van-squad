# Day 71 — Iowa / West Des Moines / ZIP 50263 / House cleaning

Cell: IA | West Des Moines | 50263 | "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-22
Rotation: 2, Day 71
Status: PREPARED, NOT INSERTED

Note on ZIP 50263: 50263 is primarily a Waukee ZIP in the West Des Moines / Waukee area. Businesses with a dedicated Waukee presence are listed with city Waukee (their own city, per brief); service-area businesses that explicitly name West Des Moines are listed with city West Des Moines. No expansion beyond 50263 was needed — 5 qualifying businesses were found for this cell.

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Diamond House Cleaning | (515) 513-3187 | House cleaning | West Des Moines | https://diamondhousecleaningiowa.com/ | diamondhousecleaningiowa@gmail.com — https://diamondhousecleaningiowa.com/ | High — own site offers recurring, deep and move-in/out house cleaning in customers' homes, prints "Call 515-513-3187" and the email on the site, says "locally owned … not a franchise or a gig app," and lists Waukee and West Des Moines in its service areas (dedicated Waukee and West Des Moines pages; based in Urbandale) | Own website https://diamondhousecleaningiowa.com/ |
| Luna Comercial Cleaning LLC | (515) 400-7514 | House cleaning | Waukee | https://lunacomercialcleaningllc.com/locations/waukee | lunasccllc@gmail.com — https://lunacomercialcleaningllc.com/locations/waukee | High — own dedicated Waukee location page offers recurring cleaning for families, move-in cleans and post-construction cleaning in Waukee homes (Downtown Waukee, Kettlestone, Sugar Creek), prints both phones (515) 400-7514 / (515) 868-9803 and the email on the page; locally owned, based in Des Moines; primary phone used is (515) 400-7514 | Own website https://lunacomercialcleaningllc.com/locations/waukee |
| A Clean Slate Maid & Maintenance Service | (515) 577-2392 | House cleaning | West Des Moines | https://desmoinesbestcleaning.com/ | info@a-cleanslate.com — https://desmoinesbestcleaning.com/house-cleaning-faq/ | High — own site/FAQ offers recurring, one-time, deep and move-in/out residential house cleaning in homes, prints "Call or text 515-577-2392" and the email on the site, says locally owned since 2013, and lists West Des Moines and Waukee in its service area | Own website https://desmoinesbestcleaning.com/house-cleaning-faq/ |
| Enforce Cleaning | (515) 943-0332 | House cleaning | West Des Moines | http://www.enforcecleaning.com/ | None published found | High — own site has a "House Cleaning" section cleaning houses, townhouses, condos and apartments at customers' homes (weekly/biweekly/monthly, deep, move-in/out), prints (515) 943-0332 on the site, says locally owned and operated, and lists Waukee and West Des Moines in its service areas (address on site is Clive) | Own website http://www.enforcecleaning.com/ |
| C.A.M.S. Cleaning and Maintenance Solutions | (515) 478-9443 | House cleaning | Waukee | http://camssolutions.com/ | None published found | Medium — own site offers "Residential Cleaning … we handle homes, apartments, and rental properties" including one-time deep and move-in/move-out cleaning; Google listing gives Waukee address 697 SE Frontier Ave, Waukee and phone (515) 478-9443 — phone is from the Google listing, not rendered on the fetched homepage, hence Medium | Own website http://camssolutions.com/ ; Google listing |

## Dedupe

- Checked every candidate name AND phone against all files in ~/workspace/van-squad/prospecting/ (grep) AND ~/workspace/van-squad/prospecting/rotation/day71-dump-opening.json (5,929 businesses). No included business matches by name or phone.
- Day 17 West Des Moines 50265 House cleaning businesses were NOT re-included: The Queen of Clean (515) 528-8723, Metro Maids Des Moines (515) 444-5890, Chicks Who Shine (515) 249-2955, Kate Keeps It Klean (515) 901-5655, White Glove Cleaning Service (515) 223-9603 — all skipped as duplicates already in the directory.
- phClean (515) 985-2929 — already in the directory (Day 17 Des Moines cells); dedupe skip.
- Clean Des Moines (515) 251-3952 — already flagged in Day 17 with conflicting commercial-only vs residential reads and removed before insert there; not re-included here.

## Excluded

- The Queen of Clean, Metro Maids Des Moines, Chicks Who Shine, Kate Keeps It Klean, White Glove Cleaning Service, phClean — duplicates from Day 17 (see Dedupe).
- Molly Maid, Merry Maids, MaidPro, Two Maids, The Cleaning Authority, The Maids, CottageCare — national franchises with no distinct local operator identified; excluded per brief.
- Homeaglow, Care.com, Angi, Expertise.com, Sirfus — lead-gen / aggregator platforms, no single local operator; excluded.
- thats clean (Waukee, (515) 954-8485) — own site lists office cleaning, rental/Airbnb and new-construction cleaning only; no general residential house cleaning confirmed from its own materials.
- Eco Cleaning Services (Clive/Ankeny, (515) 999-5003) — own site lists carpet, furniture, rug, tile and window cleaning only; no house cleaning.
- Susi Clean (West Des Moines, (515) 865-7445) — own website still redirects / could not be fetched in this run, so no own-materials confirmation of residential house cleaning; not included rather than guessed (same treatment as Day 17).
- Clean Stories LLC (Johnston, (515) 240-7824) — own domain now resolves to a BookingKoala platform page, not the business's own house-cleaning materials; no own-materials confirmation.
- SmartClean (Waukee, (515) 331-8940) — own description is a commercial cleaning company only; no residential house cleaning confirmed.
- Window Worx, CJ's Window Cleaning Services, Birdie Window Cleaning, First Choice Pro Wash — window / pressure washing only, not house cleaning.
- Clean Des Moines — see Dedupe (conflicting Day 17 reads).

## ZIP note

Target ZIP 50263 yielded 5 qualifying businesses, so no expansion to an adjacent ZIP was needed. No included business published a ZIP-code service list, so service_zips is ["50263"] only for every entry.

## Count

- Qualifying businesses prepared: 5
- Email leads: 3 (Diamond House Cleaning, Luna Comercial Cleaning LLC, A Clean Slate Maid & Maintenance Service)
- Files: day-71-ia-west-des-moines-zip50263-house-cleaning.md, -inserts.json (5 businesses + 5 listings), -leads.json (3 entries)
- Status: PREPARED, NOT INSERTED
