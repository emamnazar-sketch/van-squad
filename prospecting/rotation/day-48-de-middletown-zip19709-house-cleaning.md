# Day 48 — DE / Middletown / ZIP 19709 / House cleaning

- Cell: State=DE, City=Middletown, ZIP=19709, Category="House cleaning" (exact label)
- Date: 2026-11-29
- Expansion note: ZIP 19709 itself yielded only 1 qualifying business (Anbrean Cleaning Services). Per the <3 rule, the cell expanded to adjacent Middletown-area ZIPs: Smyrna 19977 (Shinosaur Professional Services, whose own site explicitly lists Middletown among the places it serves) and Townsend 19734 (KO's Cleaning Services LLC, a domestic/home cleaner based in Townsend, immediately south of Middletown). Both expansion businesses clean homes at customers' homes and were included with service_zips = [target ZIP, home ZIP].

| Name | Phone | Category | City | Website | Published email + source | Confidence + one-line reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| Anbrean Cleaning Services | (302) 252-7397 | House cleaning | Middletown | https://anbrean.com/ | support@anbrean.com — https://anbrean.com/ (own site contact/footer) | High — own site: "Trusted house cleaning in Middletown, Newark, Bear & Wilmington, DE since 2014", standard/deep/move-in and recurring cleaning at homes, Middletown, DE 19709 address on own site, phone (302) 252-7397 and email printed on own site | Business's own website | Checked against day-48 dedupe baseline (names+phones, updated with Wave-1 inserts) and grep of prospecting/: no name or phone match. service_zips = ["19709"] only — own site names service cities, not a ZIP list |
| Shinosaur Professional Services | (302) 497-4463 | House cleaning | Middletown | https://www.shinosaur.com | None published on own site checked (email-list signup form only, no address) | High — own site: "small family-owned cleaning business… real-human care to homes and businesses across Delaware… including Newark, Middletown, Dover, Smyrna…", deep cleans and recurring house cleaning for homes, phone 302-497-4463 printed in own site footer (Smyrna, DE address) | Business's own website | Baseline + prospecting grep: no name or phone match. Expansion business (home ZIP 19977, Smyrna); service_zips = ["19709","19977"] |
| KO's Cleaning Services LLC | (302) 420-2204 | House cleaning | Middletown | https://ko-s-cleaning-services-llc.ueniweb.com/ | None published on own site checked (message form only, no address) | Medium — own site (UENI): "Best Domestic Cleaner in Townsend", domestic cleaning team "will… perform a comprehensive clean of your home", move-out cleaning testimonials from Delaware homeowners, phone (302) 420-2204 printed on own site; Medium because Middletown service is not explicitly named on its own site — it is based in adjacent Townsend (19734) | Business's own website | Baseline + prospecting grep: no name or phone match. Expansion business (home ZIP 19734, Townsend); service_zips = ["19709","19734"] |

## Excluded

| Name | Phone / Website checked | Reason |
|---|---|---|
| Bruna's Cleaning Service | (302) 500-9137 / https://brunascleaningservice.com/ | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington 19801 house-cleaning cell); same name and same phone in the updated day-48 dedupe baseline, even though its own site does list Middletown service |
| Sunshine Cleaning of Delaware | (302) 277-6948 / https://www.sunshinecleaningde.com/ | DEDUPE SKIP — already inserted in Day 48 Wave 1 (Wilmington 19801 house-cleaning cell); same name and same phone in the updated day-48 dedupe baseline, even though its own site lists Middletown among its service cities |
| Bright Home Delaware | (302) 864-2121 / https://www.brighthomede.com/ | Own site is exterior-only — house washing, power washing, roof washing, gutter cleaning, window cleaning and holiday/permanent lighting in Middletown; interior house cleaning at customers' homes is not offered on its own materials |
| Kleen-Tek | (302) 376-0204 / http://www.kleen-tek.com/ | Commercial-only on its own site — "Professional Janitorial Office Cleaning Services" for office buildings, medical facilities and industrial sites in Wilmington/New Castle County; no residential house cleaning confirmed |
| CFMJ Specialty Services | (302) 563-0637 / https://cfmjspecialtyservices.com/ | Own website blocked the read with a firewall/"Unauthorized Access" page, so house cleaning at customers' homes in Middletown could not be confirmed from the business's own materials |
| MaidPro Middletown | (302) 327-4250 / https://www.maidpro.com/middletown-de/ | National franchise system — excluded per rules (no independent local operator) |
| TotalCare Cleaning | https://www.totalcarecleaning.com/wilmington-de/ | Excluded (also excluded in the Wilmington cell): its own pages are written in future tense ("will service… will offer") and publish no verifiable public phone for the Middletown page checked |
| Hello Cleaners | (307) 263-5458 / hellocleaners.us | National booking platform with a Wyoming-area-code phone and templated city pages — no identifiable local Middletown operator |
| Homeaglow / The Home Depot Home Services | platform listings | National lead-gen / big-box platforms with no local operator — excluded per rules |
| T&T Powerwash / Above All Gutter Services / A1 Cleaners | (302) 415-3285 / (302) 561-0709 / (302) 449-2002 | Power washing / gutter services / storefront dry cleaner — not house cleaning at customers' homes |

## Leads

1 published email collected (see matching -leads.json): Anbrean Cleaning Services — support@anbrean.com (published on the business's own website, https://anbrean.com/). Emails are leads only — never written to business profiles. No email address is published on the own sites checked for Shinosaur Professional Services or KO's Cleaning Services LLC — none recorded, none guessed.

## Counts

- Qualifying businesses: 3 (2 High, 1 Medium)
- Listings: 3 (one per business, title "House cleaning in Middletown")
- Email leads: 1
- Dedupe skips: 2 (Bruna's Cleaning Service, Sunshine Cleaning of Delaware — both Wave-1 inserts)
- Excluded candidates: 9 entries above (plus the 2 dedupe skips)
- ZIP expansion: Yes — 19709 yielded 1 qualifier, so the cell expanded to adjacent Middletown-area ZIPs 19977 (Smyrna) and 19734 (Townsend), noted above
