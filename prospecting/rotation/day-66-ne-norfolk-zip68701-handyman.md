# Day 66 — Norfolk, NE · ZIP 68701 · Handyman

Cell researched 2026-12-17 (Day 66 run). Insert-ready: **1 business**, **1 lead**.
Category label "Handyman" used exactly as briefed. Note: 68701 House cleaning was covered Day 10 — this is a new category for the ZIP, allowed per brief.

**Territory ran thin.** Norfolk (pop. ~25k) has very few independently verifiable handyman operators with their own materials. Only one business cleared every gate. Expansion to adjacent ZIPs/towns was attempted (see below) and yielded no additional qualifying businesses — no padding was added.

## Included

| Name | Phone | Category | City | Website | Published email + source | Confidence | Source |
|---|---|---|---|---|---|---|---|
| Gonzalez Handyman LLC | (402) 649-0693 | Handyman | Norfolk | https://gonzalezhandymanllc.jobbersites.com/ | gonzalezhandyman.2020@gmail.com — own website contact/footer (Cloudflare-protected mailto on https://gonzalezhandymanllc.jobbersites.com/) | Medium — own site verifies phone, email, Norfolk/68701 service area and in-home handyman work, but its Google listing shows a different phone (see note) | Own website; Google listing |

### 1. Gonzalez Handyman LLC — (402) 649-0693 — Norfolk
- Own website (Jobber site, "Gonzalez Handyman LLc" in Google listing; site itself uses "Gonzalez Handyman LLC"): "Why choose Gonzalez Handyman LLC — Locally Owned & Family Operated"; services page/FAQ: "We provide a full range of residential construction, remodeling, and repair services. Whether you need a small repair, a complete room renovation, exterior improvements, or a custom construction project…" — on-site work at customers' homes confirmed from its own materials.
- Service areas as published on its own site: "Norfolk Nebraska / Norfolk NE / 68701 / Northeast Nebraska / Madison County Nebraska" — so service_zips = ["68701"] only; no other ZIP was published, none invented.
- Phone: its own site's contact/footer prints **(402) 649-0693** — used here per the brief's "prefer their own site" rule. **Conflict disclosed:** its Google listing (410 W Norfolk Ave, Norfolk, NE) shows (402) 649-9134. Neither number appears in the dedupe dump or prospecting files. Confidence marked Medium for this reason alone.
- Email lead: gonzalezhandyman.2020@gmail.com, decoded from the Cloudflare email-protection link on its own site — a published address, not a guess. See matching -leads.json.
- service_zips: ["68701"]

## Dedupe
Checked against /tmp/vs_dump_open.json (5,571 live businesses) and every file under ~/workspace/van-squad/prospecting/: no same-name and no same-phone match for Gonzalez Handyman LLC, (402) 649-0693, or the alternate Google-listing number (402) 649-9134. The two existing 68701 rows in the dump are house-cleaning businesses (Lopez Cleaning Services LLC, Ms.Clean-Ms.Fresh) — different names, phones, and category.

## Adjacent-ZIP expansion (triggered: <3 qualifying in 68701)
Searched adjacent towns/ZIPs — Madison (68748), Pierce, Stanton, Wayne (68787), Battle Creek (68715) — for handyman operators with an own website, a verifiable phone, and own-materials confirmation of service to the Norfolk area. None qualified:
- Jarman Handyman Services (Wayne, NE) — Google listing only; no phone and no website found. Excluded: no verifiable public phone.
- DP and Sons Home Improvements (Madison, NE) — Google listing only, primary category Construction Company; no website, no handyman/on-site confirmation from own materials. Excluded.

## Exclusions (Norfolk / 68701 sweep)
- Archer Home Improvement (4409 S 13th St, Norfolk, NE 68701; (402) 640-3501 per BBB) — EXCLUDED: only a BBB profile was found (category: Residential General Contractor), no own website/materials confirming handyman work at customers' homes.
- Ryan's Repairs & Renovations (own Google Site; 402-770-4778; ryannodenrepairs@gmail.com) — EXCLUDED: its own site states no city, service area, or ZIP at all, so Norfolk/68701 service could not be confirmed from its own materials.
- Mr. Minor Home Repair And Lawn Care (Google Site) — EXCLUDED: site could not be read (sign-in wall) and no phone or location was published in search results; Norfolk service not confirmable.
- Beltran's Construction, Peterson Solutions, YEE YEE Handyman — EXCLUDED: Angi/HomeAdvisor marketplace profiles only, no own website or verifiable direct phone found; Beltran's is based in Albion, NE per MerchantCircle.
- Pickell Handyman Services (Craig, NE; (402) 377-0555) and LVH Maintenance and Beautification (South Sioux City, NE) — EXCLUDED: outside the Norfolk adjacent-ZIP expansion area, Google-listing only, no own website, no published service to Norfolk.
- SERVPRO of Norfolk, ServiceMaster of Norfolk, The Gardner Company, plumbing/HVAC firms (Pettitt, Volkman, Johnson's, Metro) — EXCLUDED: national franchises and/or specialist trades, not handyman.
- Mr. Handyman / Ace Handyman Services — EXCLUDED: national franchises; the Nebraska Mr. Handyman location found serves the Papillion/Omaha metro, not Norfolk.
- Storefront-only / phone-repair / retail listings in Norfolk (Xcessoriz, Selectel Wireless, Walmart Home Services, Sears Appliance Repair) — EXCLUDED per gates.

## Email leads
1 published address collected, from the business's own website: Gonzalez Handyman LLC — gonzalezhandyman.2020@gmail.com (see matching -leads.json).
