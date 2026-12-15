# Day 64 — North Dakota · Fargo · ZIP 58103 · Mobile pet grooming

Researched 2026-12-15 (rotation 2). **Result: 0 businesses included.** Fargo's mobile pet grooming market was already swept on Day 8 (ZIP 58102, 2026-10-18), and the only two verified Fargo mobile groomers from that sweep already cover ZIP 58103 in the live database. Every other candidate found tonight failed a quality gate (no verifiable public phone, no confirmed Fargo service, out-of-area base, or storefront-only). No ZIP expansion was needed — the adjacent-ZIP groomers were checked and are the same Day-8 businesses. Padding with weak listings is forbidden, so this cell closes empty.

## Included businesses (0)

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source | Dedupe / exclusion notes |
|---|---|---|---|---|---|---|---|---|---|
| — none — | — | Mobile pet grooming | Fargo | — | — | — | — | See excluded candidates below |

## Excluded candidates (10)

| Name | Phone found | Website | Reason excluded |
|---|---|---|---|
| Spiffy Clips Mobile Pet Grooming | (701) 840-5708 | https://www.spiffyclipsgrooming.com/ | DUPLICATE — already in live DB (opening dump, id 9d1f93c4-ee06-428a-9798-91b1262b5c30) with the same name and phone, and its existing service_zips already include 58103 (58102, 58103, 58104, 56560). Inserted Day 8. Same name + same phone = skip. |
| The Lap of Luxury Mobile Grooming Salon | (701) 532-1618 | https://hafhfacility.com/ | DUPLICATE — already in live DB (opening dump, id f24cbd6e-fc75-46ab-918d-d8db7089f87e) with the same name and phone; mobile arm of Home Away From Home, Fargo. Inserted Day 8. Same name + same phone = skip. |
| It's Doggy Time (ND) | (701) 436-0730 (Google listing, Mayville ND base) | https://www.itsdoggytimend.com/ | DUPLICATE NAME + service not established for this cell — live DB already contains a business named "It's Doggy Time" (id 543afc7b-5f35-44ef-afe3-f1d650101aaf, phone (615) 588-6420, ZIP 37215, Tennessee), so the same-name dedupe rule blocks it. Separately: the ND business is based in Mayville, ND; a directory source says it serves the Red River Valley including Fargo, but its own site states no city/service-area list in readable text, and Day 8 excluded it for publishing no phone. Not inserted. |
| Mabel's Mobile Grooming | (218) 330-0212 | https://mabelsgrooming.com/ | Current Fargo service not verifiable — own site speaks of her Fargo-area grooming years in the past tense and says she is now in her home state of Minnesota; Day 8 found a Leech Lake Area (Walker, MN) chamber profile describing her van operating spring–fall in that area and winters in Hackensack, MN. Publishes email eckholm22@gmail.com on her own site, but she is excluded, so no lead is recorded for this cell. |
| Howlin' Pup LLC | none found | Square booking only: https://book.squareup.com/appointments/mnnltmf3h8gnp3/location/LH7XHG205VGKW/services | No verifiable public phone anywhere found, and the booking page shows no location and no mobile/on-site statement — Fargo service and mobile operation could not be confirmed from the business's own materials. |
| Whiskers Wag N Mobile Pet Grooming | none found | waiver.smartwaiver.com page only | No verifiable public phone found; its own waiver mentions Minnesota sales tax (MN-side operator), and no Fargo service area or contact details could be confirmed. |
| Mobile Pet Pawdicures | none found | none found | Name appears only as a pricing source in a directory roundup (themobiledog.com ND page); no own website, phone, or Fargo listing could be found. (Distinct from pawdicure.com, a national nail-trim service — lead-gen style, no local Fargo operator shown.) |
| Wildflowers Mobile Dog Grooming | none found | none found | Name only — Fargo CommunityVotes pet-grooming winner listing and a Facebook mention; no profile, phone, or website could be found. Unverifiable. (Also excluded Day 8.) |
| Zoom Groom | (701) 651-9723 | https://zoomgroom.net/ | Out of area — Williston, ND based salon; mobile service is seasonal/limited around Williston only. No Fargo service. |
| Shaggy's Dog Wash & Grooming | (701) 232-4367 | https://www.shaggysdogwash.com/ | Storefront-only — fixed salon at 3120 25th St S, Fargo, ND 58103 (self-serve wash + drop-off grooming; its "Doggie Taxi" is pet transport, not mobile grooming). Not a mobile/on-site groomer. Same exclusion class as Petco Grooming and PetSmart Grooming (national storefront salons). |

## Dedupe performed

- Live DB: checked against ~/workspace/goals/van-squad-directory-website/hidden_files/day64/opening_dump.json (5,489 businesses). Name/phone matches found for Spiffy Clips Mobile Pet Grooming, The Lap of Luxury Mobile Grooming Salon, and the name "It's Doggy Time" — all skipped and noted above.
- Prior prospecting files: grep of ~/workspace/van-squad/prospecting/ for each candidate name/phone. Fargo mobile pet grooming was previously worked on Day 8 (day-08-nd-fargo-zip58102-mobile-pet-grooming.md), which inserted Spiffy Clips and The Lap of Luxury and excluded Mabel's, It's Doggy Time ND, and Wildflowers for the reasons carried forward above.
- Within this cell: no duplicates (no businesses included).

## Leads

None. No included business publishes an email, and the only published email found (Mabel's Mobile Grooming) belongs to an excluded business, so the leads file is an empty array.
