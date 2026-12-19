# Day 68 — Oklahoma, Broken Arrow · ZIP 74011 · House cleaning

Cell researched 2026-12-19 (Day 68 run, rotation 2). Insert-ready: **6 businesses**, **2 leads**.
Category label "House cleaning" verified in ~/workspace/van-squad/js/data.js (`{ name: 'House cleaning', ... }`).
ZIP expansion note: 74011 is north Broken Arrow. Two qualifying businesses are based in adjacent Broken Arrow ZIP 74012 (same city) and serve all of Broken Arrow — noted per business below, with 74012 added to service_zips only where their own materials / public listing state that base address. No ZIPs were invented.
Dedupe: checked day68-dump-opening.json, day68-dedupe-names.txt / day68-dedupe-phones.txt, all prior prospecting files, and tonight's wave-1 day-68-*-inserts.json (Oklahoma City, Edmond, Norman, Midwest City). None of the six below collides on name or phone. Duplicates found are listed in the notes.

## Insert-ready

| Name | Phone | Category | City | Website | Published email + source | Confidence + reason | Source |
|---|---|---|---|---|---|---|---|
| Tulsa Executive Cleaning | (918) 814-3004 | House cleaning | Broken Arrow | https://tulsaexecutivecleaning.com/ | None recorded — its site shows the address as a protected/masked email link, so no readable address was recorded rather than guessed | High — own Broken Arrow page says "headquartered in Broken Arrow… we provide commercial and residential cleaning… For homeowners, we offer recurring house cleaning, one-time deep cleaning, and move-in and move-out cleaning", HQ address "2430 W New Orleans St, Suite B, Broken Arrow, OK 74011" (the target ZIP itself) and phone (918) 814-3004 printed on its own site; residential work is explicit, not commercial-only | Own website https://tulsaexecutivecleaning.com/broken-arrow/ |
| 918 Cleaners | (918) 933-9339 | House cleaning | Broken Arrow | https://918cleaners.com/ | Nineoneeight.clean@gmail.com — https://918cleaners.com/ | High — own site title "House Cleaning in Broken Arrow & Tulsa, OK", says "woman-owned and based in Broken Arrow", offers recurring/deep/move cleaning in homes, prints (918) 933-9339 and the email in its own footer; Google/BBB listing address 1811 S Aspen Ave, Broken Arrow, OK 74012 (adjacent ZIP expansion) with same phone | Own website https://918cleaners.com/ ; BBB / Google listing |
| Katie's Peachy Clean | (918) 640-3019 | House cleaning | Broken Arrow | https://www.peachycleantulsa.com/ | katie@peachycleantulsa.com — https://www.peachycleantulsa.com/post/how-to-clean-hardwood-floors | Medium — own site is a residential house-cleaning service ("Certified Professional House Cleaners… in your home"), Google listing address 1115 S Aspen Ave, Broken Arrow, OK 74012 (adjacent ZIP expansion) with phone (918) 640-3019, and multiple own-site post pages print 918-640-3019 and the email; marked Medium because its homepage footer prints a conflicting digit sequence (9186043019), so the phone rests on Google + its own post pages agreeing | Own website https://www.peachycleantulsa.com/ and its post pages; Google listing |
| Maid Brigade of Tulsa | (918) 259-0031 | House cleaning | Broken Arrow | https://tulsa.maidbrigade.com/ | None published found | High — own site heading "Broken Arrow House Cleaning Services", "We proudly serve neighborhoods throughout Tulsa, Broken Arrow, Bixby, and Jenks, offering regular cleaning, deep cleaning", phone (918) 259-0031 in its own site footer; Google listing address 513 S Ash Ave, Broken Arrow, family-owned since 2003 per its description, In-Home Service category | Own website https://tulsa.maidbrigade.com/ ; Google listing |
| Merry Maids of Tulsa | (918) 676-8208 | House cleaning | Broken Arrow | https://merrymaids.com/home-cleaners-broken-arrow-ok | None published found | High — own Broken Arrow page says "Merry Maids of Tulsa is family owned and operated, and we have cleaned homes in the Tulsa area since 1983… Our house cleaning services reach all of Broken Arrow" with weekly/biweekly/monthly in-home cleaning, and prints the local number "Call 918.676.8208" on that page (not the national 888 number, which was not used) | Own website https://merrymaids.com/home-cleaners-broken-arrow-ok |
| MaidPro Tulsa | (918) 270-2800 | House cleaning | Broken Arrow | https://www.maidpro.com/tulsa/ | None recorded — its site shows the address as a protected/masked email link, so no readable address was recorded rather than guessed | High — own Tulsa page says "deliver personalized, precise services to Bixby, Broken Arrow, Catoosa… just call us for all your Tulsa area residential cleaning needs. In business since 2005, MaidPro of Tulsa is owned by Greg Ford" (local owner-operator), and prints (918) 270-2800 repeatedly on its own page | Own website https://www.maidpro.com/tulsa/ |

## Leads (2)

- 918 Cleaners — Nineoneeight.clean@gmail.com — https://918cleaners.com/
- Katie's Peachy Clean — katie@peachycleantulsa.com — https://www.peachycleantulsa.com/post/how-to-clean-hardwood-floors
The other four publish no readable email on the pages checked (two show only masked/protected email links).

## Dedupe / exclusion notes

- **DUPLICATES — already in the live DB (day68 opening dump), excluded:**
  - DomesticAide — (918) 622-7475 — already in DB, service_zips 74133/74145 (Day 12 Tulsa cell). Its Broken Arrow page was otherwise a strong fit.
  - Level Up Cleaning — (918) 902-6848 — already in DB as Deep cleaning, service_zips incl. 74133/74136.
  - Clean Freaks of Tulsa — (918) 378-6114 — and Tulsa Maid Co — (918) 992-7702 — already in DB (Tulsa cells).
- **The Cleaning Authority - Broken Arrow** — (539) 232-0141 only on a third-party list (thecleanestroom.com, 850 S Aspen Ave); no verifiable own location page was found — the brand's own site surfaced only its Oklahoma City location. Excluded: phone/coverage not verified from its own materials.
- **Molly Maid of Greater Tulsa** — serves Broken Arrow per its brand pages, but the only phone found was on a third-party directory (location.com, (918) 208-0045) with conflicting addresses and no local phone verified on its own Broken Arrow page. Excluded: unverified phone.
- **Gloria's House Cleaning, MashForce Clean & Green, SJT Cleaning, Premier Cleaning Solutions of Tulsa, WrayCo Cleaning Concepts** — Broken Arrow Google listings with local phones, but no business-owned website/materials found to confirm residential in-home house cleaning. Excluded on verification.
- **SERVPRO of Greater Broken Arrow, Air Care Services, H2Oh Power Washing / 918 Pressure Pros** — restoration / air-duct / exterior washing, not house cleaning. Excluded on category fit.
- **Tulsa Executive Cleaning** was kept despite also doing commercial janitorial work because its own Broken Arrow page explicitly offers recurring/deep/move-in-out house cleaning for homeowners — it is not commercial-janitorial-only.
- National lead-gen / call-center listings (Handy, Homeaglow, Angi matches) excluded per rules; no toll-free-only business was included (Merry Maids' local 918 number was used, not its 888 number).

## Cell-result summary

OK × Broken Arrow × 74011 × House cleaning: **6 insert-ready NEW businesses (5 High, 1 Medium), 2 email leads.** Adjacent-ZIP expansion to 74012 (same city, Broken Arrow) was used for two businesses based there, as noted above.
