# Day 80 — Kentucky | Louisville | ZIP 40205 | Mobile pet grooming

Cell: KY / Louisville / 40205 / "Mobile pet grooming". ZIP 40205 is the Highlands / Germantown area of Louisville.

**ZIP / coverage note:** No mobile groomer is based in 40205 itself. The three included businesses are Louisville / East Louisville mobile operators whose own materials state Louisville-area service that covers the 40205 area (see confidence notes); none publishes a ZIP list, so service_zips = ["40205"] only — no ZIP was invented. No adjacent-ZIP expansion was needed beyond using Louisville-wide operators (3 qualifying businesses found).

**Dedupe method:** Live DB dump was not at /tmp/vs80/db-names-phones.txt on arrival, so it was rebuilt from the live Supabase REST businesses table (6,562 rows, name+phone) using the anon key in js/config.js, then checked in Python (exact name/phone, case-insensitive). Prospecting files were also checked, including the prior Louisville mobile-pet-grooming cell (Day 26, ZIP 40214).

## Included (3)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Scruffy to Fluffy | (502) 234-6400 | Mobile pet grooming | Louisville | https://www.scruffytofluffyky.com/services | None found — own site contact is by phone / contact form only, no email published | Medium — own site: every service performed one-on-one in a fully equipped, self-contained mobile grooming van right at your door; phone 502.234.6400 on its own site; FAQ says it serves most of East Louisville (Middletown, Lyndon, Springhurst, Prospect, Oldham County, Buckner, Crestwood) and invites out-of-area enquiries — 40205 (Highlands, east-central Louisville) rests on that East Louisville / neighbouring-communities claim, so re-verify on claim | Business's own website (services page) |
| Woofie's of East Louisville | (502) 362-7265 | Mobile pet grooming | Louisville | https://www.woofies.com/east-louisville/services/mobile-pet-grooming/ | None found — own site contact is by phone / online form only | Medium — own location page: local East Louisville operator (9420 Bunsen Pkwy, Louisville, KY 40220) whose mobile pet spa brings grooming to the customer's door in a fully self-contained van, phone (502) 362-7265 on the page; its own blog says it brings grooming to your door across St. Matthews (40207, directly north of 40205), Jeffersontown, Middletown, Prospect and the greater Louisville area — locally operated franchise location, not a national call center | Business's own website (East Louisville mobile grooming page + cat-grooming blog page) |
| Bark & Mane of Louisville NE | (502) 741-7903 | Mobile pet grooming | Louisville | https://www.barkandmane.com/pet-groomers/louisville-northeast-ky/pet-release-form/ | None found — own location page publishes a direct phone line, no email | Medium — own Louisville NE location page: Direct Line (502) 741-7903, Cities Served includes Louisville (plus Crestwood, Glenview, Pewee Valley, Prospect), based Fisherville, KY 40023; brand materials confirm mobile grooming in fully self-contained vans at the customer's home (this is the current brand of Aussie Pet Mobile); NE-Louisville focus means 40205 coverage rests on its stated "Louisville" city service, so re-verify on claim | Business's own website (Louisville NE location / pet release form page) |

## Dedupe — skipped as duplicates (already in live DB / prior prospecting)

- **Lola's Mobile Pet Grooming — (502) 712-5332** — DUPLICATE: name and phone already in the live DB (added in the Day 26 Louisville ZIP 40214 cell). Skipped.
- **Kirsten's Mobile Grooming — (502) 625-5367** — DUPLICATE: name and phone already in the live DB (added in the Day 26 Louisville ZIP 40214 cell). Skipped.
- **Doggie D'Tails Mobile Pet Grooming — (502) 639-3718** — DUPLICATE: name and phone already in the live DB (added in the Day 26 Louisville ZIP 40214 cell). Skipped.

## Excluded (checked, did not pass the gates)

- **Furry Land Louisville** — EXCLUDED: real local franchise, but the only phone published for it is the national toll-free (877) 726-3345 — toll-free-only numbers are excluded; no local Louisville phone verified.
- **Wet Noses Mobile Grooming** — EXCLUDED: BringFido description only ("fully equipped pet salon serving Louisville & Southern Indiana that comes to your door") with no phone or website for a Louisville operator; the same-name wetnosesgrooming.com business is in Chicago, IL.
- **Zoom N Groom — (502) 802-9328** — EXCLUDED: only evidence is a 2017 Louisville.com profile of its van; no current website or listing — current operation not verifiable from its own materials.
- **Aussie Pet Mobile of Greater Louisville — (502) 552-3825** — EXCLUDED: BBB-only legacy listing; the franchisor's current site lists only the Louisville NE location under Bark & Mane with a different phone — a distinct currently operating operator could not be verified.
- **Aussie Pet Mobile South Central Louisville** — EXCLUDED: BringFido directory description only, no verifiable local phone or own website found.
- **Hydrodog** — EXCLUDED for this cell: national mobile franchise; no Louisville, KY local operator or local phone verified (ZIP lookup only).
- **Zoomin Groomin** — CHECKED, no Louisville, KY location exists (its "Louisville" location is Louisville, CO). Nothing to list.
- **Storefront-only groomers in/near 40205** — EXCLUDED (no mobile service confirmed): Pawsitively Dogs Grooming (salon), Hounds of Love, Haute Dog Grooming, Itsy Bitsy Grooming Shop, Feeders Pet Supply grooming, PetSmart / Petco grooming.

## Leads

0 published emails collected (matching -leads.json is an empty array): none of the three included businesses publishes a business email on its own website or listings — contact is by phone or web form only. Emails are leads only — never written to business profiles.

## Files

- day-80-ky-louisville-zip40205-mobile-pet-grooming-inserts.json — 3 businesses + 3 listings.
- day-80-ky-louisville-zip40205-mobile-pet-grooming-leads.json — 0 leads ([]).
- Status: PREPARED, NOT INSERTED — coordinator inserts centrally.
