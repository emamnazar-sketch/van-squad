// Van Squads — "Just moved in" city pages.
// Run: node tools/build-moved-in-pages.mjs --businesses <dump.json> [--version 20261208c]
//   <dump.json> is a full active-businesses dump (id, name, category, phone,
//   website, service_zips, logo_url, created_at; ordered by created_at asc) —
//   the same dump tools/build-landing-pages.mjs takes.
// Produces, for every big city (the cities that already have a dedicated
//   /deep-cleaning/<city>/ page), one page at /just-moved-in/<city>/ that lines
//   up the first-week jobs around a move in move order — deep cleaning,
//   handyman, pressure washing, pool cleaning, pet grooming — using the same
//   header, footer, styles and business cards as the landing pages, plus a
//   hub page at /just-moved-in/. Van Squads lists no movers: the copy covers
//   the jobs around a move, never the move itself.
// Also refreshes the "Just moved in pages" section of llms.txt and writes
//   tools/moved-in-pages-manifest.json. Offline and deterministic.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugify, metroOfZip } from './metro-map.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
function arg(name, dflt) {
  const i = args.indexOf('--' + name);
  return i >= 0 ? args[i + 1] : dflt;
}
const dumpPath = arg('businesses', '');
const VERSION = arg('version', '20261208c');
if (!dumpPath) { console.error('Missing --businesses <dump.json>'); process.exit(2); }

const businesses = JSON.parse(fs.readFileSync(dumpPath, 'utf8'));

// ZIP_NAMES from js/data.js (single source — same trick as the landing builder).
const windowShim = {};
eval(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8').replace(/window\.VS_DATA/g, 'windowShim.VS_DATA').replace(/\bwindow\b/g, 'windowShim'));
const ZIP_NAMES = windowShim.VS_DATA.ZIP_NAMES;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function businessSlugMap(rows) {
  const map = new Map();
  rows.forEach((b) => {
    let s = slugify(b.name) || b.id;
    if (map.has(s)) s = s + '-' + String(b.id).slice(0, 6);
    b._slug = s;
    map.set(s, b);
  });
  return map;
}
businessSlugMap(businesses);

function areasOf(b, metroSlugWanted) {
  const seen = new Set(); const out = [];
  (b.service_zips || []).forEach((z) => {
    const m = metroOfZip(z);
    if (metroSlugWanted && (!m || m.slug !== metroSlugWanted)) return;
    const label = ZIP_NAMES[z];
    if (label && !seen.has(label)) { seen.add(label); out.push(label); }
  });
  return out;
}
function metroZips(b, metroSlugWanted) {
  return (b.service_zips || []).filter((z) => {
    const m = metroOfZip(z);
    return m && m.slug === metroSlugWanted;
  });
}
function telHref(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return 'tel:+1' + digits;
  if (digits.length === 11 && digits.startsWith('1')) return 'tel:+' + digits;
  return digits ? 'tel:' + digits : '';
}
function photoAbs(logo) {
  if (!logo) return '';
  return String(logo).startsWith('http') ? String(logo) : '/' + String(logo).replace(/^\//, '');
}
function listJoin(items) {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return items[0] + ' and ' + items[1];
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
}

// The big-city set: cities that already have a dedicated deep-cleaning page.
const citySlugs = fs.readdirSync(path.join(ROOT, 'deep-cleaning'), { withFileTypes: true })
  .filter((d) => d.isDirectory()).map((d) => d.name).sort();

// Metro lookup by slug, from the businesses themselves.
const metroBySlug = new Map();
businesses.forEach((b) => {
  (b.service_zips || []).forEach((z) => {
    const m = metroOfZip(z);
    if (m && !metroBySlug.has(m.slug)) metroBySlug.set(m.slug, m);
  });
});

// Businesses per metro x category (any-ZIP membership, same as landing pages).
const cells = new Map();
businesses.forEach((b) => {
  const metros = new Map();
  (b.service_zips || []).forEach((z) => {
    const m = metroOfZip(z);
    if (m) metros.set(m.slug, m);
  });
  metros.forEach((m) => {
    const key = m.slug + '|' + slugify(b.category);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(b);
  });
});
function cellMembers(metroSlug, catSlug) {
  const members = cells.get(metroSlug + '|' + catSlug) || [];
  return [...members].sort((a, b2) => {
    const d = metroZips(b2, metroSlug).length - metroZips(a, metroSlug).length;
    return d !== 0 ? d : a.name.localeCompare(b2.name);
  });
}
function pageExists(rel) {
  return fs.existsSync(path.join(ROOT, rel, 'index.html'));
}

// The five first-week jobs, in move order. `cats` are tried in order; the
// cleaning step tops up with house cleaning when a city has few deep cleaners.
const STEPS = [
  {
    n: 1, key: 'cleaning', cats: ['deep-cleaning'], topUp: 'house-cleaning',
    title: 'First, a proper clean — before your stuff lands',
    blurb: 'A deep clean is easiest while the rooms are still empty: floors, kitchen, bathrooms, inside the cabinets. Book it for the day you get the keys, or right after the last box comes in.',
    seeAllSlug: 'deep-cleaning', plural: 'Deep cleaning companies'
  },
  {
    n: 2, key: 'handyman', cats: ['handyman'],
    title: 'Then, the small fixes and setup jobs',
    blurb: 'Every new place has a list: hang the TV, mount the shelves, fix the door that sticks, put the furniture together. One handyman visit can clear most of it.',
    seeAllSlug: 'handyman', plural: 'Handymen'
  },
  {
    n: 3, key: 'pressure-washing', cats: ['pressure-washing'],
    title: 'Next, wash the outside',
    blurb: 'Driveway, walkway, patio, siding — a pressure wash makes the outside feel like yours, and it is the one job that is hard to do once the yard is full of your things.',
    seeAllSlug: 'pressure-washing', plural: 'Pressure washing companies'
  },
  {
    n: 4, key: 'pool', cats: ['pool-cleaning-maintenance'],
    title: 'If there is a pool, get it on a schedule',
    blurb: 'A pool that sat between owners needs a proper clean and a water check before anyone swims. These companies come weekly or every other week, so the pool is ready when you are.',
    seeAllSlug: 'pool-cleaning-maintenance', plural: 'Pool cleaning companies'
  },
  {
    n: 5, key: 'pet-grooming', cats: ['mobile-pet-grooming'],
    title: 'And the dog: a groom for the new yard',
    blurb: 'Moves are rough on dogs — new smells, new yard, a lot of dust. A mobile groomer comes to your new door, so the dog gets a bath and a trim without a trip across an unfamiliar town.',
    seeAllSlug: 'mobile-pet-grooming', plural: 'Mobile pet groomers'
  }
];

const CSS = `
.lp-crumbs{font-size:14.5px;color:var(--muted);padding:18px 0 0}
.lp-hero{padding:10px 0 8px}
.lp-hero h1{font-size:40px;line-height:1.12;letter-spacing:-.02em;margin:10px 0 12px;color:var(--navy)}
.lp-hero p{font-size:19px;color:var(--muted);max-width:720px;margin:0 0 18px}
.lp-hero p b{color:var(--ink)}
.lp-stats{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px}
.lp-stat{background:#F6F8FA;border:1px solid var(--line);border-radius:999px;padding:8px 16px;font-size:15.5px;font-weight:600;color:var(--navy)}
.lp-stat em{font-style:normal;color:var(--orange-dark)}
.lp-textlink{color:var(--orange-dark);font-weight:700;font-size:16.5px}
.lp-cardshead{display:flex;align-items:baseline;justify-content:space-between;margin:30px 0 14px}
.lp-cardshead h2{font-size:27px;color:var(--navy);margin:0}
.lp-cardshead span{color:var(--muted);font-size:15.5px}
.lp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.lp-card{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff;box-shadow:var(--shadow)}
.lp-card img{width:100%;height:170px;object-fit:cover;display:block}
.lp-cardbody{padding:16px 18px 18px}
.lp-card h3{margin:0 0 4px;font-size:20px;line-height:1.25;color:var(--navy)}
.lp-card .lp-area{color:var(--muted);font-size:15.5px;margin:0 0 14px}
.lp-btns{display:flex;gap:10px;flex-wrap:wrap}
.lp-btn{flex:1;text-align:center;padding:12px 8px;border-radius:12px;font-weight:700;font-size:16px;text-decoration:none}
.lp-btn-call{background:var(--orange);color:#fff}
.lp-btn-view{border:2px solid var(--navy);color:var(--navy)}
.lp-btn-quote{flex:1 1 100%;background:var(--navy);color:#fff}
.lp-areas{background:#F6F8FA;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-top:36px;padding:30px 0}
.lp-areas h2{font-size:25px;color:var(--navy);margin:0 0 8px}
.lp-areas p{color:var(--muted);margin:0 0 14px;max-width:760px}
.lp-chips{display:flex;flex-wrap:wrap;gap:9px}
.lp-chip{background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 15px;font-size:15px;font-weight:600;color:#2B3B4F}
.lp-faq{padding:34px 0 6px}
.lp-faq h2{font-size:25px;color:var(--navy);margin:0 0 16px}
.lp-qa{border:1px solid var(--line);border-radius:14px;padding:18px 20px;margin-bottom:12px}
.lp-qa h3{margin:0 0 6px;font-size:18.5px;color:var(--navy)}
.lp-qa p{margin:0;color:var(--muted);font-size:16.5px}
.lp-bizcta{background:var(--navy);color:#fff;border-radius:16px;padding:30px 28px;margin:30px 0 40px}
.lp-bizcta h2{margin:0 0 8px;font-size:26px;color:#fff}
.lp-bizcta p{margin:0 0 18px;color:#C6D2DE;font-size:17px;max-width:640px}
.lp-bizcta a{background:var(--orange);color:#fff;font-weight:700;padding:14px 28px;border-radius:999px;display:inline-block;font-size:17px;text-decoration:none}
.mi-zip{background:#FFF0E6;border:1px solid #FFD9C2;border-radius:16px;padding:22px 24px;margin:22px 0 6px}
.mi-zip label{font-size:21px;font-weight:700;color:var(--navy);display:block;margin:0 0 6px}
.mi-zip p{margin:0 0 14px;color:var(--muted);font-size:16.5px}
.mi-ziprow{display:flex;gap:10px;flex-wrap:wrap}
.mi-ziprow input{flex:1;min-width:180px;padding:13px 16px;border:1px solid var(--line);border-radius:12px;font-size:17px}
.mi-ziprow button{background:var(--orange);color:#fff;border:none;padding:13px 24px;border-radius:12px;font-weight:700;font-size:16.5px;cursor:pointer}
.mi-step{margin-top:8px}
.mi-stephead{margin:34px 0 6px}
.mi-stephead h2{font-size:26px;color:var(--navy);margin:0 0 6px}
.mi-stephead p{color:var(--muted);font-size:17px;max-width:760px;margin:0}
.mi-seeall{margin:14px 0 4px}
.mi-citygrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:10px 0 8px}
.mi-city{border:1px solid var(--line);border-radius:14px;padding:16px 18px;background:#fff;box-shadow:var(--shadow);text-decoration:none;display:block}
.mi-city b{font-size:19px;color:var(--navy);display:block;margin:0 0 3px}
.mi-city span{color:var(--muted);font-size:15px}
@media(max-width:820px){.lp-grid{grid-template-columns:1fr}.mi-citygrid{grid-template-columns:1fr}.lp-hero h1{font-size:33px}.lp-hero p{font-size:18px}.lp-card img{height:200px}}
`;

function headerHtml(v) {
  return '<div class="top-strip">WELCOME &nbsp;·&nbsp; A real directory of mobile services.</div>' +
    '<header class="site-header"><div class="wrap header-inner"><a class="brand" href="/" aria-label="Van Squads home"><img class="brand-logo" src="/img/logo.png?v=' + v + '" alt="Van Squads"></a>' +
    '<nav class="main-nav" aria-label="Main"><a href="/">Home</a><a href="/#/browse">Explore services</a><a href="/#/how-it-works">How it works</a><a href="/#/about">About</a><a href="/blog/">Blog</a><a href="/#/join">List your business <span class="ext" aria-hidden="true">↗</span></a></nav>' +
    '<button class="menu-btn" id="menu-btn" aria-label="Open menu">☰</button></div><div class="mobile-nav" id="mobile-nav"><a href="/">Home</a><a href="/#/browse">Explore services</a><a href="/#/how-it-works">How it works</a><a href="/#/about">About</a><a href="/blog/">Blog</a><a href="/#/join">List your business</a></div></header>';
}
function footerHtml(v) {
  return '<footer class="site-footer"><div class="wrap footer-inner"><div class="footer-brand"><img class="footer-logo-img" src="/img/logo-icon.png?v=' + v + '" alt="" aria-hidden="true"><div><strong>Van Squads</strong><p>Local services. At your door.</p></div></div>' +
    '<nav class="footer-nav" aria-label="Footer"><a href="/#/browse">Explore services</a><a href="/#/how-it-works">How it works</a><a href="/blog/">Blog</a><a href="/#/join">List your business</a><a href="/#/about">About</a><a href="/#/contact">Contact</a><a href="/#/privacy">Privacy</a><a href="/#/terms">Terms</a></nav></div>' +
    '<div class="wrap footer-fine">Van Squads is here to help you find the right service for your home — we match you with the best possible local businesses in your area, and you book directly with the one you choose.</div></footer>' +
    '<script>var b=document.getElementById("menu-btn"),n=document.getElementById("mobile-nav");if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);});}</script>';
}
function zipBoxHtml() {
  return '<form class="mi-zip" id="mi-zip-form"><label for="mi-zip">Start with your new ZIP code</label>' +
    '<p>Type your new ZIP and see every service on Van Squads that covers your street — or work through the list below, job by job.</p>' +
    '<div class="mi-ziprow"><input id="mi-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="Type your ZIP code — e.g. 95814" aria-label="Your new ZIP code">' +
    '<button type="submit">See who covers my ZIP</button></div></form>' +
    '<script>document.getElementById("mi-zip-form").addEventListener("submit",function(e){e.preventDefault();var z=document.getElementById("mi-zip").value.replace(/\\D/g,"").slice(0,5);if(z.length===5){location.href="/#/browse?zip="+z;}else{document.getElementById("mi-zip").focus();}});</script>';
}
function cardHtml(b, metroSlug, metroName) {
  const bz = metroZips(b, metroSlug);
  const bAreas = areasOf(b, metroSlug);
  const areaLine = bz.length === 1
    ? (bAreas[0] || metroName) + ' — ZIP ' + bz[0]
    : listJoin(bAreas.slice(0, 2)) + ' — ' + bz.length + ' ZIP codes';
  const img = photoAbs(b.logo_url)
    ? '<img src="' + esc(photoAbs(b.logo_url)) + '" alt="' + esc(b.name) + '" loading="lazy">'
    : '';
  const call = b.phone
    ? '<a class="lp-btn lp-btn-call" href="' + esc(telHref(b.phone)) + '">Call ' + esc(b.phone) + '</a>'
    : '';
  return '<article class="lp-card">' + img + '<div class="lp-cardbody"><h3>' + esc(b.name) + '</h3>' +
    '<p class="lp-area">' + esc(areaLine) + '</p><div class="lp-btns">' + call +
    '<a class="lp-btn lp-btn-view" href="/business/' + esc(b._slug) + '">View profile</a>' +
    '<a class="lp-btn lp-btn-quote" href="/#/business/' + esc(b.id) + '">Send quote request</a></div></div></article>';
}
function headHtml(title, metaDesc, url, jsonLd) {
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(metaDesc) + '">\n' +
    '<link rel="canonical" href="' + url + '">\n' +
    '<meta property="og:type" content="website">\n<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(metaDesc) + '">\n<meta property="og:url" content="' + url + '">\n' +
    '<meta name="twitter:card" content="summary">\n' +
    '<script type="application/ld+json">\n' + jsonLd + '\n</script>\n' +
    '<link rel="stylesheet" href="/css/styles.css?v=' + VERSION + '">\n' +
    '<link rel="icon" type="image/png" href="/img/favicon-512.png?v=' + VERSION + '">\n' +
    '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png?v=' + VERSION + '">\n' +
    '<style>' + CSS + '</style>\n' +
    '<script async src="https://www.googletagmanager.com/gtag/js?id=G-18RGRLMXXF"></script>\n' +
    '<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag(\'js\', new Date());\n  gtag(\'config\', \'G-18RGRLMXXF\');\n</script>\n</head>\n<body>\n';
}

const manifest = [];
let generated = 0;
const cityTotals = [];

citySlugs.forEach((slug) => {
  const metro = metroBySlug.get(slug);
  if (!metro) { console.error('No metro for city slug ' + slug + ' — skipped'); return; }
  const url = 'https://vansquads.com/just-moved-in/' + slug + '/';

  // Build the steps for this city.
  const stepsOut = [];
  const shownBusinesses = [];
  let totalCompanies = 0;
  const zipSet = new Set();
  STEPS.forEach((step) => {
    let members = [];
    step.cats.forEach((c) => { members = members.concat(cellMembers(slug, c)); });
    let seeAllTotal = members.length;
    if (step.topUp && members.length < 3) {
      const extra = cellMembers(slug, step.topUp).filter((b) => !members.includes(b));
      members = members.concat(extra);
    }
    if (!members.length) return;
    totalCompanies += members.length;
    members.forEach((b) => metroZips(b, slug).forEach((z) => zipSet.add(z)));
    const shown = members.slice(0, 6);
    shown.forEach((b) => shownBusinesses.push(b));
    const cards = shown.map((b) => cardHtml(b, slug, metro.name)).join('\n    ');
    const seeAll = pageExists(path.join(step.seeAllSlug, slug)) && seeAllTotal > shown.length
      ? '<p class="mi-seeall"><a class="lp-textlink" href="/' + step.seeAllSlug + '/' + slug + '/">See all ' + seeAllTotal + ' ' + esc(step.plural.toLowerCase()) + ' in ' + esc(metro.name) + ' →</a></p>'
      : '';
    stepsOut.push('<section class="mi-step"><div class="mi-stephead"><h2>Step ' + step.n + ' — ' + esc(step.title) + '</h2><p>' + esc(step.blurb) + '</p></div>' +
      '<section class="lp-grid">\n    ' + cards + '\n  </section>' + seeAll + '</section>');
  });
  if (!stepsOut.length) { console.error('No move-in businesses for ' + slug + ' — skipped'); return; }

  const zipList = [...zipSet].sort();
  const areaPairs = zipList.map((z) => ({ zip: z, label: ZIP_NAMES[z] || ('ZIP ' + z) }));
  const areaLabels = [...new Set(areaPairs.map((p) => p.label))];
  const topAreas = areaLabels.slice(0, 4);
  const chips = areaPairs.slice(0, 30).map((p) => '<span class="lp-chip">' + esc(p.label) + ' ' + p.zip + '</span>').join('');
  const moreAreas = areaPairs.length > 30 ? '<p>Plus ' + (areaPairs.length - 30) + ' more ZIP codes across the ' + esc(metro.name) + ' area.</p>' : '';

  const title = 'Just Moved In to ' + metro.name + '? The First-Week Jobs, Handled | Van Squads';
  const metaDesc = ('New to ' + metro.name + '? Line up the first-week jobs in one place — a deep clean, a handyman, pressure washing, pool cleaning and a dog groomer, all local companies that come to your new home.').slice(0, 168);

  const faqs = [
    {
      q: 'Does Van Squads list moving companies?',
      a: 'No. Van Squads does not list movers, and this page will not book your move. It covers the jobs around the move — the clean, the small fixes, the wash-down — done by local companies that come to your new address.'
    },
    {
      q: 'What order should I book these jobs in?',
      a: 'Clean first, while the place is empty. Handyman next, once you know what needs fixing or hanging. Pressure washing any time in the first weeks. Pool cleaning and the dog groomer once you are actually living there.'
    },
    {
      q: 'Do these companies come to my new home?',
      a: 'Yes. Van Squads only lists mobile services, so the work happens at your home — there is no shop to drive to. Open any profile to see the ZIP codes that company covers.'
    },
    {
      q: 'How do I get a price?',
      a: 'Prices are set by each business, not by Van Squads. Every listing shows a real phone number — call and describe the job, or send a quote request from the listing, and the business quotes you directly.'
    }
  ];

  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org', '@type': 'ItemList',
      name: 'Just moved in to ' + metro.name + ' — first-week services',
      numberOfItems: shownBusinesses.length,
      itemListElement: shownBusinesses.map((b, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'LocalBusiness', name: b.name, url: 'https://vansquads.com/business/' + b._slug, telephone: b.phone || undefined }
      }))
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vansquads.com/' },
        { '@type': 'ListItem', position: 2, name: 'Just moved in', item: 'https://vansquads.com/just-moved-in/' },
        { '@type': 'ListItem', position: 3, name: metro.name, item: url }
      ]
    }
  ]).replace(/</g, '\\u003c');

  const body =
    '<div class="wrap"><div class="lp-crumbs"><a href="/">Home</a> &nbsp;›&nbsp; <a href="/just-moved-in/">Just moved in</a> &nbsp;›&nbsp; <b>' + esc(metro.name) + '</b></div>' +
    '<section class="lp-hero"><h1>Just moved in to ' + esc(metro.name) + '?</h1>' +
    '<p>The first week in a new place comes with the same short list of jobs almost every time. Here they are <b>in the order most people book them</b> — <b>' + totalCompanies + ' local companies</b> around ' + esc(metro.name) + ', including ' + esc(listJoin(topAreas.slice(0, 3))) + ', and every one of them comes to your new home. Van Squads does not list movers — this page covers the jobs around the move, not the move itself.</p>' +
    '<div class="lp-stats"><div class="lp-stat"><em>' + totalCompanies + '</em> companies for the first-week jobs</div><div class="lp-stat"><em>' + zipList.length + '</em> ZIP codes covered</div></div></section>' +
    zipBoxHtml() +
    stepsOut.join('\n') +
    '</div>' +
    '<section class="lp-areas"><div class="wrap"><h2>Areas covered around ' + esc(metro.name) + '</h2>' +
    '<p>The companies on this page work across the ' + esc(metro.name) + ' area — ' + esc(listJoin(topAreas)) + ' and more. Open a profile to see the exact ZIP codes a company covers before you call.</p>' +
    '<div class="lp-chips">' + chips + '</div>' + moreAreas + '</div></section>' +
    '<div class="wrap"><section class="lp-faq"><h2>Questions new ' + esc(metro.name) + ' neighbors ask</h2>' +
    faqs.map((f) => '<div class="lp-qa"><h3>' + esc(f.q) + '</h3><p>' + esc(f.a) + '</p></div>').join('') +
    '</section>' +
    '<section class="lp-bizcta"><h2>Run a home service company in ' + esc(metro.name) + '?</h2>' +
    '<p>People in their first week at a new address are your best customers — they need the whole list at once. Claim your free profile to fix your details, add your real service area, and get found when they search.</p>' +
    '<a href="/#/join">Claim your free profile</a></section></div>';

  const html = headHtml(title, metaDesc, url, jsonLd) + headerHtml(VERSION) + '\n<main>' + body + '</main>\n' + footerHtml(VERSION) + '\n</body>\n</html>\n';
  const dir = path.join(ROOT, 'just-moved-in', slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  generated++;
  cityTotals.push({ slug, name: metro.name, total: totalCompanies, zips: zipList.length, steps: stepsOut.length });
  manifest.push({ url, metro: metro.name, metroSlug: slug, companies: totalCompanies, zips: zipList.length, steps: stepsOut.length });
});

// Hub page.
{
  const url = 'https://vansquads.com/just-moved-in/';
  const title = 'Just Moved In? The First-Week Jobs, City by City | Van Squads';
  const metaDesc = 'Just moved? Line up the first-week jobs in one place — a deep clean, a handyman, pressure washing, pool cleaning and a dog groomer — in 41 cities, from local companies that come to your new home.';
  const cards = [...cityTotals].sort((a, b) => a.name.localeCompare(b.name)).map((c) =>
    '<a class="mi-city" href="/just-moved-in/' + c.slug + '/"><b>' + esc(c.name) + '</b><span>' + c.total + ' companies · ' + c.zips + ' ZIP codes</span></a>').join('\n    ');
  const grandTotal = cityTotals.reduce((s, c) => s + c.total, 0);
  const faqs = [
    {
      q: 'Does Van Squads list moving companies?',
      a: 'No. Van Squads does not list movers. These pages cover the jobs around the move — the clean, the small fixes, the wash-down, the pool, the dog — done by local companies that come to your new address.'
    },
    {
      q: 'What are the first-week jobs?',
      a: 'For most homes it is the same five: a deep clean while the rooms are empty, a handyman for the small fixes and setup, pressure washing for the driveway and siding, pool cleaning if there is a pool, and a mobile groomer for the dog.'
    },
    {
      q: 'Do these companies come to my new home?',
      a: 'Yes. Van Squads only lists mobile services, so the work happens at your home. Pick your city, or type your ZIP, to see who covers your street.'
    }
  ];
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org', '@type': 'ItemList',
      name: 'Just moved in — cities',
      numberOfItems: cityTotals.length,
      itemListElement: cityTotals.map((c, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'WebPage', name: 'Just moved in to ' + c.name, url: 'https://vansquads.com/just-moved-in/' + c.slug + '/' }
      }))
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vansquads.com/' },
        { '@type': 'ListItem', position: 2, name: 'Just moved in', item: url }
      ]
    }
  ]).replace(/</g, '\\u003c');
  const body =
    '<div class="wrap"><div class="lp-crumbs"><a href="/">Home</a> &nbsp;›&nbsp; <b>Just moved in</b></div>' +
    '<section class="lp-hero"><h1>Just moved in?</h1>' +
    '<p>The first week at a new address comes with the same short list of jobs almost every time: a deep clean, a handyman, a wash-down outside, the pool, the dog. Pick your city and book the whole list in one place — <b>' + grandTotal + ' local companies</b> across <b>' + cityTotals.length + ' cities</b>, and every one of them comes to your new home. Van Squads does not list movers — these pages cover the jobs around the move, not the move itself.</p></section>' +
    zipBoxHtml() +
    '<div class="lp-cardshead"><h2>Pick your city</h2><span>' + cityTotals.length + ' cities</span></div>' +
    '<section class="mi-citygrid">\n    ' + cards + '\n  </section>' +
    '<section class="lp-faq"><h2>Questions new neighbors ask</h2>' +
    faqs.map((f) => '<div class="lp-qa"><h3>' + esc(f.q) + '</h3><p>' + esc(f.a) + '</p></div>').join('') +
    '</section></div>';
  const html = headHtml(title, metaDesc, url, jsonLd) + headerHtml(VERSION) + '\n<main>' + body + '</main>\n' + footerHtml(VERSION) + '\n</body>\n</html>\n';
  fs.mkdirSync(path.join(ROOT, 'just-moved-in'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'just-moved-in', 'index.html'), html);
}

manifest.sort((a, b) => a.url.localeCompare(b.url));
fs.writeFileSync(path.join(ROOT, 'tools', 'moved-in-pages-manifest.json'), JSON.stringify(manifest, null, 1) + '\n');

// llms.txt — refresh the Just moved in section (idempotent; placed before
// "## Notes for AI citations", clear of the landing-pages section rewrite).
const llmsPath = path.join(ROOT, 'llms.txt');
let llms = fs.readFileSync(llmsPath, 'utf8');
const section = '## Just moved in pages\n\n' +
  'One page per big city for people in their first week at a new address — the first-week jobs in move order (deep cleaning, handyman, pressure washing, pool cleaning, mobile pet grooming) with phone numbers and quote requests. Van Squads lists no movers; these pages cover the jobs around a move:\n\n' +
  '- Just moved in (all cities): https://vansquads.com/just-moved-in/\n' +
  manifest.map((m) => '- Just moved in to ' + m.metro + ' (' + m.companies + ' companies): ' + m.url).join('\n') + '\n\n';
const startMark = '## Just moved in pages';
const endMark = '## Notes for AI citations';
const si = llms.indexOf(startMark);
const ei = llms.indexOf(endMark);
if (si >= 0 && ei > si) llms = llms.slice(0, si) + section + llms.slice(ei);
else if (ei >= 0) llms = llms.slice(0, ei) + section + llms.slice(ei);
else llms = llms.trimEnd() + '\n\n' + section;
fs.writeFileSync(llmsPath, llms);

console.log('Generated ' + generated + ' just-moved-in city pages + hub; manifest entries: ' + manifest.length);
