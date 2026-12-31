# Day 80 — Kentucky × Louisville × ZIP 40215 × Pool cleaning & maintenance

- **Cell:** KY | Louisville | 40215 | Pool cleaning & maintenance (exact label)
- **Date:** 2026-12-31 (Day 80 run)
- **Expansion:** None needed — 3 qualifying businesses found. All three are Louisville-metro operators whose own materials confirm recurring at-home pool cleaning/maintenance across Louisville (pool service is a metro-wide trade in Louisville); each explicitly serves Louisville/Jefferson County, which includes 40215 (south Louisville).
- **Dedupe:** The coordinator-supplied dump at /tmp/vs80/db-names-phones.txt was absent at run start, so it was rebuilt live from the Supabase REST businesses table (6,562 active rows) into that exact path, then every candidate name AND phone was grepped against it and against all of ~/workspace/van-squad/prospecting/. Zero name or phone matches for the 3 businesses below.
- **Mobile/on-site:** Each business's own materials confirm recurring pool cleaning/maintenance performed at the customer's home pool (weekly visits: skimming, vacuuming, brushing, chemical testing/balancing, basket/filter/equipment checks).

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source URL (phone) |
|---|---|---|---|---|---|---|---|
| Action Jackson Pools | (502) 727-0044 | Pool cleaning & maintenance | Louisville | https://www.actionjacksonpools.com | actionjacksonpools@gmail.com — https://www.actionjacksonpools.com/ | High — own site: "From everyday maintenance to a backyard transformation, we take care of the work"; its own Louisville pool-service cost guide describes the weekly/biweekly maintenance it sells (skimming, vacuuming, brushing, chemical testing and balancing); partner NextGen Pools' own site confirms "From weekly cleanings to liner replacement" via Action Jackson; phone and email printed on its own homepage | https://www.actionjacksonpools.com |
| Rojos Pool Service | (502) 442-7406 | Pool cleaning & maintenance | Louisville | http://www.prospectpools.org/ | — none published on its own site that could be verified verbatim | High — own site has standalone "Pool Cleaning" and "Pool Maintenance" services ("Protect yours with a pool maintenance package from Rojos Pool Service… we service pools of all makes and sizes"), "locally owned and operated", sends a team member out to the customer's pool; phone 502-442-7406 printed on its own homepage. Note: its Google listing shows a different number ((502) 228-1972) — the number used here is the one on the business's own website. Google listing address is in Louisville, KY | http://www.prospectpools.org/ |
| Polis Pools | (502) 357-3799 | Pool cleaning & maintenance | Louisville | https://www.polispools.com | service@polispools.com — https://www.polispools.com/bronze-silver-gold-weekly-pool-plans/ | High — own site sells three named weekly pool-service plans (Bronze/Silver/Gold) performed at the customer's pool: weekly water testing/balancing at your pool, basket emptying, filter cleaning, skimming, brushing and vacuuming, with a report and photos after every visit; veteran-owned, serves Louisville and Jefferson County; phone and email printed on its own site | https://www.polispools.com/bronze-silver-gold-weekly-pool-plans/ |

## service_zips notes

- Action Jackson Pools: ["40215", "40299"] — its own site states service in "Louisville, Jeffersontown / 40299 & surrounding communities"; 40299 is the only ZIP it names.
- Rojos Pool Service: ["40215"] only — it names Prospect/Louisville-metro service but publishes no ZIP-code list, so no ZIPs were invented.
- Polis Pools: ["40215", "40059"] — its own Prospect service page states "ZIP code we serve in Prospect: 40059" alongside Louisville/Jefferson County service; no other ZIPs were converted from city names.

## Email leads

2 published business emails verified verbatim on the businesses' own websites — see `day-80-ky-louisville-zip40215-pool-cleaning-maintenance-leads.json`:
- Action Jackson Pools — actionjacksonpools@gmail.com (own homepage)
- Polis Pools — service@polispools.com (own site footer / weekly-plans page)
Rojos Pool Service publishes no email on its own site that could be verified verbatim.

## Dedupe skips (already in the live DB)

- **PoolReady of Louisville ((502) 265-6215)** — already in the live DB (added Day 26, ZIP 40272 cell). Skipped.
- **Suntime Pools West ((502) 426-8907)** — already in the live DB (Day 26). Skipped.
- **Steele Blades ((502) 231-8684)** — already in the live DB (Day 26). Skipped.
- **Puddle Pool Services (Louisville location, (502) 483-0672, puddlepools.com)** — its own Louisville page confirms weekly cleaning (brushing, vacuuming, skimming, chemical balancing), BUT the exact business name "Puddle Pool Services" already exists in the live DB (a Texas location, (346) 680-2181) — same name = skip under the name-or-phone dedupe rule. Skipped and noted here for the coordinator.

## Excluded

- **Gym & Swim (10630 Watterson Trail, Jeffersontown/Louisville, (502) 426-1326, gymandswim.com)** — primarily a pool builder/designer with a retail storefront; its own site's only service wording is a Q&A line about a "full service department", with no clear recurring at-home pool cleaning route offered in its own materials (weekly pool service appears only in a third-party listing's offerings). Fails the own-materials recurring-cleaning gate — same treatment as All America Pool on Day 26.
- **Cannonball Splash Pools LLC (Louisville, (502) 907-9461)** — surfaced only in a places listing; no own website could be found to confirm recurring at-home cleaning from the business's own materials. Excluded.
- **2PoolPros (Louisville, (502) 341-7136)** — its own description is pool construction ("build you a backyard oasis"); no recurring cleaning/maintenance route confirmed in its own materials. Builder-only, excluded.
- **The Pool Man (thepoolmaninc.com, (812) 288-8889)** — based in Clarksville, IN, not Louisville; outside this cell's city. Excluded.
- **Brummett Pools (Clarksville, IN, (812) 288-6321)** — Indiana-based builder; outside this cell's city and no Louisville cleaning route confirmed. Excluded.
- **All America Pool, Aquaman Pools of Louisville, Collegiate Pools, Code Blue Pools & Supplies, Leslie's Pool Supplies** — already evaluated and excluded in the Day 26 Louisville pool cell (retail storefronts, builder-only, or no own website); nothing new verified tonight, and none was re-added.
- **Angi / HomeAdvisor / Thumbtack / places listings in general** — used only as discovery pointers; every included business was verified on its own website.

## Files

- Batch: `day-80-ky-louisville-zip40215-pool-cleaning-maintenance.md` (this file)
- Inserts: `day-80-ky-louisville-zip40215-pool-cleaning-maintenance-inserts.json` — 3 businesses + 3 listings
- Leads: `day-80-ky-louisville-zip40215-pool-cleaning-maintenance-leads.json` — 2 published emails
