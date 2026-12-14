# Day 63 — Roswell, NM × ZIP 88203 × Handyman

Researched 2026-12-14. **4 qualifying businesses**, all Roswell — **no ZIP expansion needed** (4 exceeds the 3 floor). Roswell is a small market; the only Google-listed handymen in the city are the ones below plus the exclusions noted.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Ernie's Home Repair Service | (575) 416-1204 | Handyman | Roswell | https://erniesrepairservice.com/ | none | Medium — Google listing's primary category is Handyman, it links the business's own website, and its address 1601 S Elm Ave is confirmed in 88203 (south Roswell); home repair is performed at customers' homes. Caveat: the business's own website could not be fetched by my tools this pass, so confirmation rests on its Google listing — flagged for a possible later re-check | Google listing (1601 S Elm Ave, Roswell) | No match by name or phone in /tmp/vs63/active.json (5,472 active, incl. tonight's waves 1–2) or any file in ~/workspace/van-squad/prospecting/ |
| American Home Repairs L.L.C | (575) 416-0531 | Handyman | Roswell | https://sites.google.com/view/americanhomerepairsllc/untitled-page | AMERICANHR2023@GMAIL.COM (its own website, fetched and read this pass) | High — its own website, fetched this pass, states "LOCATION: ROSWELL NM & SURRONDING AREAS", contact Carmelo Rivas at this phone, and lists on-site home work: roofing, remodeling, porches, carports & more, with free estimates | Own website | No match by name or phone in active.json or prospecting files |
| Fortified home repair LLC | (575) 626-8032 | Handyman | Roswell | none | none | Medium — Google listing's primary category is Handyman (secondary: Home Improvement) at 703 Barnett Dr, Roswell (south Roswell); home repair is performed at customers' homes. No own website found, so confirmation rests on its listing | Google listing (703 Barnett Dr, Roswell) | No match by name or phone in active.json or prospecting files |
| Stevens Elite Sales & Services | (575) 373-7692 | Handyman | Roswell | none | none | Medium — Google listing's primary category is Handyman at 318 S Sequoia Ave, Roswell; handyman work is performed at customers' homes. No own website found, so confirmation rests on its listing | Google listing (318 S Sequoia Ave, Roswell) | No match by name or phone in active.json or prospecting files |

## Exclusions

- **E&K Handyman Services** — EXCLUDED: its own UENI website (fetched this pass) headlines "Providing Handyman Services in Los Angeles California", lists areas covered as Hobbs NM / Carlsbad NM / Ruidoso NM (not Roswell), and shows phone (575) 602-1876, conflicting with its Google listing phone (408) 861-1396 and Roswell address — inconsistent template listing, Roswell on-site service not confirmed from its own materials.
- **Tres Razas IRC Handyman Services, Baxter Handyman, McKinney Services** — EXCLUDED: HomeAdvisor/Angi platform listings only, no verifiable public phone outside the platform (lead-gen/platform rule).
- **Mando's Plumbing** — EXCLUDED: plumbing/HVAC category, not Handyman.

## Notes

- service_zips for all four = ["88203"] only — no business itself published other service-area ZIPs (American Home Repairs says "Roswell NM & surrounding areas" without ZIPs).
- Email leads: 1 (American Home Repairs L.L.C) — see day-63-nm-roswell-zip88203-handyman-leads.json. No other business in this cell publishes an email.
- Gap: erniesrepairservice.com could not be fetched with browser.open this pass (upstream fetch failure, no HTTP status); the site's existence, name, and phone are verified via its Google listing. Not retried per instruction.
