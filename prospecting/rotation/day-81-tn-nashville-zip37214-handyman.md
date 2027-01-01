# Day 81 — Tennessee × Nashville × ZIP 37214 × Handyman

- **Cell:** TN | Nashville | 37214 | Handyman (exact label as instructed)
- **Date:** 2027-01-01 (Day 81 run)
- **Expansion:** None needed — 5 qualifying businesses found serving Nashville including the 37214 / Donelson area. No adjacent-ZIP expansion was required to reach 3+.
- **service_zips:** No business below publishes a ZIP-code list, so every business gets ["37214"] only. City/neighbourhood service areas (Donelson, Hermitage) and base addresses in other ZIPs were NOT converted into ZIPs.
- **Mobile/on-site:** Each business's own website confirms handyman work performed at the customer's home in Nashville. Mr. Handyman of E. Nashville and Hendersonville has a dedicated Donelson page; MidTenn Handyman and Nashville Handyman Services both name Donelson and Hermitage in their own Nashville service-area materials.
- **Dedupe:** Every candidate name AND phone checked against /tmp/vs81/db-names-phones.txt (live DB + tonight's waves 1–2) and grep across ~/workspace/van-squad/prospecting/. The 5 below had no name or phone match. Other Nashville handyman rows in the DB are distinct operators with different phones (see skips).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Mr. Handyman of E. Nashville and Hendersonville | (615) 551-4653 | Handyman | Nashville | https://www.mrhandyman.com/e-nashville-hendersonville/geo/donelson/ | — none published on its own site that could be verified (request-service form only) | High — locally owned franchise office (distinct from the W. Nashville operator already in DB): its own Donelson page describes Donelson handyman professionals doing door repair, carpentry, drywall and bathroom work in customers' homes, lists Donelson and Hermitage in its service area, names local owners John and Sarah Gentry on its Madison page, and prints Phone: 6155514653 with address 339 B Rockland Road, Hendersonville, TN 37075; same phone on its Google listing | https://www.mrhandyman.com/e-nashville-hendersonville/geo/donelson/ |
| MidTenn Handyman | (615) 800-4269 | Handyman | Nashville | https://midtennhandyman.com/ | — none collected: its own homepage email is obfuscated in fetched text ("[email protected]"), so no verbatim address could be verified — not guessed | High — own site: "Handyman Services in Nashville, TN", "Licensed, Bonded & Insured Home Repair Professionals", homepage prints (615) 800-4269 repeatedly and lists small in-home jobs (drywall, faucet, door, ceiling fan, shelving); its own Nashville service-area page names Donelson and Hermitage and prints "Phone: (615) 800-4269"; Tennessee License #83029 stated on its own site | https://midtennhandyman.com/ |
| Nashville Handyman Services | (615) 553-3168 | Handyman | Nashville | https://nashville-handyman.com | — none published on its own site that could be verified | High — own site: "Your Trusted Nashville, TN Handyman Services", comprehensive in-home handyman list (drywall, painting, fixtures, minor plumbing/electrical, doors/windows, tile, flooring, furniture assembly), "From East Nashville to Bellevue, and from Green Hills to Donelson, we bring professional and friendly service to your doorstep", service-area list includes "Madison, Donelson and Hermitage", prints "Phone: 1+615-553-3168" / "Call 615-553-3168"; its LinkedIn company page gives Headquarters Nashville, Tennessee 37214 — the target ZIP itself | https://nashville-handyman.com |
| Nashville's Handyman Service | (615) 637-3283 | Handyman | Nashville | https://nashvilleshandymanservice.com/ | — none published on its own site that could be verified (estimate form only) | Medium — own site: "a handyman service based in Nashville, Tennessee, family owned since 2012, owned and operated by Michael Blair", one-visit in-home small-job service (general repairs, drywall/patching, mounting, assembly, trim carpentry) across Nashville / Middle Tennessee, footer prints Phone: +16156373283 / (615) 637-3283; Donelson not named individually on the fetched homepage, so held at Medium | https://nashvilleshandymanservice.com/ |
| Nashville Pro Handyman and Remodeling | (615) 982-7070 | Handyman | Nashville | http://nashville-pro.com/ | hello@nashville-pro.com — published on its own site, http://nashville-pro.com/ | Medium — own site prints "(615) 982-7070 \| hello@nashville-pro.com" and describes professional home upgrades/repairs in Nashville; its Google listing describes it as providing "professional remodeling and handyman services in the Metro Nashville area" for homeowners, real estate agents, investors and landlords, with Tennessee Home Improvement Contractor License #8494, address 110 Antler Ridge Cir, Nashville; remodel-leaning, so held at Medium | http://nashville-pro.com/ |

## Email leads

1 published address collected, from the business's own website: hello@nashville-pro.com (Nashville Pro Handyman and Remodeling). Recorded in day-81-tn-nashville-zip37214-handyman-leads.json.
Note: MidTenn Handyman's homepage email was obfuscated in the fetched text, so no address was collected for it — never guessed.

## Dedupe skips (already in live DB / earlier prospecting)

- Mr. Handyman of W. Nashville, Belle Meade, Clarksville, (615) 558-5092 — already in DB (Day 27, Nashville 37209 cell); different operator/phone from the E. Nashville operator included above
- ER Handyman Services, (615) 709-6010 — already in DB (Day 27)
- Handyman Home Solutions, (629) 325-3433 — already in DB (Day 27)
- Your Pros, (615) 263-9898 — already in DB (Day 27)
- Truly Handy, (931) 219-7164 — already in DB (Day 27)
- Guthrie's Ace Handyman Services, (615) 237-8631 — already in DB (Day 27)
- HM Handyman Services, (615) 389-4365 — already in DB

## Excluded

- **Liotta's Handyman, (615) 925-0592** — EXCLUDED: its own domain liottashandyman.com now resolves to a parked GoDaddy page ("Parked domain... Links to independent local providers, no affiliation with prior owner") promoting a (888) 123-4567 call number — lead-gen/parked, not a verifiable local operator site.
- **Bax Homeworks - Nashville, (615) 836-9566 (listing)** — EXCLUDED: its own site baxhomeworks.com now presents only Jefferson City / Columbia / Lake Area, Missouri remodeling (address 5003 Contractors Ln, Jefferson City, MO, phone (573) 680-5775); no Nashville handyman service or Nashville phone confirmed from its own materials.
- **The Nashville Handyman, thenashvillehandyman.com** — EXCLUDED (Day 27 precedent, unchanged): own homepage prints no phone in fetched text; listing phone (615) 243-7426 conflicts with the office number (615) 829-6814 in its own listing description — phone not verifiable, not guessed.
- **CrewPros Nashville, (615) 234-1555** — EXCLUDED (Day 27 precedent): own Nashville page presents a full-service remodeling/construction company, no handyman small-job service confirmed.
- **Cransten Service All Stars** — EXCLUDED: national handyman platform/lead-gen operation; also shown as possibly temporarily closed.
- **MC Handyman Service, (615) 480-5287; Perfect Fit Handyman Services LLC, (615) 275-8171** — EXCLUDED: Facebook/Instagram only, no own website whose materials could confirm on-site handyman service and phone together.
- **Home Tech Solutions, Jack of All, Absolute Home Repair, DHandyman and similar** — EXCLUDED: no own website verified in this run confirming on-site handyman service and phone together (listing-only).
- **Thumbtack / HomeAdvisor / Angi listings** — national lead-gen/marketplace listings, never used as a source for a business.

## Files

- day-81-tn-nashville-zip37214-handyman.md (this file)
- day-81-tn-nashville-zip37214-handyman-inserts.json — 5 businesses + 5 listings, validated with python3 -m json.tool
- day-81-tn-nashville-zip37214-handyman-leads.json — 1 lead, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
