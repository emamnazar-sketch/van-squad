# Day 77 — Mississippi, Gulfport, ZIP 39507, Handyman

**Cell:** MS × Gulfport × 39507 × "Handyman"
**Date researched:** 2026-12-28
**Result: 2 qualifying businesses** (below the 3–8 aim — quality gates held; see Excluded. Gulfport handyman supply is thin and was already partly harvested by the Day 23 Gulfport 39501 Handyman cell.)
**Expansion:** YES — 39507 alone yielded only 1 qualifier (Five Star Gulfport Handyman), so the cell expanded to adjacent Gulfport ZIP 39503, which added Durdens Maintenance Services LLC (Gulfport address, 14065 Fox Hill Dr, 39503). `service_zips` for Durdens = ["39507","39503"]; for Five Star = ["39507"] only (no ZIP service list published — ZIPs were not invented).
**Dedupe:** Every name and phone below was checked against day77-dump-after-w1.json (6,336 rows) and grepped against every file in ~/workspace/van-squad/prospecting/ (including tonight's Wave 2 Gulfport files in day77-w2-combined.json) — zero name or phone matches. Already in the DB from the Day 23 39501 cell and therefore skipped here: Your Coast Handyman (228) 313-7647, Handyman House Pros LLC (228) 346-4663, Triple J's Cutting Edge Construction (228) 363-0451.

## Qualifying businesses (2)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Durdens Maintenance Services LLC | (228) 235-3084 | Handyman | Gulfport | — none found | — none published | Medium — no own website found, but the business's own description on Angi/HomeAdvisor/Houzz ("started in March 2016… customers in need of home repairs. We offer the widest selection of handyman services for all your odd jobs on the Mississippi Gulf Coast… DISTANCE IS NO ISSUE, WE WILL TRAVEL") confirms on-site home-repair handyman work across the Gulf Coast incl. Gulfport; Houzz lists it under Handyman at its Gulfport 39503 address; phone is the number on its SBA/SAM.gov business profile (contact Rodney Durden) | https://search.certifications.sba.gov/profile/LVVFLLYQHHE5/9R8E0 (SBA profile, phone 228-235-3084, 14065 Fox Hill Dr, Gulfport, MS 39503); description via Angi/HomeAdvisor business profile |
| Five Star Gulfport Handyman | (228) 200-0903 | Handyman | Gulfport | https://www.gulfporthandymanservices.com | — none published | Medium — the business's own Instructables profile states "Five Star Gulfport Handyman Phone: +1 228-200-0903… home remodeling, home repair, and maintenance… if you're looking for a handyman in Gulfport MS, give us a call"; its LinkedIn company page lists its website (gulfporthandymanservices.com) and specialties "handyman services, home services, remodeling"; the website itself returns a robot-challenge screen to automated fetching, so site content could not be re-read directly | https://www.instructables.com/member/FiveStarGulfport/?publicView=true (business's own profile, phone + description); website URL from https://www.linkedin.com/company/five-star-gulfport-handyman |

## Email leads (0)

See day-77-ms-gulfport-zip39507-handyman-leads.json — empty array. Neither qualifying business publishes a business email on a source found. (An email was seen only for an excluded business — Lucky's — and was not collected because the business did not qualify.)

## Excluded

- **Your Coast Handyman / Handyman House Pros LLC / Triple J's Cutting Edge Construction** — SKIP: already in the live DB (Day 23 Gulfport 39501 Handyman cell).
- **C and S Handyman Services** — (105 Ashford Ct, Gulfport 39503) EXCLUDED: its own website (candshandymanservice.com) now publishes ONLY the toll-free number (833) 892-8132 — toll-free-only per this cell's rules. (The (228) 696-7800 number seen in older listings could not be verified on its own site or a current public source.)
- **Lucky's Handyman Services** — (228) 213-4871, own WordPress site — EXCLUDED for this cell: Saucier-based (19379 Crestwick St, Saucier, MS 39574); its own site says only "around Saucier, Mississippi" with no Gulfport service claim, and this cell requires city Gulfport.
- **Fournier's Lawn & Handymen Service** — (228) 860-2206 (Google listing), own Weebly site — EXCLUDED for this cell: Saucier-based (21819 W Wortham Rd, Saucier) with no Gulfport service claim in its own materials; phone not printed on its own site.
- **Garcia Minor Home Repairs, LLC** — (228) 297-8535, 1444 Tally Ho Cir, Gulfport, MS 39507 — EXCLUDED: BBB-only profile and BBB files it under Painting Contractors; no own website/materials confirming handyman work at customers' homes.
- **Kent Construction and Services** — (228) 265-2917, 16820 Desmare St, Gulfport — EXCLUDED: listing-only; no own website/materials confirming handyman home-repair work.
- **MultiCraft Construction LLC** — (228) 669-1122, 16288 Landon Rd, Gulfport — EXCLUDED: Google primary category is Contractor (Handyman secondary only); listing-only, no own materials.
- **Renovation & Handyman Hero** — EXCLUDED: HomeAdvisor/Angi platform profiles only; the one phone in a snippet (601-826-2359, Waveland page) could not be clearly attributed to this business, no own website, no verifiable base city.
- **Gulfport Handyman Service** (228) 471-0972, **DHandymanservices** (228) 274-9393, **Helping Hand Handy Man** (228) 271-7626, **Improve All Specialists** (228) 383-0172, **JEM Home Repair and Lawn Care** (978) 894-4180, out-of-state), **Gulfport Garage** (276) 269-9388, out-of-state), **I Do It Daddy** (no phone) — EXCLUDED: listing-only with no own website/materials confirming on-site home repair (same findings as the Day 23 cell), or out-of-state-only phone, or no phone.
- **Anderson Services & More** (Saucier, (228) 297-1620) and **Commercial Sales and Service** (Saucier, (228) 547-2202) — EXCLUDED: listing-only, Saucier-based, no own materials / no Gulfport claim.
- **Mr. Handyman / Ace Handyman Services** — EXCLUDED: national franchises.
- **HomeAdvisor / Angi / Thumbtack / Houzz Gulfport handyman pages as sources** — EXCLUDED as lead sources: national lead-gen/marketplaces; businesses were only taken when their own materials (or a business-registered public profile) confirmed the work and a public phone existed.

## Files

- Batch: day-77-ms-gulfport-zip39507-handyman.md (this file)
- Inserts: day-77-ms-gulfport-zip39507-handyman-inserts.json — 2 businesses + 2 listings, fresh UUIDs
- Leads: day-77-ms-gulfport-zip39507-handyman-leads.json — empty array (0 entries)
- Nothing was inserted into any database; js/data.js was not edited; no git was used.
