# Day 80 — Kentucky × Lexington × ZIP 40504 × Handyman

- **Cell:** KY | Lexington | 40504 | Handyman (exact label as instructed)
- **Date:** 2026-12-31 (Day 80 run)
- **Expansion:** None needed — 4 qualifying businesses found serving Lexington including 40504. No adjacent-ZIP expansion was required to reach 3+.
- **service_zips:** No business below publishes a ZIP-code list, so every business gets ["40504"] only. City-name service areas were NOT converted into ZIPs.
- **Mobile/on-site:** Each business's own website confirms handyman work performed at the customer's home in Lexington. Jack Of The Trade states "we come to you" / Lexington, KY; Handyman Connection states craftsmen provide home repair in Lexington homes.
- **Dedupe:** Every candidate name AND phone checked against /tmp/vs80/db-names-phones.txt (live DB + tonight's earlier inserts) and prior prospecting files. The 4 below had no name or phone match. Other "Handyman Connection" rows in the DB are different cities' franchise operators with different phones — the Lexington operator (owner Chris Schenk, named on its own Lexington page) is distinct.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Handyman Connection of Lexington | (859) 276-1811 | Handyman | Lexington | https://handymanconnection.com/lexington/ | — none published (estimate form only) | High — own Lexington page prints (859) 276-1811 in header/footer, names local franchise owner Chris Schenk, lists in-home carpentry/drywall/painting/flooring/electrical/plumbing services in Lexington; same phone on Google listing. Site also promotes (859) 549-5429 for estimates — 276-1811 used as the listing/footer phone matching Google. | https://handymanconnection.com/lexington/ |
| Jack Of The Trade: Handyman Services | (859) 438-2150 | Handyman | Lexington | https://jackofthetradehandyman.com/ | jackofthetradehandyman@gmail.com — published in Contact block of its own site, https://jackofthetradehandyman.com/ | High — own site: "Locally owned · Owner-operated · Lexington, KY", owner Franklin Roche Jr. does every job himself, decks/fences/drywall/painting/TV mounting/gutters at customers' homes, "Text a photo to (859) 438-2150", "we come to you" | https://jackofthetradehandyman.com/ |
| Tylers Handyman Service | (859) 559-1570 | Handyman | Lexington | http://www.tylershandymanservice.com/ | — none published on its own site that could be verified | High — own site: "Lexington's one stop shop for all of your home remodel and repair needs", small home-repair jobs, footer prints "Tylers Handyman Service, 3044 Tuscaloosa Lane, Lexington, KY 40515, 859.559.1570"; same phone on Google listing. Note: Day-26 held this out because the phone was not in its fetched site text then — it IS in the footer text fetched this run. | http://www.tylershandymanservice.com/ |
| AG Home Services Handyman | (859) 777-4735 | Handyman | Lexington | http://aghomeservice.com/ | — none published on its own site that could be verified | Medium — own site confirms owner Armando Galtieri owns/operates a contracting/handyman business in Lexington doing jobs of all sizes at customers' homes, but the phone was not in the fetched homepage text; phone (859) 777-4735 is from its Google listing naming the same site aghomeservice.com | http://aghomeservice.com/ |

## Email leads

1 published address collected, from the business's own website: jackofthetradehandyman@gmail.com (Jack Of The Trade: Handyman Services). Recorded in day-80-ky-lexington-zip40504-handyman-leads.json.
Note: Arorix Home Solutions publishes arorixhomes@gmail.com on its site, but the business is excluded below (phone duplicate), so its email was NOT collected.

## Dedupe skips (already in live DB / earlier prospecting)

- Lancelot and Son Handyman Service, (859) 474-1236 — already in DB (Day 26, 40517 cell)
- Handyman Services Lex LLC, (859) 346-9129 — already in DB (Day 26)
- Paul's Handyman Solutions, (859) 227-8314 — already in DB (Day 26)
- My Old Kentucky Home Repair, (859) 940-3376 — already in DB (Day 26)
- The Higher Hands Handyman, (859) 279-1951 — already in DB (Day 26)
- Mr. Handyman of Lexington, (859) 318-1006 — already in DB (Day 26)
- Arorix Home Solutions / No Bull Home Services, (859) 421-9511 — phone already in DB as "No Bull Home Services"; same phone on arorixhomesolutions.com handyman page, so skipped by phone dedupe regardless of name

## Excluded

- **Ace Handyman Services Greater Lexington, (859) 305-9928** — Google listing shows "Permanently Closed".
- **Get-it-Done Guy Handyman, (859) 576-0846** — Google listing shows "Permanently Closed"; its website returned 404 in this run.
- **Handy Manny's LLC** — presented in prior research as a general contractor for remodels/roofing, not a standalone handyman service (see Day 26 notes).
- **JKat's HandyPeople Services LLC, Murphy Contracting, Koch Construction, Handyman Pros, Neace Enterprise, High Maintenance Handyman and similar** — no own website whose materials could be verified in this run confirming on-site handyman service (listing/Instagram/Facebook phone only).
- **Thumbtack / HomeAdvisor / Angi listings** — national lead-gen/marketplace listings, never used as a source for a business.

## Files

- day-80-ky-lexington-zip40504-handyman.md (this file)
- day-80-ky-lexington-zip40504-handyman-inserts.json — 4 businesses + 4 listings, validated with python3 -m json.tool
- day-80-ky-lexington-zip40504-handyman-leads.json — 1 lead, validated with python3 -m json.tool

No database inserts were made; no files outside this cell's batch files were edited.
