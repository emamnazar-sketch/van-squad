# Day 76 — Illinois × Naperville × ZIP 60563 × Handyman

Researched 2026-12-27, Day 76
Cell: Illinois | Naperville | ZIP 60563 | Handyman
Status: PREPARED, NOT INSERTED — coordinator inserts centrally

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Applied Home Pros | (331) 701-2802 | Handyman | Naperville | https://appliedhomepros.com/ | None published found | High — own site footer gives its address as 800 W Fifth Avenue, Suite 100L, Naperville, IL 60563, in the target ZIP itself, with phone 331-701-2802; site says "Locally owned" and offers handyman repairs at homeowners' homes across Naperville | Business's own website https://appliedhomepros.com/ ; Google listing: 800 W 5th Ave, Naperville, same phone |
| Handyman Experts, Inc. | (630) 854-9733 | Handyman | Naperville | https://handymanexpertsinc.com/ | handymanexperts@yahoo.com — business's own website https://handymanexpertsinc.com/ ("Call or text Chris at (630) 854-9733, or email handymanexperts@yahoo.com") | High — own site footer gives its address as 1116 Queens Ct, Naperville, IL 60563, in the target ZIP itself; family-owned since 2002, interior/exterior home repairs in Naperville homes, phone (630) 854-9733 printed repeatedly on its own site | Business's own website https://handymanexpertsinc.com/ |
| Nicks Handyman Services | (630) 442-4577 | Handyman | Naperville | https://www.nickshandymanservice.com/ | nick@nickshandymanservice.com — business's own website https://www.nickshandymanservice.com/ (footer contact block) | High — own site lists Naperville in its service-area list, describes residential handyman work at customers' homes ("No job is too small"), is fully insured, and prints 630-442-4577 and its Naperville address (1750 West Ogden Ave, Naperville, IL 60567) on the site | Business's own website https://www.nickshandymanservice.com/ ; Google listing: 1750 W Ogden Ave, Naperville, same phone |
| Expert Level Home Services | (630) 432-7274 | Handyman | Naperville | https://www.expertlevelhomeservices.com/services/basement-and-attic-finishing/ | None published found | Medium — own site's Naperville service pages describe small-to-medium projects "around your home" in Naperville (drywall, TV mounting, hanging, repairs) and print "Call Today (630) 432-7274"; Naperville-headquartered per its LinkedIn (Naperville, IL 60540), but no 60563-specific address/ZIP list was published, so confidence is Medium | Business's own website https://www.expertlevelhomeservices.com/services/basement-and-attic-finishing/ ; LinkedIn company page: Headquarters Naperville, IL |

## Dedupe / exclusion notes

- Dedupe checked: every candidate name and phone was grep-searched across ~/workspace/van-squad/prospecting/rotation/*.md and *.json (including Day-76 wave-1 Chicago files) AND against /tmp/day76-opening.json (6,241 live businesses). None of the four included businesses' names or phones appears in any prior inserts file or in the opening DB snapshot.
- NAME-SIMILAR, NOT A DUPLICATE — "Nick's Handyman Service, LLC" of Indianapolis, IN, (317) 893-3717, https://nhsindy.com/, was inserted on Day 25 (Indianapolis ZIP 46237). The Naperville business in this cell is a different operator: "Nicks Handyman Services" (Nicks Handyman Services, LLC), (630) 442-4577, https://www.nickshandymanservice.com/, Naperville, IL — different name spelling, different phone, different website, different state. Included on that basis; flagged here for the coordinator's awareness.
- "Handyman Experts" string matches in prior files are unrelated businesses (e.g., "Austin's Remodeling & Handyman Experts" in a Day 15 Austin cell) — no name or phone match for Handyman Experts, Inc. of Naperville.
- Excluded — FixRight Handyman, (630) 555-0148, hello@fixrighthandyman.example: 555 phone and .example email on a demo/placeholder site (pixeltoweb.com) — not a verifiable real business listing.
- Excluded — Emerald City Handyman of Naperville, (331) 226-1888, 1701 Quincy Ave, Naperville, IL 60540: own site is generic SEO template copy with no named local operator corroboration found in this run; held out rather than padded in.
- Excluded — Fenwick Handyman, (630) 446-0593, 2863 95th St, Naperville, IL 60564: own site is largely lorem-ipsum placeholder text; Naperville base is 60564 and site quality did not support verification in this run.
- Excluded — Mr. Handyman of Naperville, (630) 280-3455 on its own contact page (a third-party directory lists (630) 262-3399): national Neighborly franchise operation based in Geneva, IL 60134; conflicting phones across sources and no Naperville/60563 base — held out in favor of verified local operators.
- Excluded — The Village Handyman, (312) 505-6193: Chicago 312 phone for a Naperville listing with no corroborating local Naperville phone on its own materials in this run.
- Excluded — Ken Dennison / carpenters.org, (630) 352-7923: website is a national carpenters' organization site, not this operator's own business site.
- No toll-free-only numbers were used; every included phone is a local 630/331 number found on the business's own website.

## ZIP note

- No adjacent-ZIP expansion was needed: the 60563 cell itself yielded 4 qualifying, non-duplicate businesses. Two included businesses (Applied Home Pros, Handyman Experts, Inc.) are addressed inside 60563 on their own sites; the other two are Naperville operators whose own sites confirm Naperville in-home service.
- service_zips in the inserts file is ["60563"] for every business: no included business published a specific list of service-area ZIPs on its own materials, so no ZIPs were invented beyond the target ZIP.
- Published emails: 2 of the 4 included businesses publish a business email on their own websites (see leads file); the other two publish none found in this run.
