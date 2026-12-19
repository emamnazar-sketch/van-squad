# Rotation Day 68 — Oklahoma: Tulsa × Handyman × ZIP 74146

- Researched: 2026-12-19 (nightly rotation, Day 68, rotation 2)
- Cell note: ZIP 74146 is East Tulsa (Garnett Rd / 31st–51st St corridor). Handyman work is on-site at the customer's home by definition, and each business below confirms in-home / at-location handyman work in its own materials. Category label "Handyman" verified in ~/workspace/van-squad/js/data.js.
- Sources: each business's own website first, then public listings (Google Business, BBB, Yelp). Public information only.
- All entries are UNVERIFIED / UNCLAIMED seed data. Phone numbers taken from public sources; never invented.
- Status: PREPARED — batch files only, NOT inserted (coordinator inserts centrally).

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Do It 4 Me Guy | (918) 946-7161 | Handyman | Tulsa | https://www.doit4meguy.com/ | info@doit4meguy.com — https://www.doit4meguy.com/ (own website contact block) | High — own site: "DO IT 4 ME GUY specializes in Remodeling, Handyman Services…", serving Tulsa, Broken Arrow, Bixby, Jenks, Owasso; phone 918-946-7161, email and address 12135 East 11th Street Suite D, Tulsa, OK 74128-4404 (adjacent ZIP north of 74146) printed on the site | Business's own website + Google Business listing |
| Handyman of Tulsa | (918) 234-7209 | Handyman | Tulsa | https://www.handymanoftulsa.com | kevin@handymanoftulsa.com — https://www.handymanoftulsa.com (own website contact block) | High — own site: family-owned, served Tulsa 20+ years, dedicated Handyman Services page (minor fixes to major repairs at the home), "We service a 25-mile radius of Tulsa", phone (918) 234-7209 and email printed on the site | Business's own website |
| Tulsa Toolman | (918) 200-9842 | Handyman | Tulsa | https://www.tulsatoolman.com | jeff@tulsatoolman.com — https://www.tulsatoolman.com (own website contact block) | High — own site: owner-operator Jeff Lombard, handyman in Tulsa, Bixby, Jenks and Broken Arrow, home repairs/installations at the customer's home, phone (918) 200-9842 and email printed on the site | Business's own website |
| Brad of all trades | (918) 900-1345 | Handyman | Tulsa | http://bradalltrades.com/ | — none published for the business itself (only a website-support contact for its site builder, not recorded) | Medium — own site: handyman service, honey-do lists and odd jobs done in a single visit at the property, call/text 918-900-1345 printed on the site, 5.0 on Google; marked Medium because its published base is 11868 E 61st Pl, Broken Arrow, OK 74012 — Broken Arrow directly adjoins East Tulsa / 74146 and the business markets to "Broken Arrow and the surrounding area", but its base is not in Tulsa itself | Business's own website + Google Business listing |
| Extreme Handyman LLC | (918) 928-2321 | Handyman | Tulsa | https://www.extreme-handyman-llc.com/ | extremehandymanok@gmail.com — https://www.extreme-handyman-llc.com/ (own website contact block) | Medium — own site: family-owned handyman company, general home repairs at the home, "Tulsa and surrounding towns" listed under Areas We Serve, phone/text 918-928-2321 and email printed on the site; marked Medium because the business also markets a Phoenix, AZ operation and its Google listing gives a Ramona, OK address | Business's own website + Google Business listing |

## Dedupe
- Every name and phone above was grepped against day68-dump-opening.json, day68-dedupe-names.txt / day68-dedupe-phones.txt, all prior prospecting files in ~/workspace/van-squad/prospecting/ (including the Day-12 Tulsa 74137 handyman cell), and tonight's wave-1 day-68 inserts (day68-w1-inserted.json and the day-68 *-inserts.json files): zero matches for all five businesses.
- Day-12 Tulsa 74137 handyman businesses were NOT reused: Paul's Tulsa Services ((918) 960-0481), Salas Handyman Services ((918) 908-9408), HomePro Handyman ((918) 818-7767), Acorn Handyman & Co. ((918) 261-6934), VanCraft Professional Services ((918) 492-3406) and JC Handyman & Home Renovations ((918) 924-5886) are all already in the directory/dedupe lists and were skipped here even where they also serve 74146 (HomePro's own site now lists a 5634 S 122nd E Ave, Tulsa, OK 74146 address — still a duplicate, skipped).
- Name-similarity check: "Extreme Handyman LLC" (Tulsa, (918) 928-2321) is a different business from the existing directory entry "Extreme Handyman Services" (Sacramento, (916) 800-0203) — different name, phone, city and website; no match in the day-68 dedupe files for this name or phone.

## Excluded (checked, did not pass the gates)
- Mr. Handyman of Greater Tulsa ((918) 876-4645) and Ace Handyman Services — EXCLUDED: national franchises / lead-gen.
- Interstate Residential & Commercial Solutions ((918) 307-2642) — EXCLUDED: describes itself as "Green Country's Largest Handyman Franchise" — franchise.
- Handyman Extraordinaire ((918) 499-6100) — EXCLUDED: Yelp listing now marked CLOSED; own site (myhmx.com) could not be verified.
- Handy Girl Home Repair — EXCLUDED: conflicting phone evidence (own Wix site prints 539-777-5441; Google listing shows (918) 210-1751), same conflict noted in the Day-12 cell.
- Handy John LLC ((918) 871-0313) — EXCLUDED: its own website (handyjohnllc.com) returns 404, so own-materials confirmation was not possible; Google listing alone was not used.
- My Right Hand Man ((918) 265-0591) — EXCLUDED: no verifiable own website could be fetched/read in this run; listing-only record (same outcome as Day-12).
- OK Handyman of Tulsa ((918) 710-3689) — EXCLUDED: own website (ok-handyman.com) could not be fetched/read in this run; only BBB/LinkedIn/Houzz listings were available, so own-materials confirmation was not completed.
- Rada's Handyman Service ((918) 289-1047), Collins can do it all ((918) 740-0125), Handyman Can — EXCLUDED: no own website / no verifiable own materials; listing-only records were not used.
- Walmart Home Services (3116 S Garnett Rd, Tulsa — inside 74146) — EXCLUDED: national chain storefront, toll-free (833) number only.

## ZIP / expansion note
- No expansion beyond the target ZIP was needed: 5 qualifying businesses were found. All five state Tulsa-metro service in their own materials covering East Tulsa / 74146; two are based in directly adjacent areas (Do It 4 Me Guy in 74128, directly north; Brad of all trades in adjoining Broken Arrow) — noted per business above.
- Every business in this batch carries service_zips ["74146"] only. No additional service ZIPs were added, because none of the businesses' own sites publish a stated service-ZIP list; no ZIPs were invented.

## Email leads
- 4 published emails collected, all from the businesses' own websites: Do It 4 Me Guy — info@doit4meguy.com; Handyman of Tulsa — kevin@handymanoftulsa.com; Tulsa Toolman — jeff@tulsatoolman.com; Extreme Handyman LLC — extremehandymanok@gmail.com. See the matching -leads.json. Brad of all trades publishes no business email on its own site.
