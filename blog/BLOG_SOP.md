# Van Squads Blog SOP

Customer-question posts that rank on Google/AI search and convert both sides of the marketplace.

> **Change log — 2026-12-04:** the old per-draft Amam approval step contradicted Amam's 2026-11-17
> hard rule (all blogs auto-publish). Amam approved option (A) on 2026-12-04: the Nov 17 rule
> governs. The approval step is removed everywhere in this SOP; the standing gates (voice filter,
> SEO checklist, image rule, QC Gate 4) are the only checkpoint before publish.

## Topic selection
- Every post answers a REAL customer question — from 2026 Reddit threads, "people also ask," or actual customer messages. Never invent a topic.
- Record per post: source thread link + confidence level (High/Medium/Low + one-line reason).
- One question per post. If a second question appears, it becomes its own post.

## Draft → build → publish (AUTO-PUBLISH — Nov 17 hard rule governs)
- Write the draft as markdown in `blog/drafts/<slug>.md` with frontmatter: title, slug, date, category, audience (`customers`), status (`draft` → `published`).
- **No per-draft Amam approval.** Per Amam's 2026-11-17 hard rule (all blogs auto-publish) — confirmed for Van Squads by Amam on 2026-12-04 (Board Lane 6 option A) — a finished draft is built into `js/blog.js` and published in the same flow, gated ONLY by the standing gates: humanized voice filter + mechanical banned-word scan, the SEO checklist, the image hard rule with every image personally viewed, and QC Gate 4 (head check, local render, deploy check run + live body check). A post that fails a gate is held and reported — never published, never sent to Amam for a per-post decision.
- STANDING RULES: every post is **max 5 minutes read** (≤1,000 words at 200 wpm — trim, don't pad) and has **at least 2–3 visual images** (see Images below).

## Writing voice — HUMANIZED LANGUAGE (standing rule, Amam 2026-10-24)
- **Every blog post, every lane, is written in humanized language** — like a knowledgeable local person wrote it, not a content machine.
- Plain, everyday words a customer actually uses. Short sentences mixed with longer ones — natural rhythm, never metronome-even.
- Use contractions the way people talk ("you'll", "it's", "don't") and direct address ("you", "your home").
- Concrete and specific over polished and generic: real numbers, real neighborhoods, real trade-offs ("this is where people overpay").
- BANNED: AI filler and marketing-speak — "delve", "in today's fast-paced world", "when it comes to", "furthermore / moreover / in conclusion", "unlock", "elevate", "seamless", "robust", "game-changer", "look no further", "rest assured", tidy parallel triplets, and slogan-style summaries.
- Start sections with the answer or a real observation, never a throat-clearing intro. Let a sentence occasionally be a fragment for emphasis. It's fine.
- Facts, prices, sources, and structure rules are unchanged — only the voice changes. Never sacrifice a sourced number for style.

## Post structure (every post, in order)
1. **Eyebrow:** category · publish date · read time.
2. **H1:** the customer's question, word for word.
3. **"The short answer" box:** 2–3 sentences, direct answer with the key numbers. This is what AI search quotes.
4. **Body:** answer the question fully — price tables, comparisons, what drives cost, what to watch for. Question-formatted H2/H3s; the direct answer goes in the first 1–2 sentences under each heading.
5. **Dual CTA block** (rendered by `postCta()` in `js/app.js`, shared across posts — do not hand-write per post):
   - *For customers:* ZIP-code search → `#/browse?zip=XXXXX`, plus a "Create a free account" line.
   - *For business owners:* free-listing pitch → `#/join`.
6. **FAQ section:** 5 questions + direct answers, visible on the page (required for FAQPage schema).
7. **Disclosure:** "Van Squads is here to help you find the right service for your home — we match you with the best possible local businesses in your area, and you book directly with the one you choose."
8. **Sources:** every price/fact claim gets its 2026 source link.

## SEO / AI-search (automatic per post)
- `blogSeo()` sets: `<title>`, meta description (≤160 chars, written per post in `metaDescription`), canonical URL, Open Graph + Twitter Card tags (og:title, og:description, og:image from the post's hero image, article:published_time), and JSON-LD for Article + FAQPage + BreadcrumbList.
- Share tags reset to the homepage defaults on every route change (`resetShareTags()`), so post metadata never leaks onto other pages.
- The blog listing card shows the post's hero image as a thumbnail.
- Add the post's `#/blog/<slug>` URL to `sitemap.xml`.
- Internal links: every post links to its category browse page and its service guide (`#/services/<slug>`) where one exists.

## CTA rules
- One primary action per audience, never more. Customer = ZIP search. Business owner = list business.
- Customer pitch speaks to outcome ("services that come to you", "skip the phone tag"), never to the directory itself.
- Business pitch leads with free: "No listing fees, no commissions — you keep every dollar." (Verified true on the join page.)
- Never add a third CTA (no newsletter, no social asks) — two audiences, two actions.

## Images
- Every post ships with 2–3 images, generated via the media pipeline (photorealistic, no text/logos — license-safe) into `images/blog/<slug>-<name>.jpg`.
- Register them in the post's `images` array: `{ src, alt, caption }` — alt text describes the image for SEO/accessibility, caption adds context.
- Place with `{{img:0}}`, `{{img:1}}`, … markers in the body HTML; `viewPost()` renders them as `<figure>` with lazy loading.
- Suggested placement: hero right after the short-answer box, one mid-article (after the main table/data), one before the final section.
- Optimize every image before commit: max 1600px wide, quality ~78, progressive JPEG (target ≤300KB each).

## Images in the draft
- Note the planned images in the draft markdown (filenames + captions). At build time the images are generated from those briefs and each one is personally viewed against the logic checklist before use (QC Gate 4) — a failed image is regenerated simpler/wider, never shipped unseen.

## Build & publish
- New post = one object in `POSTS` in `js/blog.js` (slug, title, date, category, excerpt, metaDescription, readTime, updated, tldr, faq[5], body HTML). Keep body markup to the shared classes: `.tldr`, `.price-table`, `.check-list`, `.num-list`, `.disclosure`.
- Render-test in Node (viewPost output: CTA present, 5 FAQs, no broken markup) before committing.
- Visual check in the browser before any push.
- Publishing rides the normal deploy — never push a post alone on Netlify (credit freeze); posts go live with the Cloudflare migration push after Oct 3.

## City Visibility Series (Amam, 2026-10-23 — replaces the generic daily draft)

The blog's main engine from Oct 24, 2026: **3 drafts a day (morning / noon / evening)**, each one a
city-targeted visibility post. This series exists to get vansquads.com FOUND — the Apex Locals model:
keyword-first, written for the exact search a customer types. **Drafts auto-publish after the
standing gates pass — no per-draft Amam approval** (Nov 17 hard rule; Van Squads confirmation
2026-12-04). The morning/noon/evening draft jobs still deliver each draft to chat as a report,
but delivery is a report, not an approval request, and publishing does not wait for a reply.

- **One metro × one category per post**, picked in priority order from the coverage grid
  (~/workspace/goals/van-squad-directory-website/hidden_files/blog-city-coverage.md). Shared ledger:
  ~/workspace/goals/van-squad-directory-website/hidden_files/blog-city-state.md — read it before
  picking a cell, append your row after drafting. Never repeat a metro × category cell; never
  feature the same business twice.
- **Keyword research FIRST, every post:** find the primary customer-intent query (the title IS that
  question, city included — e.g. "How much does house cleaning cost in Sacramento?") plus 5–8
  supporting queries (city + service variants, "near me" forms, neighborhood names). Record them in
  the draft frontmatter with the source of the question and a confidence level.
- **Genuinely local, never a template swap:** local price data from city-specific sources
  (Care.com/HomeGuide/Thumbtack city pages) whenever it exists; the metro's neighborhoods and the
  ZIPs we actually cover named in the body; a local angle in at least two sections. If a fact has no
  local source, present the national figure AS national — never dress it up as local.
- **Featured business (every post):** ONE real business from the directory in that metro + category,
  named in its own short section, linked to its profile (https://vansquads.com/business/<slug>).
  Directory facts only (name, area, category, service ZIPs) — never invent ratings, prices, or
  claims for them. Plus: a link to the metro's browse search (a covered ZIP) and, where natural, one
  sibling-category post or browse link in the same metro (the link mesh).
- **Structure** follows the standard post structure above (short-answer box, sourced price table,
  5 FAQs, disclosure, sources) and stays ≤1,000 words / 5-minute read, with 2–3 planned images
  noted in the draft (simple, ultra-realistic, bright — the standing image hard rule; new scenes,
  never repeated from an earlier post).
- **NO SOURCES BOX on the published page (Amam, 2026-11-09 — hard rule):** The published page
  carries NO Sources box/section — sources live in the draft file only. Drafts still record every
  source with its full URL; the built post (js/blog.js body + static page) never renders a sources
  section — the article ends with the FAQs plus the standard CTA / Keep-reading blocks.
- **The old generic nationwide daily draft is retired** (job disabled Oct 23, 2026). The 8 existing
  nationwide posts stay live; this series is all new production.
