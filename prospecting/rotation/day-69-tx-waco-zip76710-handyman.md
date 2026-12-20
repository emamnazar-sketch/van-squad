# Day 69 — Waco, TX · ZIP 76710 · Handyman

Cell: Texas × Waco × ZIP 76710 × "Handyman" (exact label verified in ~/workspace/van-squad/js/data.js — `{ name: 'Handyman', ... }`). Public information only; each business's own website first, then public listings (Google Business).

Expansion note: ZIP 76710 is south Waco. Five qualifying businesses were found, so no formal expansion was needed; however, several are based in adjacent Waco-area ZIPs (downtown 76701, 76708, Woodway, Robinson) and rest on their own stated Waco service coverage, noted per business below. None publishes a ZIP-by-ZIP list naming 76710, so service_zips is ["76710"] only for each.

Insert-ready: 5 · Leads: 0

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Ace Handyman Services Waco | (254) 244-2116 | Handyman | Waco | https://www.acehandymanservices.com/offices/waco | — none found | Medium — locally owned and independently operated franchise location; own Waco page says so, prints "call to schedule service (254) 244-2116", and lists serving Waco, Hewitt, Woodway, Robinson and China Spring with in-home repair work; Google lists it Handyman at 510 Austin Ave, Waco with the same phone | Own website; Google listing |
| Project by Design | (254) 541-0338 | Handyman | Waco | http://www.projectbydesign.net/ | — none found | High — own site is titled "Handyman in Waco, Woodway & Hewitt TX", prints "Call or text Ron at 254 541 0338" throughout, lists Handyman Repairs among its services, and names Waco first in its service areas; work is done at customers' homes | Own website; Google listing |
| Mr. Handyman of Waco, Temple and Killeen | (254) 845-7244 | Handyman | Waco | https://www.mrhandyman.com/locations/texas/waco/ | — none found | Medium — locally owned and independently operated franchise location; own Waco location pages state that, print Phone: (254) 845-7244, and describe uniformed professionals doing repairs inside Waco homes; no 76710-specific page, so it rests on stated Waco-wide coverage | Own website (location pages); Google listing |
| Fix It Felix | (254) 420-9190 | Handyman | Waco | https://f-17.ueniweb.com/ | — none found | Medium — own site is titled "Fix It Felix - Handyman \| Waco", prints (254) 420-9190 and its address 3210 Proctor Ave, Waco, TX 76708 (adjacent ZIP), and describes handyman work at Waco properties; the site is a generic template, so confidence is Medium, not High | Own website; Google listing |
| Odd Job Specialists LLC | (254) 433-8041 | Handyman | Waco | https://oddjobspecialists.com/ | — none found | Medium — Google listing categorizes it Handyman at 2528 Massey Ln, Robinson, TX (immediately south of Waco) with phone +1 254-433-8041 and its own website; the site's text could not be extracted by the fetcher this run, so verification rests on the Google listing plus the live own domain | Google listing; own website (domain live, text not extractable) |

## Included — details

1. **Ace Handyman Services Waco** — (254) 244-2116 — Waco
   - Own site (fetched this run): "Locally Owned and Independently Operated — Ace Handyman Services Waco is your trusted, local team for home repair and improvement… Proudly serving Waco, Hewitt, Woodway, Robinson, and China Spring"; footer prints "call to schedule service (254) 244-2116". Services are repairs and maintenance inside customers' homes — on-site confirmed.
   - service_zips: ["76710"] (target ZIP within its stated Waco service area; it states city names, not ZIPs)

2. **Project by Design** — (254) 541-0338 — Waco
   - Own site (fetched this run): "Handyman in Waco, Woodway & Hewitt TX | Project by Design… Serving Waco · Woodway · Hewitt · Bellmead · Robinson"; owner Ron Harris; "Call or text Ron at 254 541 0338"; services include "Handyman Repairs — Drywall, leaks, light fixtures, refinishing and that whole punch list"; free on-site estimates at customers' homes — on-site confirmed.
   - service_zips: ["76710"] (target ZIP within its stated Waco service area; it states city names, not ZIPs)

3. **Mr. Handyman of Waco, Temple and Killeen** — (254) 845-7244 — Waco
   - Own location pages (fetched this run): "Professional Handyman Services in Waco, TX… Your local Mr. Handyman is independently owned and operated"; location business block prints "Mr. Handyman of Waco, Temple and Killeen — Phone: (254) 845-7244"; work is home repair and maintenance performed at customers' Waco homes — on-site confirmed.
   - service_zips: ["76710"] (target ZIP within its stated Waco coverage; it states place names, not ZIPs)

4. **Fix It Felix** — (254) 420-9190 — Waco
   - Own site (fetched this run): "Fix It Felix - Handyman | Waco… we can take care of all of your Waco property's needs – no job is too small… get in touch with us on +12544209190"; business block prints "3210 Procter, Waco, Texas, 76708" and "(254) 420-9190". Handyman work at customers' properties — on-site confirmed.
   - service_zips: ["76710"] (its own base is adjacent ZIP 76708; target ZIP is within Waco, which its own site claims; it states no ZIP list)

5. **Odd Job Specialists LLC** — (254) 433-8041 — Waco
   - Google listing: category Handyman, 2528 Massey Ln, Robinson, TX, phone +1 254-433-8041, website oddjobspecialists.com. Robinson borders south Waco / 76710. Its own website is live but returned no extractable text to the fetcher this run, so on-site handyman coverage of Waco rests on the listing's Handyman categorization and its Waco-adjacent base — the reason this is Medium.
   - service_zips: ["76710"] (target ZIP adjacent to its Robinson base and inside the Waco metro it serves per its listing; no ZIP list published)

## Leads (0)
No included business publishes a readable email on its own site or a claimed listing in the sources checked. (The one Waco handyman found publishing an email — No Bull Home Services, tyler@nobullhomeservicestx.com on its own site — was excluded as a dedupe skip, below, so no lead was taken from it.)

## Dedupe
- All 5 names and phones were checked against the rotation dedupe baselines (day62/day65/day68-dedupe-names.txt and -phones.txt, drawn from the live DB) and grep of ~/workspace/van-squad/prospecting/rotation/: zero name collisions and zero phone collisions for the included businesses.
- **Dedupe skip: No Bull Home Services** (Hewitt/Waco; (254) 300-2441 on its own site) — its name already appears in day62-dedupe-names.txt, i.e. it is already in the directory from an earlier rotation. Skipped despite qualifying on its own materials.

## Exclusions / near-misses
- **Just A Handyman** (833 Glasgow Dr, Waco; (254) 227-2020 on its Google listing) — NOT INCLUDED: its only web presence found is a Facebook page; on-site handyman work and the phone could not be verified from a business website this run.
- **Castillo Handyman Services** (1412 Burleson Ave, Waco; (254) 379-6639 on its Google listing) — NOT INCLUDED: no website found, so on-site service could not be confirmed from the business's own materials.
- **Garcia Handyman and Appliance Repair Services** (1200 N 61st St, Waco; (254) 203-2428) — NOT INCLUDED for this category: its Google primary category is Appliance Repair Service, not Handyman, and no website was found.
- **Pull Up** (225 N Industrial Dr, Waco; (254) 716-9739; pull-up.ueniweb.com) — NOT INCLUDED: its own site returned a payment/402 error to the fetcher this run, so its offer and phone could not be verified from its own materials.
- **Top Tier Cleaning and Handyman Services** (6611 Sanger Ave, Waco; (254) 235-7000) — NOT INCLUDED for this category: its Google primary category is Cleaning Service.
- **Lochridge Priest Home Services** (Waco; (254) 545-2688) — NOT INCLUDED for this category: an HVAC/plumbing/electrical contractor, not a general handyman service.
- National call-center / marketplace-only listings (Angi/Thumbtack/HomeAdvisor match pages) — excluded per the gates, not individually listed.

## Cell-result summary
TX × Waco × 76710 × Handyman: 5 insert-ready NEW businesses (1 High, 4 Medium), 0 published-email leads, 1 dedupe skip (No Bull Home Services — already in directory), no formal adjacent-ZIP expansion (adjacent-ZIP bases noted per business). Listing titles use the task-specified pattern "Handyman at your location". Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).
