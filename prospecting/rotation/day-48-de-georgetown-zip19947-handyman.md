# Day 48 — DE, Georgetown, ZIP 19947, Handyman

Cell: State=DE, City=Georgetown, ZIP=19947, Category="Handyman" (exact label)
Date researched: 2026-11-29

**Expansion note:** Georgetown 19947 itself yielded only 1 qualifying business (Benjamin's Brush and More), fewer than 3, so the cell expanded to adjacent Sussex County towns as instructed — Millsboro, Seaford, and the Sussex County service area (Dagsboro/Rehoboth operator whose own site lists Georgetown). Every business below is recorded with city=Georgetown and service_zips=["19947"] per the cell spec: none publishes a ZIP-code service list (areas are stated by town/county name), and no stated ZIPs were invented. Handy Services Inc's own Google Business page does explicitly list "Georgetown, DE 19947, USA" among its service locations.

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe/exclusion notes |
|---|---|---|---|---|---|---|---|---|
| Benjamin's Brush and More | (302) 228-8305 | Handyman | Georgetown | https://www.benjaminsbrushandmore.com/ | — none published found | High — own site gives its address "24708 Asbury Road, Georgetown, DE 19947" and phone 3022288305 in its footer, and describes home-improvement work transforming houses into homes; Google listing's primary category is Handyman | Business's own website + Google Business listing | Checked against day-48-dedupe-baseline.json and grep of ~/workspace/van-squad/prospecting/ for name and phone: no match |
| Handy Services Inc | (302) 228-4301 | Handyman | Georgetown | http://Handyservicesde.com/ | — none published found | Medium — its Google Business page provides handyman services in Millsboro, explicitly lists "Georgetown, DE 19947, USA" as a service location, and says "Call (302) 228-4301"; its own listing description says "We provide Home repairs… Anything To Anywhere Anytime" and its category includes In-Home Service. Medium because its own website could not be fetched in this run, so confirmation rests on its Google Business page. Base is Millsboro (adjacent-ZIP expansion) | Google Business page (business.google.com) + public listing for handyservicesde.com | Checked against baseline and prospecting grep for name and phone: no match. A second listing entry shows a different number, (302) 945-7147 (Instagram location page, Millsboro) — the Google Business page number (302) 228-4301, which matches the handyservicesde.com listing, was used |
| My Delaware Handyman, LLC | (302) 331-7392 | Handyman | Georgetown | https://mydelawarehandyman.com/handyman-in-millsboro-de/ | info@MyDelawareHandyman.com — https://mydelawarehandyman.com/handyman-in-millsboro-de/ | High — own Millsboro page: "Handyman services for Millsboro homeowners" (drywall, painting, tile/laminate flooring, doors, finish carpentry), "typically provide estimates after an on-site visit" and "on-site estimates for many projects," with the same phone and email on the page. Millsboro is an adjacent Sussex County expansion town for this Georgetown cell | Business's own website | Checked against baseline and prospecting grep for name and phone: no match. It was only an exclusion (never inserted) in the Day-48 Wilmington 19805 cell, where no southern-Delaware coverage applied |
| Not Your Average Joe's Handyman Services LLC | (302) 569-2633 | Handyman | Georgetown | https://www.notyouraveragejoeshandymanservicesllc.com/ | — none published found | Medium — own site: "Currently licensed and insured for Delaware residents!" and describes hands-on home work (including building an addition, electrical background); Google listing gives its Seaford address (523 N Phillips St, Seaford, DE), primary category Handyman, and phone (302) 569-2633. Medium because the phone comes from its Google listing (its own site's contact block was not retrievable as text) and Seaford is an adjacent expansion town | Business's own website + Google Business listing | Checked against baseline and prospecting grep for name and phone: no match |
| Ace Handyman Services Rehoboth | (302) 212-0978 | Handyman | Georgetown | https://www.acehandymanservices.com/offices/seaford-rehoboth | — none published found | Medium — own office page: "Locally Owned and Independently Operated," "we proudly serve the beautiful communities of Sussex County, Delaware—including Rehoboth Beach, Lewes, Bethany Beach, Georgetown, and Millsboro," residential handyman services at homes, and the same phone (302) 212-0978 in its footer. Medium because it is a locally owned franchise office based in Dagsboro/Rehoboth Beach, not Georgetown itself | Business's own website | Checked against baseline and prospecting grep for name and phone: no match |

## Excluded

- **HandyManLand** (https://handymanland.pro/, (302) 535-3139, matt@handymanland.pro) — DUPLICATE: its own site lists Georgetown in its Delaware service area, but the same name and phone were already inserted in the Day-48 Wilmington ZIP 19805 handyman cell and appear in day-48-dedupe-baseline.json. Skipped per same-name-or-phone rule.
- **Side Chick (Handywoman)** (Facebook only, (570) 447-4771, Georgetown address on listing) — excluded: no own website or own materials confirming on-site handyman work could be verified in this run; Facebook page only, and the phone is a Pennsylvania (570) area code.
- **At The Beach Repairs and Maintenance** (Harbeson, DE, (302) 684-5377) — excluded: found only as a public listing with no verifiable own website/materials confirming on-site home handyman service in this run; Harbeson is also outside the named expansion towns.
- **Jay Does It LLC** (Blades, DE, (302) 604-8567) — excluded: known only from a BBB profile describing Sussex County residential handyman work; no own website or own materials could be found to confirm on-site service.
- **Helping Hands Handyman Services** (Millsboro, (302) 857-9574), **PNR Handyman LLC** (Millsboro, (302) 470-4824), **AllWright Home Improvement** (Millsboro, (410) 960-9530), **Foglios Home Solutions LLC** (Millsboro, (858) 842-6088 — toll-free-style 858 number), **Broad Creek Home Repairs** (Laurel, (302) 265-6353) — excluded: found only as public listings with no verifiable own website/materials confirming on-site home handyman service in this run.
- **Comfort Plus Services** (Georgetown, (667) 238-5192) — excluded: plumbing/HVAC contractor with a Georgetown storefront address, not a handyman business.
- **SERVPRO of Sussex County** (Georgetown, (302) 573-9960) — excluded: damage-restoration franchise, not handyman.
- **Harold N Short Plumbing & Heating** (Georgetown, (302) 856-6031) — excluded: plumbing/heating, not handyman.

## Leads

- My Delaware Handyman, LLC — info@MyDelawareHandyman.com — source: https://mydelawarehandyman.com/handyman-in-millsboro-de/
- The other four businesses publish no email on the sources found (never guessed).

## Counts

- Qualifying businesses found: 5
- Businesses in inserts.json: 5
- Listings in inserts.json: 5
- Email leads in leads.json: 1
- Duplicates skipped: 1 (HandyManLand)
