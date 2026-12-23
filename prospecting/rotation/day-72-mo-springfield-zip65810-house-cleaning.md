# Day 72 — Missouri / Springfield / ZIP 65810 / House cleaning

Cell: MO | Springfield | 65810 | "House cleaning" (exact label verified in ~/workspace/van-squad/js/data.js)
Date: 2026-12-23
Status: PREPARED, NOT INSERTED

## Included businesses

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Elite Cleaning Services | (417) 823-9112 | House cleaning | Springfield | https://elitecleaningservices.org/ | None published found | High — own site says "family owned company and have been serving Springfield and surrounding areas since 1996", describes leaving "your home with sparkling kitchen, bathrooms, and floors", and prints "Phone: 417-823-9112" on its homepage. In-home residential cleaning confirmed from its own materials. No email published on the fetched homepage, so none recorded. | Own website https://elitecleaningservices.org/ ; Google listing agrees (1304 E Carleton St, Springfield) |
| Magers' Elite Cleaning | (417) 833-5284 | House cleaning | Springfield | https://magerselitecleaning.com/ | info@magerselitecleaning.com — https://magerselitecleaning.com/ | High — own site is titled "Springfield, MO Cleaning Services", has a dedicated "Residential Cleaning Services" section ("schedule your cleaning weekly, bi-weekly, or monthly… consistent team assigned to your home"), says "local family-owned and operated business, proudly serving the Ozarks since 2001" with Springfield as Headquarters, and prints Phone (417) 833-5284 and info@magerselitecleaning.com in its Contact section. | Own website https://magerselitecleaning.com/ |
| Mandy's Maids & Movers LLC | (417) 300-2151 | House cleaning | Springfield | http://www.mandysmaidsandmovers.com/ | mandysmaids1782@gmail.com — http://www.mandysmaidsandmovers.com/ | High — own site is titled "Mandy's Maids & Movers LLC \| Cleaning & Moving Services", offers "cleaning, organizing, packing, and moving help for homes and businesses", says "Proudly Serving Springfield and Beyond", shows recurring in-home cleaning reviews, and prints (417) 300-2151 and mandysmaids1782@gmail.com in its footer. Google listing address: 1821 S Weaver Ave, Springfield. | Own website http://www.mandysmaidsandmovers.com/ |
| Penny's Cleaning | (417) 744-5609 | House cleaning | Springfield | https://pennyscleaning417.com/ | penny@pennyscleaning417.com — https://pennyscleaning417.com/privacy-policy/ | High — own site's Policies page is entirely about in-home cleaning ("Penny's Cleaning must be able to access your home to provide scheduled services", teams provide all supplies/equipment) and repeatedly prints (417) 744-5609; its own Privacy Policy page lists Phone 417-744-5609, Email penny@pennyscleaning417.com, Mailing Address 3444 S Campbell Ave, Springfield, MO 65807, and names https://pennyscleaning417.com/ as its website. A service listing for Penny's explicitly includes 65810 among its ZIP codes served. Locally owned, since 2009. | Own website https://pennyscleaning417.com/policies-and-procedures/ and https://pennyscleaning417.com/privacy-policy/ ; BBB profile agrees |
| Shepherd's Touch Cleaning | (417) 319-6526 | House cleaning | Springfield | http://shepherdstouchcleaning.com/ | None published found | Medium — own site is titled "SW Missouri Cleaning… \| Shepherd's Touch Cleaning", says it "was founded in 2025 to serve Southwest Missouri" and cleans "residential, commercial, vacation rental, and church spaces", confirming in-home residential cleaning from its own materials; its own homepage fetch did not print a phone, but (417) 319-6526 and the address 4319 S National Ave #155, Springfield, MO are on its Google listing. No email published on its own site, so none recorded. | Own website http://shepherdstouchcleaning.com/ ; Google listing |

## Dedupe

- Checked every candidate name AND phone against the live-DB dump ~/workspace/van-squad/prospecting/rotation/day72-dump-opening.json (5,985 rows) AND grep of every file in ~/workspace/van-squad/prospecting/ (including the Day-18 Springfield 65804 house-cleaning cell).
- No included business matches by name or phone in either source.
- Near-name notes (checked, NOT matches): dump contains "Royal Elite Cleaning Services" (435) 229-2335 and "Summit Elite Cleaning Services" (307) 314-8507 — different businesses, different phones; "Mandy's Cleaning Service" (251) 533-0616 (Alabama) and "Mandy's Maid for You" (757) 235-3894 (Virginia) — different businesses/phones from Mandy's Maids & Movers LLC. The Day-18 Columbia cell's "Simply Clean of Columbia" lead email brentdshepherd@gmail.com is an unrelated Columbia business — not Shepherd's Touch Cleaning.
- Day-18 Springfield 65804 businesses (417 Eco Clean, Men Can Clean Too!, Davis Cleaning 417, Nicely Done Cleaning Services, Apex Cleaning Pros, Kimberly's Housecleaning) were NOT reused here.

## Excluded

- MaidPro Springfield, Merry Maids of Springfield, You've Got Maids of Springfield — national franchises (already excluded in Day-18 cell; same rule).
- Stanley Steemer (550 W Weaver Rd, Springfield) — national chain; also carpet/upholstery cleaning, not house cleaning.
- Huddleston Precision Cleaning ((417) 669-7245) — own site is titled "Commercial Cleaning & Janitorial Services in Springfield, MO" and serves offices/clinics/commercial spaces only; no residential house cleaning.
- New Look Home Cleaning ((417) 880-2595) — own site says "We're a Nixa-based business" with a Nixa, MO address — wrong city for this Springfield cell.
- All Clean by Anabelle — multi-state expansion brand; excluded in Day-18 cell for the same reason (Springfield 417 number not confirmed on its own materials).
- Clean Sweep Housecleaning Services, LLC (Springfield) — EXCLUDED: the only phone found is a 314-area-code number on a Crunchbase profile and its own website (proudlycleaned.com) could not be verified from public sources in this run, so no verifiable local public phone from its own materials.
- Wendy Garcia Housekeeping / wendygarciacleaning.com ((417) 731-8015) — own site pitches office & business cleaning only; no residential house cleaning confirmed.
- Shepherd's Touch Cleaning Services at shepherdstouchcleaning.ca (416-827-9008, shepherdstouchcleaning@gmail.com) — a DIFFERENT, Canadian business with a similar name; its phone/email were NOT used.
- 417 Clean Space, Grime Scrubbers, Show-Me Hydro Clean, Squeegee Squad 417 — pressure washing / mold / commercial janitorial / window cleaning, not house cleaning (417 Clean Space and Grime Scrubbers already excluded in Day-18).
- Homeaglow — platform/lead-gen, excluded per brief.

## ZIP note

Target ZIP 65810 yielded 5 qualifying businesses — above the brief's 3-business floor, so no expansion to an adjacent ZIP was triggered. 65810 is south Springfield: Shepherd's Touch Cleaning's listed address (4319 S National Ave #155) is in the south-Springfield / 65810 area, and a service listing for Penny's Cleaning explicitly names 65810 among its ZIP codes served. None of the five publishes a ZIP-code service list on its own site (they publish city/area lists), so service_zips is ["65810"] for all entries.

## Count

- Qualifying businesses prepared: 5
- Email leads: 3 (Magers' Elite Cleaning — info@magerselitecleaning.com; Mandy's Maids & Movers LLC — mandysmaids1782@gmail.com; Penny's Cleaning — penny@pennyscleaning417.com, each from the business's own website)
- Files: day-72-mo-springfield-zip65810-house-cleaning.md, -inserts.json (5 businesses + 5 listings), -leads.json (3 entries)
- Status: PREPARED, NOT INSERTED
