# Day 63 — Santa Fe, NM × ZIP 87506 × Handyman

Researched 2026-12-14 (night of Dec 13–14). Target cell: Santa Fe 87506
(Las Campanas / Tesuque / northwest Santa Fe — sparse residential ZIP).

**ZIP expansion: YES.** ZIP 87506 itself produced only **1** qualifying
business (Pierson Handyman, 53 Thundercloud Rd — Thundercloud Rd is in
Las Campanas, confirmed ZIP 87506), below the 3-business floor. The cell
was therefore expanded to **adjacent ZIP 87505** (Paul Griego Handyman
Services, 613 Cortez St) and completed with three Santa Fe service-area
operators whose Google listings are based in Santa Fe but who publish
**no base ZIP** in any source found (Melara Handyman Services, FM Expert
Services, Ultimate Handyman) — they carry service_zips = ["87506"] only;
no ZIP was invented for them. Final: **5 qualifying businesses, 0 leads.**

Dedupe: all names and phones checked against /tmp/vs63/active.json
(5,448 active businesses, includes tonight's wave 1) and every file in
~/workspace/van-squad/prospecting/ — zero matches for the five included
businesses. The six Santa Fe handymen already in the directory (Day 7,
87501 cell) are listed under Exclusions as duplicates.

| # | Business | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe notes |
|---|----------|-------|----------|------|---------|--------------------------|---------------------|--------|--------------|
| 1 | Pierson Handyman | (505) 919-8765 | Handyman | Santa Fe | none found | none | Medium — Google listing only: primary category Handyman plus explicit "In-Home Service" secondary category (on-site home work), phone published, home-based at 53 Thundercloud Rd, Santa Fe (Las Campanas, ZIP 87506 — the target ZIP itself). No own website found | Google Business listing | No match in active.json or prospecting files |
| 2 | Paul Griego Handyman Services | (505) 346-9216 | Handyman | Santa Fe | none found | none | Medium — via 87505 EXPANSION: Google listing only: primary category Handyman, phone published, at 613 Cortez St, Santa Fe (87505). Flagged as a future candidate by the Day-7 87501 cell and never listed — not a duplicate | Google Business listing | No match in active.json; appears in prospecting only as a Day-7 exclusion note (wrong ZIP then), never as a listing |
| 3 | Melara Handyman Services | (505) 490-2364 | Handyman | Santa Fe | none found | none | Medium — Google listing (via DIRT Finds' Google-sourced page): tagged Residential handyman in Santa Fe, phone sourced from its Google Maps listing, Google reviews describe repairs/upkeep done for Santa Fe homeowners at their properties. No street address or base ZIP published anywhere — Santa Fe service-area operator, ZIP not claimed | Google Business listing via DIRT Finds | No match in active.json or prospecting files |
| 4 | FM Expert Services | (505) 670-1601 | Handyman | Santa Fe | none found | none | Medium — Google listing only: primary category Handyman, phone published, at 47 Victorio Peak, Santa Fe. No own website and no base ZIP published in sources found — service_zips = ["87506"] only, nothing invented | Google Business listing | No match in active.json or prospecting files |
| 5 | Ultimate Handyman | (505) 316-2127 | Handyman | Santa Fe | none found | none | Medium — Google listing only: primary category Handyman, phone published, at 21 Paseo De La Reina, Santa Fe. No own website and no base ZIP published in sources found — service_zips = ["87506"] only, nothing invented | Google Business listing | No match in active.json or prospecting files (the FMCSA "Ultimate Handyman Service" of Hicksville, NY is a different business) |

## ZIP note

- 87506 proper: Pierson Handyman (53 Thundercloud Rd, Las Campanas).
- Expansion ZIP 87505: Paul Griego Handyman Services (613 Cortez St) —
  service_zips = ["87506", "87505"].
- Melara, FM Expert, and Ultimate publish no service-area ZIP list and
  no verifiable base ZIP; each carries service_zips = ["87506"] only.
- Coordinator note: all five are listing-sourced (no own websites exist
  to read). If strict own-site-first is preferred for FM Expert /
  Ultimate / Melara, drop rows 3–5 and the cell stands at 2.

## Leads

0 — none of the five publishes a business email on any public source
found. Nothing guessed. leads.json is an empty array.

## Exclusions (11)

1. **Ace Handyman Services Santa Fe** ((505) 370-9350), **HomeWorkz**
   ((505) 913-7067), **D&M Home Services** ((505) 699-2692), **D and J
   Handy Services** ((505) 603-1397), **Handymark of Santa Fe**
   ((505) 470-0161), **Dom's Handyman Service** ((505) 231-2926) —
   DUPLICATES: all six already in the live directory from the Day-7
   Santa Fe 87501 handyman cell (same names and phones in active.json).
2. **World's Best Handyman** (2754 Agua Fria St, (505) 795-4321) — its
   website is the USA Handyman Network, a membership/lead-gen network
   naming no local operator (same finding as Day 7).
3. **Mr. Handyman (Santa Fe)** — no Santa Fe location on the franchise's
   own locations list (only North Albuquerque, already in the
   directory); national call-center only.
4. **The Native Builders LLC** (107 Paseo Nopal, (720) 629-0915) —
   Colorado area-code phone, "builders" general-contractor profile, no
   own materials verifying a Santa Fe handyman operation.
5. **Anything Goes Handyman Service** (Rancho Siringo Rd, (505)
   231-4590) — only web presence found is an aggregator page
   (usmapfix.org); no own website or materials to confirm on-site
   service (same finding as Day 7).
6. **Honey Do Home Repair (Santa Fe)** and **Handyman Services By
   Donaldo (Santa Fe)** — names on a state resource list only; the list
   itself publishes no contact information and no public phone or
   website could be found. Unverifiable.
7. **Refuge Repair Handyman Service** — visible only inside HomeAdvisor
   (lead-gen platform) with no public phone published. Platform-only.
8. **Hagen Builders** — general contractor (fences, additions, stucco,
   new construction per its own profile), not a handyman service.
   Wrong category.
9. **FRANK HOME MAINTENANCE SERVICES LLC** (4650 Airport Rd, 87507,
   (505) 522-9613) — Houzz profile classifies it as General
   Contractors; services listed are general contracting / remodeling.
   Wrong category.
10. **Rigg-It** ((505) 500-5125) — Google listing places it in Los
    Alamos County, not Santa Fe. Wrong city/cell.
11. **James Plumbing and Heating**, **Aranda's Plumbing, Heating &
    Supply**, **Lobo Tech** — plumbing/HVAC specialists surfaced in
    search, not handyman services. Wrong category.
