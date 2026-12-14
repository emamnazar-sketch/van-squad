# Day 63 — New Mexico, Santa Fe, ZIP 87508, House cleaning

Researched 2026-12-14. Public information only; each business's own website checked first, then public listings (Google Business / Yelp / Birdeye / Expertise / BBB). Nothing inserted — files only, for central verification.

**Result: 3 qualifying businesses, 2 email leads.**

**ZIP expansion: YES — noted.** No qualifying business was found with a verified street address inside 87508 itself (87508 is the largely rural Eldorado / Rancho Viejo / southern Santa Fe area). The cell therefore includes Santa Fe operators whose own materials confirm in-home cleaning in Santa Fe including Eldorado (which is in the 87508 area), plus one operator based in adjacent ZIP 87507. Each record carries target ZIP 87508 in service_zips; no other ZIP was invented except Aurora's own published 87507 base ZIP.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe notes |
|---|---|---|---|---|---|---|---|---|
| Silvers Co | (505) 557-3079 | House cleaning | Santa Fe | https://silverscompany.com/ | admin@silverscompany.com — https://silverscompany.com/faq/ | High — own site FAQ: regular house cleaning (biweekly/weekly), deep/first-visit, move-in/out for homes in Santa Fe, phone and email printed on its own site, insured | Own website | No name or phone match in /tmp/vs63/active.json or any prospecting file |
| Sun Green Cleaner | (505) 913-1607 | House cleaning | Santa Fe | https://www.sungreencleaner.com/ | noel@sungreencleaner.com — https://www.sungreencleaner.com/ | Medium — own site: "Commercial and home cleaning", "Cleaning for workplaces and homes", residential cleaning testimonials, service area explicitly includes Eldorado and Santa Fe, phone and email on its own site; mixed commercial/residential focus so Medium, not High. Note: this business was excluded in a Day-07 Santa Fe cell under an older site presentation; its current own site explicitly confirms home/residential cleaning, so it now passes the own-materials gate | Own website | No name or phone match in /tmp/vs63/active.json or any prospecting file |
| Aurora’s Busy Bee’s Cleaning Company LLC | (505) 310-5042 | House cleaning | Santa Fe | https://www.aurorasbusybees.com/ | none published (quote form only — no lead) | High — own site: licensed/insured team "serving Santa Fe and surrounding areas", basic and deep cleaning for homes, phone and address 5313 Via Del Cielo Lane, Santa Fe, NM 87507 printed in its own site footer (adjacent-ZIP expansion) | Own website + Google listing | Full name and phone do not match any business in /tmp/vs63/active.json or prospecting files; other "Busy Bee" names in the directory are different full names, phones, cities and trades |

## Email leads (2)

- Silvers Co — admin@silverscompany.com — https://silverscompany.com/faq/
- Sun Green Cleaner — noel@sungreencleaner.com — https://www.sungreencleaner.com/
- Aurora’s Busy Bee’s Cleaning Company LLC publishes no email — no lead.

## Dedupe

- All 3 names and phones checked against /tmp/vs63/active.json (5,448 active businesses, includes tonight's wave 1) and grep of ~/workspace/van-squad/prospecting/ — no same-name or same-phone matches for the 3 included businesses.

## Exclusions

1. **Advanced Green Cleaning** — DUPLICATE: already in the live directory (name match; directory phone (505) 881-6243, Albuquerque cell, service_zips 87109). Its own site also lists a Santa Fe number (505) 471-6243, but same-name rule = skip.
2. **Molly Maid of Greater Albuquerque** — DUPLICATE: already in the live directory, phone (505) 407-0704; it markets service to Santa Fe but is the same business.
3. **Ana Valenzuela Cleaning, We Do Windows Santa Fe, Millennial Maids, E & E Santa Fe Cleaning Service, CL Cleaning, LLC, Green Choice Cleaning, Merry Maids of Santa Fe** — all already in the directory from Day-07 Santa Fe cells — duplicates, not re-listed.
4. **green sweep / Sandia Green Clean** — already in the directory (Albuquerque businesses, same phones); green sweep's Santa Fe operation is still a waitlist on its own page.
5. **Personal Touch Cleaning Service** — BBB listing only (27 Apache Ridge Rd, (505) 466-8406, described as Janitorial Services); no own website/materials confirming residential house cleaning — listing-only, excluded.
6. **A & M Cleaning Services, DDG HueseCleaning, Javalera Cleaning Services, O&M Deepcleaning, American Green Cleaning, Mildred Quality Cleaning, EMAR cleaning services** — Google/meta listings only, no own website or own materials confirming in-home residential cleaning — excluded per own-materials gate (several were also excluded on the same basis in Day-07 cells).
7. **Pure Green Clean** — only published phone is toll-free (866) 757-7501; own website not verifiable — excluded (same outcome as Day-07).
8. **Clean it Green, Magic Cleaning Services** — own domains no longer resolve to the Santa Fe residential businesses — cannot verify from own materials, excluded (same outcome as Day-07).
9. **John's Steam Cleaning Service, SERVPRO of Santa Fe, COIT Santa Fe** — carpet/restoration/specialist cleaning, not general house cleaning; SERVPRO/COIT are also national franchises with no distinct local house-cleaning operator verified.
10. **Santa Fe Clean Sweep** — HomeAdvisor listing only (Priya, (505) 660-6040); no own website/materials found — listing-only, excluded.
11. **Homeaglow (Santa Fe)** — national lead-gen/call-center platform, no local operator — excluded per rules.

## Files

- day-63-nm-santa-fe-zip87508-house-cleaning.md (this report)
- day-63-nm-santa-fe-zip87508-house-cleaning-inserts.json — 3 businesses + 3 listings
- day-63-nm-santa-fe-zip87508-house-cleaning-leads.json — 2 leads
