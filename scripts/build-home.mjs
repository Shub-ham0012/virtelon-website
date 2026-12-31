// Home page: a simple, fast, static page. A laptop stays on screen while you scroll and our demos open on it one by one;
// below it every live demo is listed by industry as plain HTML (good for search engines).
// Source: home/demos.json (all demos), home/seo-head.html (title, description, canonical, Open Graph, JSON-LD of the home URL),
// home/vlogo.defs.svg (logo). Output: hostinger-dist/index.html only.  Run: npm run build:home
// Do not run `npm run build` or `npm run seo:audit` afterwards: build-hostinger.mjs recreates hostinger-dist from the old
// root index.html and would drop this page, assets/demos and the privacy/terms pages.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const must = (ok, msg) => { if (!ok) { console.error('build-home: ' + msg); process.exit(1); } };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');

const data = JSON.parse(read('home/demos.json'));
const head = read('home/seo-head.html').trim();
const logoDefs = read('home/vlogo.defs.svg').trim();
must(head.includes('<title>') && head.includes('rel="canonical"') && head.includes('application/ld+json'), 'SEO head is incomplete');

const G = data.groups, GK = Object.keys(G), ALL = data.demos;
for (const d of ALL) {
  must(d.g in G && d.t && d.s && /^https:\/\//.test(d.u), 'bad demo entry: ' + JSON.stringify(d));
  if (d.shot) for (const dir of ['shots', 'thumbs']) must(fs.existsSync(path.join(ROOT, 'hostinger-dist/assets/demos', dir, d.shot + '.webp')), 'missing screenshot: ' + dir + '/' + d.shot);
}
const FEAT = ALL.filter(d => d.feat).sort((a, b) => a.feat - b.feat);
must(FEAT.length >= 4 && FEAT.every(d => d.shot && d.d), 'laptop demos need a screenshot and a description');

const WA = 'https://wa.me/919220245244?text=' + encodeURIComponent("Hey Virtelon, I'd like to build something for my business.");
const V = '<svg viewBox="0 0 397 326" aria-hidden="true"><use href="#vlogo"/></svg>';
const ARROW = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SHORT = { mfg: 'Manufacturing', trade: 'Trading & retail', fashion: 'Fashion & stores', hosp: 'Hotels, venues & food', svc: 'Services', web: 'Websites' };

const engines = [
  ['Business systems', 'CRM, ERP, billing, stock and owner dashboards made for how your business actually runs, so Excel sheets and WhatsApp groups stop being the system.', ['CRM', 'ERP / MIS', 'Billing & stock', 'Owner dashboard']],
  ['AI & automation', 'WhatsApp assistants, follow-up reminders and reports that run on their own, so no enquiry is missed and no number has to be asked for.', ['WhatsApp', 'AI assistants', 'Auto reminders', 'Daily reports']],
  ['Websites & apps', 'Fast websites, online stores and mobile-friendly apps that bring enquiries, take orders and bookings, and look premium.', ['Websites', 'Online stores', 'Booking', 'Web apps']],
  ['Digital marketing', 'Monthly social media handled for you: reels, posts and stories planned, shot, edited and posted, plus Meta ads that bring enquiries to your WhatsApp.', ['Reels', 'Posts & stories', 'Shoots', 'Meta ads']]];
const WAM = 'https://wa.me/919220245244?text=' + encodeURIComponent('Hey Virtelon, I need help with my digital marketing.');
const MK = [['Reels every month', 'Planned, shot, edited and posted for you.'], ['Posts and stories', 'Designed in your brand look, on a fixed calendar.'], ['Shoot at your place', 'Our team comes for photo and video shoots in the bigger plans.'], ['Meta ads', 'Instagram and Facebook ads that open a WhatsApp chat with you.'], ['Profile and account setup', 'Instagram profile revamp, Meta account fix, pixel and catalogue.'], ['Same team as your software', 'Leads from ads can land in your CRM, so follow-up does not slip.']];
const steps = [['Understand', 'You explain your process on a call. We note every step, person and pain point.'], ['Show', 'You see a working preview with your own flow before paying for the full build.'], ['Build', 'We build in visible parts. You test each part on your phone as it is ready.'], ['Go live', 'Your team is trained, old data is moved in and the system goes live.'], ['Support', 'We stay on for fixes, changes and new modules as the business grows.']];
const faqs = [
  ['What does Virtelon build?', 'Virtelon builds custom software for businesses: CRM, ERP, billing and stock systems, owner dashboards, WhatsApp and AI automation, websites and online stores. Every system is made around the way that business already works.'],
  ['Can I see a demo for my type of business?', `Yes. There are ${ALL.length} live demos on this site, grouped by industry: manufacturing, trading and retail, hotels and venues, clinics, schools, services and websites. Each one opens in the browser with sample data. If your business is not listed, message us on WhatsApp and we will show you a matching one.`],
  ['Will it work with Tally or Busy?', 'Yes, for accounting we keep Tally or Busy as it is. Bills and entries made in the system can be exported one way into Tally or Busy, so your accountant keeps working the same way.'],
  ['Is it a ready-made product or custom made?', 'It is custom made. We start from a proven base for your industry, then change screens, steps, roles and reports to match your process, so your team does not have to change how it works.'],
  ['Does it work on a phone?', 'Yes. Everything we build opens on a phone, tablet and computer. Owners usually check the dashboard on the phone, and staff use the screens meant for their role.'],
  ['Where is Virtelon based and who can work with you?', 'Virtelon Private Limited is an Indian company that works remote-first with businesses across India and abroad. Calls, previews and support all happen online, and we visit on site when a project needs it.']];


// One landing page per industry group: /industries/<slug>
const IND = {
  mfg: { slug: 'manufacturing', nav: 'Manufacturing software', title: 'Manufacturing ERP & Factory Software with Live Demos | Virtelon', h1: ['Manufacturing software', 'built around your factory.'],
    desc: 'Custom ERP for manufacturers: orders, production stages, job work, stock, dispatch and dues in one system. Open live demos for garments, furniture, printing, packaging and more.',
    intro: 'Every factory runs differently, so ready-made ERP rarely fits. Virtelon builds the system around your own flow, from the order or quotation to production stages, job work, quality check, dispatch and payment follow-up. Open a demo below that is closest to your unit.',
    cov: [['Orders and quotations', 'Enquiry to quotation to confirmed order, with rates and delivery dates.'], ['Production stages', 'Every job moves stage by stage, so you know what is stuck and where.'], ['Job work and karigar', 'Challans, piece rate and material given out and received back.'], ['Raw material and stock', 'What came in, what was used, what is left and what to buy.'], ['Dispatch and billing', 'Packing, dispatch and GST bills, with one-way export to Tally or Busy.'], ['Owner dashboard', 'Orders, production, dues and delays on one phone screen.']],
    faq: [['Can the software follow my own production stages?', 'Yes. The stages, names and people are set up the way your factory works, for example cutting, stitching, finishing and packing in a garment unit, or design, printing and binding in a press.'], ['We do job work outside. Can it track that?', 'Yes. Material sent on a challan, quantity received back, rejection and the piece rate payable are tracked party wise and karigar wise.']] },
  trade: { slug: 'trading-retail-distribution', nav: 'Trading & retail software', title: 'Billing, Stock & Distribution Software for Traders and Retailers | Virtelon', h1: ['Trading, retail and distribution software', 'that keeps stock and dues in sync.'],
    desc: 'Custom software for traders, distributors, dealers and shops: GST billing, godown stock, salesman orders, udhaar and collections. Live demos for pharma, FMCG, steel, jewellery, supermarkets and more.',
    intro: 'For a trader the money is in stock and outstanding. Virtelon builds billing, godown stock, salesman orders and collection follow-up as one system, shaped for your trade, whether that is pharma with batch and expiry, steel with daily rates or a supermarket with barcodes.',
    cov: [['GST billing', 'Counter and party billing, with one-way export to Tally or Busy.'], ['Stock by godown', 'Live stock across godowns, transfers, low stock and expiry alerts.'], ['Salesman orders', 'Orders booked on the phone from the market, beat wise.'], ['Udhaar and collection', 'Party ledger, ageing and reminders on WhatsApp.'], ['Purchase and vendors', 'Purchase orders, rates and vendor dues.'], ['Owner reports', 'Sales, margin, stock value and outstanding, every day.']],
    faq: [['Can my salesmen book orders from their phone?', 'Yes. Each salesman logs in on the phone, sees his own parties and beat, books the order and the office gets it at once for billing and dispatch.'], ['Does it handle batch, expiry, serial number or IMEI?', 'Yes, where your trade needs it. Pharma demos show batch and expiry, and the electronics demo shows IMEI and serial wise stock.']] },
  fashion: { slug: 'fashion-online-stores', nav: 'Fashion & online stores', title: 'Online Store & Boutique Software with Live Demos | Virtelon', h1: ['Online stores and boutique systems', 'that sell and take orders.'],
    desc: 'Online stores, design-your-own tools and boutique CRM for fashion brands, boutiques and uniform makers. Open the live demos.',
    intro: 'A fashion business needs a store that looks good and a back office that keeps up. Virtelon builds online stores with catalogue and cart, tools where the customer designs the outfit or uniform, and a simple CRM for orders, fittings and customers.',
    cov: [['Online store', 'Collections, product pages, cart and orders.'], ['Design your own', 'Customer picks fabric, colour, style and size with a live preview.'], ['Boutique CRM', 'Orders, measurements, fittings and delivery dates.']],
    faq: [['Can customers place custom orders online?', 'Yes. The design-your-own demos show a customer choosing fabric, style, colours and size, and the order reaching the boutique with every detail.']] },
  hosp: { slug: 'hotels-venues-restaurants', nav: 'Hotel & venue software', title: 'Banquet, Hotel & Restaurant Software (VenueOS) with Live Demos | Virtelon', h1: ['Hotel, banquet and restaurant software', 'so no enquiry is missed.'],
    desc: 'VenueOS and OneView for banquets, resorts, hotels, homestays, caterers and restaurants: enquiries, bookings, event sheets, room board, billing and payments. Open the live demos.',
    intro: 'Venues lose bookings when enquiries sit in a diary or a WhatsApp chat. Virtelon builds one place for every enquiry, date, quotation, booking, event sheet and payment, plus room boards, food orders and billing for hotels, homestays and restaurants.',
    cov: [['Enquiry and follow-up', 'Every lead from call, WhatsApp or Instagram, assigned and followed up.'], ['Bookings and dates', 'Hall, lawn and room availability by date, without double booking.'], ['Quotations and event sheets', 'Package quotation, menu and the function sheet for the team.'], ['Rooms and check-in', 'Room board, check-in with ID, housekeeping and checkout bill.'], ['Restaurant and kitchen', 'Table orders, kitchen screen and billing.'], ['Payments', 'Advance, balance and reminders, event wise.']],
    faq: [['Is it for one venue or many halls and lawns?', 'Both. The system is set up with your own halls, lawns, floors and rooms, and shows availability for each by date.'], ['Can my team use it on the phone during an event?', 'Yes. Event sheets, duty lists and payments open on the phone for the manager and staff on the floor.']] },
  svc: { slug: 'clinics-schools-services', nav: 'Clinic, school & service software', title: 'Software for Clinics, Schools, Gyms & Service Businesses | Virtelon', h1: ['Software for clinics, schools and service businesses', 'that runs the daily work.'],
    desc: 'Custom software for hospitals, dental clinics, labs, schools, coaching, gyms, travel agencies, builders, transporters and more. Open a live demo for your business.',
    intro: 'Service businesses run on appointments, members, students, trips or sites, and each needs its own screens. Virtelon builds the daily system for your kind of work, with reminders on WhatsApp and a dashboard for the owner.',
    cov: [['Appointments and bookings', 'Patients, members, students or customers with dates and slots.'], ['Fees and payments', 'Fees, instalments, renewals, receipts and dues.'], ['Reminders on WhatsApp', 'Renewal, appointment and payment reminders that go on their own.'], ['Staff and tasks', 'Who has to do what today, with attendance where needed.'], ['Sites, trips and jobs', 'Site reports, truck trips, job cards and their costs.'], ['Owner dashboard', 'Income, dues and work pending, every day.']],
    faq: [['My business is not in this list. Can you still build it?', 'Yes. These demos show what is already built. Tell us how your business works and we will show a preview made for it.'], ['Can reminders go to customers automatically?', 'Yes. Renewal, appointment and payment reminders can go on WhatsApp on their own, and you can see what was sent.']] },
  web: { slug: 'business-websites', nav: 'Business websites', title: 'Website Design for Hotels, Cafes, Clinics, Salons & Shops | Virtelon', h1: ['Business websites', 'that bring enquiries, not just visits.'],
    desc: 'Fast, premium websites for hotels, resorts, cafes, restaurants, clinics, salons, gyms, coaching institutes and showrooms, with WhatsApp booking and enquiry. Open live sample websites.',
    intro: 'A website should make a visitor call, book or message. Virtelon designs fast websites that look premium on the phone, show your work properly and send every enquiry straight to WhatsApp.',
    cov: [['Made for the phone', 'Most visitors come from Instagram and Google on a phone, so that is where it looks best.'], ['WhatsApp enquiry and booking', 'Booking, table, appointment or price request in a few taps.'], ['Found on Google', 'Clean pages, fast loading and the right details for local search.']],
    faq: [['Can I see a sample for my type of business?', 'Yes. The sample websites on this page are live. Open the one closest to your business, and we can show the same style with your name and photos.']] } };
for (const g of GK) must(IND[g], 'no industry page data for group ' + g);

// One page per demo: /solutions/<slug>. The page name (d.k) is the search phrase, made from the demo title; "k" in demos.json overrides it.
const SUFFIX = /\b(software|crm|erp|platform|dashboard|online store|online shop|e-commerce)\b|\b(tool|app|system)$/i;
const slugify = t => t.toLowerCase().replace(/&/g, ' and ').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SOL = ALL.filter(d => /\.(vercel\.app|workers\.dev)/.test(d.u));
{ const seen = new Set();
  for (const d of SOL) {
    const base = d.t.replace(/\s*\([^)]*\)/g, '').replace(/\s*\/\s*/g, ' & ').trim();
    d.k = d.k || (d.g === 'web' ? base + ' design' : SUFFIX.test(base) ? base : base + ' software');
    d.slug = slugify(d.k); d.page = '/solutions/' + d.slug;
    if (seen.has(d.slug)) { d.k += ' (' + d.u.replace(/^https:\/\//, '').split(/[-.]/)[0] + ')'; d.slug = slugify(d.k); d.page = '/solutions/' + d.slug; }
    must(d.slug && !seen.has(d.slug), 'duplicate or empty solution slug: ' + d.slug); seen.add(d.slug);
  } }
const cap1 = t => t.charAt(0).toUpperCase() + t.slice(1);
// Digital marketing samples by industry: /digital-marketing/<slug>. Data in home/marketing.json (made from the marketing samples source).
const MKD = JSON.parse(fs.readFileSync(path.join(ROOT, 'home/marketing.json'), 'utf8'));
const MKT = MKD.list, MKG = MKD.groups, mkByU = new Map();
{ const byU = new Map(ALL.map(d => [d.u.replace(/\/$/, ''), d]));
  for (const m of MKT) {
    m.page = '/digital-marketing/' + m.slug;
    m.low = /^(IT|DJ)\b/.test(m.ind) ? m.ind : m.ind[0].toLowerCase() + m.ind.slice(1);
    m.an = /^[aeiou]/i.test(m.low) && !/^(IT|DJ)\b/.test(m.ind) || /^IT\b/.test(m.ind) ? 'an' : 'a';
    for (const k of ['sw', 'web']) { const d = m[k] && byU.get(m[k].replace(/\/$/, '')); m[k] = d && d.page ? d : null; if (m[k]) mkByU.set(d.u, m); }
  } }
const solLinks = list => list.filter(d => d.page).map(d => `<a href="${d.page}">${esc(d.k)}</a>`).join('');

const card = (d, n) => `<a class="dc" href="${esc(d.u)}" target="_blank" rel="noopener" data-t="${esc(d.t)}" data-q="${esc((d.t + ' ' + d.s + ' ' + G[d.g]).toLowerCase())}"${d.ext ? ' data-ext="1"' : ''}${n > 6 ? ' data-more="1"' : ''}>`
  + `<span class="shot">${d.shot ? `<img src="/assets/demos/thumbs/${esc(d.shot)}.webp" alt="${esc(d.t)}: demo screenshot" loading="lazy" decoding="async" width="640" height="400">` : `<span class="em" aria-hidden="true">${esc(d.ic)}</span>`}${d.live ? '<span class="lv">Live with a client</span>' : ''}</span>`
  + `<h4>${esc(d.t)}</h4><p>${esc(d.s)}</p></a>`;

// demos with a real screenshot (or live with a client) come first wherever a list is shown
const inG = g => { const l = ALL.filter(d => d.g === g); return l.filter(d => d.live || d.shot).concat(l.filter(d => !d.live && !d.shot)); };
const HOME_N = 12, HOMEL = GK.flatMap(g => inG(g).slice(0, HOME_N));
const groupsHtml = GK.map((g, gi) => {
  const list = inG(g);
  return `<section class="grp" id="demos-${g}" data-g="${g}"><div class="gh"><h3><span class="mono gold">${pad(gi + 1)}</span> ${esc(G[g])}</h3><a class="mono mute" href="/industries/${IND[g].slug}">${list.length} demos · see page →</a></div>`
    + `<div class="grid">${list.slice(0, HOME_N).map((d, i) => card(d, i + 1)).join('')}</div>`
    + (list.length > 6 ? `<button class="more" type="button">Show more</button>` : '')
    + (list.length > HOME_N ? `<a class="allg mono" href="/industries/${IND[g].slug}">See all ${list.length} →</a>` : '') + '</section>';
}).join('\n');

// laptop: every demo that has a screenshot, grouped in tabs; "top" is the picked ten
const SHOTS = ALL.filter(d => d.shot && (d.feat || ALL.filter(x => x.g === d.g && x.shot).indexOf(d) < 24));
const TABS = [['top', 'Top picks', FEAT]].concat(GK.map(g => [g, SHORT[g], SHOTS.filter(d => d.g === g).slice(0, 24)])).filter(t => t[2].length);
const slideA = (d, i) => `<a class="sc open" href="${esc(d.u)}" target="_blank" rel="noopener" data-t="${esc(d.t)}"><img ${i ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'} src="/assets/demos/shots/${esc(d.shot)}.webp" alt="${esc(d.t)}: ${esc(d.s)}" width="1280" height="800"></a>`;
const screens = FEAT.map(slideA).join('');
const tabs = TABS.map(([k, name, list], i) => `<button type="button" role="tab" data-k="${k}" aria-selected="${i ? 'false' : 'true'}">${esc(name)}</button>`).join('');
const LAPDATA = JSON.stringify({ tabs: Object.fromEntries(TABS.map(([k, , list]) => [k, list.map(d => SHOTS.indexOf(d))])), d: SHOTS.map(d => [d.t, d.d || d.s, d.u, d.shot, SHORT[d.g]]) }).replace(/</g, '\\u003c');

const ld = [
  { '@context': 'https://schema.org', '@type': 'ItemList', '@id': 'https://virtelon.com/#demos', name: 'Virtelon live software demos by industry', numberOfItems: HOMEL.length,
    itemListElement: HOMEL.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.t + ' demo', description: d.s, url: d.page ? 'https://virtelon.com' + d.page : d.u })) },
  { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://virtelon.com/#faq', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
const ldHtml = ld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');

const css = `
@font-face{font-family:Manrope;src:url("/assets/fonts/manrope-latin.woff2") format("woff2");font-weight:200 800;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("/assets/fonts/instrument-serif-italic.woff2") format("woff2");font-weight:400;font-style:italic;font-display:swap}
@font-face{font-family:"IBM Plex Mono";src:url("/assets/fonts/ibm-plex-mono.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
:root{color-scheme:dark;--bg:#181919;--bg2:#111212;--card:#1c1d1d;--ink:#f4f0e7;--soft:#c9c4b8;--mute:#9d988d;--gold:#f4bb62;--line:rgba(244,240,231,.12);--pad:max(5vw,18px)}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}h1,h2,h3,h4,p,ul{margin:0}ul{padding:0;list-style:none}button{font:inherit;color:inherit;cursor:pointer}
.wrap{max-width:1240px;margin:0 auto;padding:0 var(--pad)}
.mono{font:400 11.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.2em;text-transform:uppercase}
.gold{color:var(--gold)}.mute{color:var(--mute)}
.serif{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;letter-spacing:-.01em;color:var(--gold)}
.lbl{display:inline-flex;align-items:center;gap:12px;color:var(--mute)}.lbl::before{content:"";width:22px;height:1px;background:var(--gold)}
.h2{margin-top:14px;font-size:clamp(34px,4.6vw,64px);line-height:1.03;letter-spacing:-.04em;font-weight:300;text-wrap:balance}.h2 b{font-weight:800}
.lead{font-size:clamp(16px,1.3vw,18px);color:var(--soft);max-width:56ch;margin-top:18px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:13px 22px;border-radius:999px;border:1px solid rgba(244,240,231,.28);font-weight:700;font-size:15px;line-height:1.2;background:none;transition:background .2s,border-color .2s,color .2s}
.btn:hover{border-color:var(--ink)}.btn.gold{background:var(--gold);border-color:var(--gold);color:#1a1405}.btn.gold:hover{background:#ffd08a;border-color:#ffd08a}
.ar{width:14px;height:14px;flex:none}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
/* Virtelon type: Manrope 800 headings, tight tracking, Instrument Serif italic in gold for the accent words, IBM Plex Mono labels (same as the existing virtelon.com pages) */
h1,.h2,.lap h2,.mkt h2{font-weight:800!important;letter-spacing:-.035em!important}
h1 b,.h2 b,.lap h2 b,.mkt h2 b{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;color:var(--gold);letter-spacing:-.01em;font-size:1.06em}
.band{padding:clamp(64px,8vw,120px) 0}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:99;background:var(--gold);color:#1a1405;padding:10px 14px;border-radius:8px}

header.nav{position:sticky;top:0;z-index:30;background:rgba(24,25,25,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:19px;letter-spacing:-.02em}.brand svg{width:30px;height:25px}
.nav nav{display:flex;gap:26px;font-size:15px;color:var(--soft)}.nav nav a:hover{color:var(--ink)}
.nav .btn{padding:10px 18px;font-size:14px}
.hr{display:flex;align-items:center;gap:10px}.mbtn{display:none;width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:none;place-items:center;align-content:center;gap:4px}.mbtn i{display:block;width:16px;height:2px;border-radius:2px;background:var(--ink)}
@media (max-width:1080px){.mbtn{display:grid}.nav nav{display:none;position:absolute;left:0;right:0;top:68px;flex-direction:column;gap:0;padding:8px var(--pad) 16px;background:#181919;border-bottom:1px solid var(--line)}.nav nav a{padding:13px 0;border-bottom:1px solid var(--line);font-size:17px;color:var(--ink)}.nav nav a:last-child{border-bottom:0}.nav.mopen nav{display:flex}.nojs .mbtn{display:none}}
@media (max-width:400px){.nav .btn{padding:9px 13px;font-size:13px}}

.hero{position:relative;padding:clamp(48px,7vw,104px) 0 clamp(40px,5vw,72px);background:radial-gradient(900px 480px at 85% -10%,rgba(244,187,98,.13),transparent 62%),radial-gradient(700px 500px at -10% 110%,rgba(60,200,255,.06),transparent 60%)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.7fr);gap:40px;align-items:center}
.hero h1{margin-top:18px;font-size:clamp(40px,6vw,86px);line-height:.98;letter-spacing:-.05em;font-weight:300;text-wrap:balance}.hero h1 b{font-weight:800}
.hero .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.hero .big{width:100%;max-width:340px;justify-self:end;filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))}
.facts{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:44px;padding-top:26px;border-top:1px solid var(--line)}
.facts div{display:grid;gap:4px}.facts b{font-size:clamp(24px,2.4vw,32px);font-weight:800;letter-spacing:-.03em;line-height:1}.facts span{color:var(--mute);font-size:14px}
@media (max-width:860px){.hero .wrap{grid-template-columns:minmax(0,1fr)}.hero .big{display:none}}

/* laptop: pick an industry, swipe the screen left and right */
.lap{position:relative;background:var(--bg2);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:clamp(40px,5vw,72px) 0}
.lap h2{font-size:clamp(26px,3.2vw,44px);line-height:1.05;letter-spacing:-.04em;font-weight:300;margin-top:12px}.lap h2 b{font-weight:800}
.tabs{display:flex;gap:8px;margin-top:22px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.tabs::-webkit-scrollbar{display:none}
.tabs button{flex:none;padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:none;font-weight:700;font-size:14px;color:var(--soft);white-space:nowrap}.tabs button span{color:var(--mute);font-weight:500;margin-left:4px}
.tabs button[aria-selected="true"]{background:var(--gold);border-color:var(--gold);color:#1a1405}.tabs button[aria-selected="true"] span{color:#5a4514}
.nojs .tabs{display:none}
.stage{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.8fr);gap:clamp(24px,4vw,64px);align-items:center;margin-top:clamp(22px,3vw,40px)}
.device{position:relative;margin:0 5%}
.device .lid{position:relative;border-radius:18px 18px 0 0;padding:14px 14px 16px;background:linear-gradient(160deg,#2c2d2e,#0c0d0d);border:1px solid #3a3b3c;border-bottom:0;box-shadow:0 30px 60px rgba(0,0,0,.55)}
.device .lid::before{content:"";position:absolute;left:50%;top:5px;width:5px;height:5px;margin-left:-2px;border-radius:50%;background:#3d4043}
.device .screen{display:flex;aspect-ratio:16/10;border-radius:6px;overflow-x:auto;overflow-y:hidden;background:#0c0d0d;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.device .screen::-webkit-scrollbar{display:none}
.sc{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;display:block}.sc img{width:100%;height:100%;object-fit:cover;object-position:top left}
.device .base{position:relative;height:16px;margin:0 -7%;border-radius:2px 2px 14px 14px;background:linear-gradient(#d7d6d1,#8d8c88 45%,#4a4a48);box-shadow:0 18px 30px rgba(0,0,0,.5)}
.device .base::before{content:"";position:absolute;left:50%;top:0;width:16%;height:6px;transform:translateX(-50%);border-radius:0 0 8px 8px;background:#6f6e6b}
.nv{position:absolute;top:calc(50% - 8px);width:44px;height:44px;margin-top:-22px;border-radius:50%;border:1px solid rgba(244,240,231,.3);background:rgba(17,18,18,.9);font-size:20px;line-height:1;display:grid;place-items:center;z-index:2}.nv:hover{border-color:var(--gold);color:var(--gold)}.nv[disabled]{opacity:.25;pointer-events:none}
#pv{left:-9%}#nx{right:-9%}.nojs .nv{display:none}
.cap .cnt{display:flex;align-items:center;gap:12px}.bar{flex:1;max-width:140px;height:3px;border-radius:3px;background:rgba(244,240,231,.16);overflow:hidden}.bar i{display:block;height:100%;width:10%;background:var(--gold);border-radius:3px;transition:width .25s}
.cap h3{margin-top:14px;font-size:clamp(24px,3vw,42px);line-height:1.05;letter-spacing:-.04em;font-weight:800;text-wrap:balance}
.cap p{margin-top:12px;color:var(--soft);font-size:clamp(15px,1.25vw,18px);max-width:42ch}
.cap .btn{margin-top:20px}.cap .hint{display:none;margin-top:14px;color:var(--mute);font-size:13px}
.lap .skipall{display:inline-block;margin-top:28px;color:var(--mute);font-size:14px}.lap .skipall:hover{color:var(--ink)}
@media (max-width:860px){.stage{grid-template-columns:minmax(0,1fr);gap:20px}.device{margin:0 6%}.device .lid{padding:8px 8px 10px;border-radius:12px 12px 0 0}.device .base{height:10px}.nv{width:36px;height:36px;margin-top:-18px;font-size:17px}#pv{left:-8%}#nx{right:-8%}.cap{min-height:210px}.cap .hint{display:block}}

.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}.tags li{font:400 11px/1.2 "IBM Plex Mono",monospace;padding:6px 10px;border:1px solid var(--line);border-radius:999px;color:#d6d1c5}
.mkt .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,4vw,64px);align-items:center}.mkt{padding:clamp(48px,6vw,88px) 0;border-bottom:1px solid var(--line)}.mkt h2{font-size:clamp(28px,3.6vw,50px);line-height:1.04;letter-spacing:-.04em;font-weight:300;margin-top:12px;text-wrap:balance}.mkt h2 b{font-weight:800}.mkt .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.mk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mk li{padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.mk b{display:block;font-size:16px;letter-spacing:-.01em}.mk span{display:block;margin-top:4px;color:var(--mute);font-size:13.5px;line-height:1.45}
@media (max-width:860px){.mkt .wrap{grid-template-columns:minmax(0,1fr)}}
.eng{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:44px}
.eng article{padding:28px;border:1px solid var(--line);border-radius:20px;background:var(--card)}
.eng h3{font-size:24px;font-weight:800;letter-spacing:-.03em;margin-top:10px}.eng p{margin-top:10px;color:var(--soft)}
@media (max-width:860px){.eng{grid-template-columns:minmax(0,1fr)}}

.find{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:30px}
#q{flex:1 1 300px;max-width:480px;padding:14px 20px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--ink);font:500 16px Manrope,sans-serif}#q:focus{border-color:rgba(244,187,98,.6);outline:none}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.chips a{font:400 12px/1.2 "IBM Plex Mono",monospace;padding:9px 14px;border-radius:999px;border:1px solid var(--line);color:#d6d1c5}.chips a:hover{border-color:rgba(244,187,98,.6);color:var(--gold)}
.grp{margin-top:56px}.gh{display:flex;align-items:end;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.gh h3{font-size:clamp(22px,2.2vw,30px);font-weight:800;letter-spacing:-.03em;line-height:1.1}.gh h3 .mono{margin-right:8px;vertical-align:middle}.gh a:hover{color:var(--gold)}
.crumb{color:var(--mute);font-size:14px}.crumb a:hover{color:var(--ink)}
.ihero{padding:clamp(40px,6vw,84px) 0 0}.ihero h1{margin-top:16px;font-size:clamp(36px,5vw,72px);line-height:1;letter-spacing:-.045em;font-weight:300;text-wrap:balance;max-width:18ch}.ihero h1 b{font-weight:800}.ihero .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.cov{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:36px}.cov li{padding:20px;border:1px solid var(--line);border-radius:16px;background:var(--card)}.cov b{display:block;font-size:18px;letter-spacing:-.02em}.cov span{display:block;margin-top:6px;color:var(--mute);font-size:14.5px}
.others{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.sl{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.sl a{font-size:14px;padding:8px 14px;border:1px solid var(--line);border-radius:999px;color:#d6d1c5}.sl a:hover{border-color:var(--gold);color:var(--ink)}
.allg{display:inline-block;margin:18px 0 0 16px;color:var(--gold)}.searching .allg{display:none}#res{margin-top:28px}.iq{margin-top:28px;width:100%;max-width:520px;padding:14px 18px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
.fnd{margin-top:28px;border-top:1px solid var(--line)}.fnd details{border-bottom:1px solid var(--line);padding:18px 0}.fnd summary{cursor:pointer;font-weight:700;font-size:18px;letter-spacing:-.02em;display:flex;justify-content:space-between;align-items:center;gap:12px;list-style:none}.fnd summary::-webkit-details-marker{display:none}.fnd details .sl{margin-top:14px}
.dshot{display:block;margin-top:36px;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:var(--card)}.dshot img{display:block;width:100%;height:auto}
.mk3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:32px}.mk3 li{padding:20px;border:1px solid var(--line);border-radius:16px;background:var(--card)}.mk3 b{display:block;font-size:18px;letter-spacing:-.02em}.mk3 span,.mk3 em{display:block;margin-top:8px;color:var(--mut);font-size:15px;line-height:1.5;font-style:normal}.mk3 em{color:#d6d1c5}.mk3 ol{margin:10px 0 0 18px;color:var(--mut);font-size:15px;line-height:1.5}
@media (max-width:860px){.mk3{grid-template-columns:minmax(0,1fr)}}
.mnote{margin-top:14px;color:var(--mut);font-size:14px}.mgl{margin-top:26px}.mgl h3{font-size:16px;letter-spacing:-.01em;color:var(--mut)}
.pts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:32px}.pts li{padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:var(--card);font-weight:600;letter-spacing:-.01em}.pts li::before{content:"✓";color:var(--gold);margin-right:10px}
@media (max-width:860px){.pts{grid-template-columns:minmax(0,1fr)}}
@media (max-width:860px){.cov{grid-template-columns:minmax(0,1fr)}}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:22px}
.dc{display:flex;flex-direction:column;padding:12px 12px 18px;border-radius:18px;border:1px solid var(--line);background:var(--card);transition:transform .25s,border-color .25s}
.dc:hover{transform:translateY(-3px);border-color:rgba(244,187,98,.5)}
.dc .shot{position:relative;display:grid;place-items:center;aspect-ratio:16/10;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:linear-gradient(rgba(60,200,255,.05) 1px,transparent 1px) 0 0/28px 28px,linear-gradient(90deg,rgba(60,200,255,.05) 1px,transparent 1px) 0 0/28px 28px,#101212}
.dc img{width:100%;height:100%;object-fit:cover;object-position:top left}.dc .em{font-size:48px;line-height:1}
.dc .lv{position:absolute;right:8px;top:8px;padding:4px 9px;border-radius:999px;background:var(--gold);color:#1a1405;font:400 10px/1.2 "IBM Plex Mono",monospace;letter-spacing:.06em;text-transform:uppercase}
.dc h4{margin:14px 4px 0;font-size:18px;font-weight:800;letter-spacing:-.02em;line-height:1.2}.dc p{margin:6px 4px 0;color:#a9a498;font-size:14px;line-height:1.5}
.js .grp:not(.open) .dc[data-more]{display:none}.js .searching .dc[data-more]{display:flex}.dc[hidden],.grp[hidden],.searching .more{display:none!important}
.more{margin-top:20px;padding:11px 20px;border-radius:999px;border:1px solid var(--line);background:none;font-weight:700;font-size:14px;color:var(--soft)}.more:hover{border-color:var(--gold);color:var(--gold)}
.nojs .more{display:none}
#none{margin-top:40px;color:var(--soft)}
@media (max-width:1000px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.grid{gap:12px}.dc{padding:8px 8px 14px;border-radius:14px}.dc h4{font-size:15px;margin-top:10px}.dc p{font-size:12.5px}.dc .em{font-size:36px}}

.steps{list-style:none;padding:0;margin-bottom:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;margin-top:44px;counter-reset:s}
.steps li{padding-top:18px;border-top:1px solid var(--line);counter-increment:s}.steps li::before{content:"0" counter(s);font:400 12px "IBM Plex Mono",monospace;color:var(--gold)}
.steps h3{font-size:20px;font-weight:800;letter-spacing:-.02em;margin-top:8px}.steps p{margin-top:6px;color:var(--mute);font-size:14.5px}
@media (max-width:860px){.steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
.view p{font-size:clamp(24px,3.2vw,44px);line-height:1.2;letter-spacing:-.03em;font-weight:300;max-width:26ch;max-width:min(100%,28em);text-wrap:balance;margin-top:18px}
.faq{margin-top:36px;border-top:1px solid var(--line);max-width:900px}
.faq details{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;padding:20px 0;font-size:clamp(17px,1.5vw,20px);font-weight:700;letter-spacing:-.01em}
.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";color:var(--gold);font-weight:400;font-size:22px;line-height:1}.faq details[open] summary::after{content:"–"}
.faq details p{padding:0 0 22px;color:var(--soft);max-width:70ch}
.contact{background:var(--bg2);border-top:1px solid var(--line)}
.contact h2{font-size:clamp(40px,7vw,104px);line-height:.95;letter-spacing:-.05em;font-weight:800;margin-top:14px;text-wrap:balance}
.contact .cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:44px}
.ways a{display:grid;gap:8px;padding:20px;border:1px solid var(--line);border-radius:16px}.ways a:hover{border-color:rgba(244,187,98,.5)}.ways strong{font-size:clamp(16px,1.6vw,20px);overflow-wrap:anywhere}
@media (max-width:760px){.ways{grid-template-columns:minmax(0,1fr)}}
footer{background:var(--bg2);border-top:1px solid var(--line);color:var(--mute);font-size:13.5px}
footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px 24px;padding-top:26px;padding-bottom:26px}
footer nav{display:flex;flex-wrap:wrap;gap:6px 18px}footer a:hover{color:var(--ink)}footer .brand{color:var(--ink);font-size:17px}footer .brand svg{width:26px;height:22px}

#modal{position:fixed;inset:0;z-index:60;display:none;padding:clamp(8px,2.5vw,32px);background:rgba(5,6,7,.84)}#modal.open{display:grid}
.mf{display:flex;flex-direction:column;width:100%;height:100%;max-width:1500px;margin:auto;border-radius:14px;overflow:hidden;border:1px solid #3a3b3c;background:#0f1010}
.mb{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line);font-size:14px}.mb b{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.mb a{color:var(--gold);white-space:nowrap}.mb button{padding:7px 14px;border-radius:999px;border:1px solid var(--line);background:none}
#modal iframe{flex:1;width:100%;border:0;background:#fff}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}
`;

const js = `
(function(){
var d=document,root=d.documentElement;root.classList.remove('nojs');root.classList.add('js');
var hd=d.querySelector('header.nav'),mb=d.getElementById('mbtn');mb.addEventListener('click',function(){var o=hd.classList.toggle('mopen');mb.setAttribute('aria-expanded',o?'true':'false')});hd.querySelector('nav').addEventListener('click',function(){hd.classList.remove('mopen')});
/* laptop: tabs pick the industry, the screen swipes left and right */
var L=${LAPDATA},scr=d.getElementById('scr'),tabs=d.getElementById('tabs'),pv=d.getElementById('pv'),nx=d.getElementById('nx'),cN=d.getElementById('cn'),cB=d.getElementById('cb'),cT=d.getElementById('ct'),cP=d.getElementById('cp'),cO=d.getElementById('co'),cG=d.getElementById('cg'),list=L.tabs.top,cur=-1,tick=0;
function two(n){return (n<10?'0':'')+n}
function cap(i){i=Math.max(0,Math.min(list.length-1,i));if(i===cur)return;cur=i;var x=L.d[list[i]];cN.textContent=two(i+1)+' / '+two(list.length);cG.textContent=x[4];cB.style.width=((i+1)/list.length*100)+'%';cT.textContent=x[0];cP.textContent=x[1];cO.href=x[2];cO.dataset.t=x[0];pv.disabled=i===0;nx.disabled=i===list.length-1}
function go(i){scr.scrollTo({left:i*scr.clientWidth,behavior:'smooth'})}
scr.addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(function(){tick=0;cap(Math.round(scr.scrollLeft/scr.clientWidth))})},{passive:true});
pv.addEventListener('click',function(){go(cur-1)});nx.addEventListener('click',function(){go(cur+1)});
scr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(cur+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault()}});
tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!L.tabs[b.dataset.k])return;[].forEach.call(tabs.children,function(t){t.setAttribute('aria-selected',t===b?'true':'false')});list=L.tabs[b.dataset.k];
  scr.innerHTML=list.map(function(k,i){var x=L.d[k],a=d.createElement('a'),im=d.createElement('img');a.className='sc open';a.href=x[2];a.target='_blank';a.rel='noopener';a.dataset.t=x[0];if(i)im.loading='lazy';im.decoding='async';im.width=1280;im.height=800;im.alt=x[0];im.src='/assets/demos/shots/'+x[3]+'.webp';a.appendChild(im);return a.outerHTML}).join('');
  scr.scrollLeft=0;cur=-1;cap(0)});
cap(0);
/* a demo opens over the page; the link still works on its own (new tab) if this script does not run */
var modal=d.getElementById('modal'),mt=d.getElementById('mt'),mo=d.getElementById('mo'),mx=d.getElementById('mx'),last=null;
function close(){modal.classList.remove('open');var f=modal.querySelector('iframe');if(f)f.remove();d.body.style.overflow='';if(last)last.focus()}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.dc,a.open');if(!a||a.dataset.ext||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();last=a;
  mt.textContent=a.dataset.t;mo.href=a.href;var f=d.createElement('iframe');f.title=a.dataset.t+' demo';f.src=a.href;modal.querySelector('.mf').appendChild(f);modal.classList.add('open');d.body.style.overflow='hidden';mx.focus()});
mx.addEventListener('click',close);modal.addEventListener('click',function(e){if(e.target===modal)close()});addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))close()});
/* all demos: show more, and search */
var all=d.getElementById('all'),q=d.getElementById('q'),none=d.getElementById('none'),cards=[].slice.call(all.querySelectorAll('.dc')),grps=[].slice.call(all.querySelectorAll('.grp'));
all.addEventListener('click',function(e){var b=e.target.closest('.more');if(b){b.parentNode.classList.add('open');b.remove()}});
var res=d.getElementById('res'),DB=null,want=false;
function h(t){return String(t).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function run(){var w=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);all.classList.toggle('searching',w.length>0);
  if(!w.length){res.hidden=true;res.innerHTML='';grps.forEach(function(g){g.hidden=false});none.hidden=true;return}
  if(!DB){want=true;return}
  var out=DB.filter(function(x){var s=(x[0]+' '+x[1]+' '+x[4]).toLowerCase();return w.every(function(k){return s.indexOf(k)>=0})});
  grps.forEach(function(g){g.hidden=true});none.hidden=out.length>0;res.hidden=!out.length;
  res.innerHTML=out.slice(0,48).map(function(x){return '<a class="dc" href="'+h(x[2])+'" target="_blank" rel="noopener" data-t="'+h(x[0])+'"><span class="shot">'+(x[3]?'<img src="/assets/demos/thumbs/'+h(x[3])+'.webp" alt="" loading="lazy" width="640" height="400">':'')+'</span><h4>'+h(x[0])+'</h4><p>'+h(x[1])+'</p></a>'}).join('')}
function load(){if(DB||load.on)return;load.on=1;fetch('/assets/demos/all.json').then(function(r){return r.json()}).then(function(j){DB=j;if(want)run()}).catch(function(){load.on=0})}
q.addEventListener('focus',load);q.addEventListener('input',function(){load();run()});
})();
`;

const html = `<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${head}
${ldHtml}
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="/assets/demos/shots/${esc(FEAT[0].shot)}.webp" type="image/webp">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#demos">Skip to demos</a>
${logoDefs}
<header class="nav"><div class="wrap">
  <a class="brand" href="/" aria-label="Virtelon home">${V}Virtelon</a>
  <nav aria-label="Main"><a href="/#all">Live demos</a><a href="/solutions">Solutions</a><a href="/industries">Industries</a><a href="/work">Work</a><a href="/products">Products</a><a href="/digital-marketing">Marketing</a><a href="/company">About Us</a><a href="/tools">Free Tools</a></nav>
  <span class="hr"><a class="btn gold" href="/start">Start a Project</a><button class="mbtn" id="mbtn" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button></span>
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div>
    <span class="mono lbl">Software &amp; AI studio · India to global</span>
    <h1>Custom software, CRM &amp; AI automation <b>your business runs on.</b></h1>
    <p class="lead">Virtelon builds the system around the way you already work: orders, stock, billing, follow-ups and the owner dashboard in one place, instead of scattered Excel sheets and WhatsApp groups.</p>
    <div class="cta"><a class="btn gold" href="#demos">See live demos</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
    <div class="facts"><div><b>${ALL.length}</b><span>live demos you can open now</span></div><div><b>${GK.length}</b><span>industry groups covered</span></div><div><b>Phone + PC</b><span>every screen works on both</span></div></div>
  </div>
  <svg class="big" viewBox="0 0 397 326" role="img" aria-label="Virtelon logo"><use href="#vlogo"/></svg>
</div></section>

<section class="lap" id="laptop" aria-label="Live demos on a laptop">
  <div class="wrap" id="demos">
    <span class="mono lbl">${SHOTS.length} demos on the laptop</span>
    <h2>Pick your industry. <b>Swipe the screen.</b></h2>
    <div class="tabs" id="tabs" role="tablist" aria-label="Industry">${tabs}</div>
    <div class="stage">
      <div class="device"><div class="lid"><div class="screen" id="scr" tabindex="0" aria-label="Demo screens, swipe left or right">${screens}</div></div><div class="base"></div>
        <button class="nv" id="pv" type="button" aria-label="Previous demo" disabled>‹</button><button class="nv" id="nx" type="button" aria-label="Next demo">›</button></div>
      <div class="cap" aria-live="polite">
        <div class="cnt mono"><span class="gold" id="cn">01 / ${pad(FEAT.length)}</span><span class="bar"><i id="cb"></i></span><span class="mute" id="cg">${esc(SHORT[FEAT[0].g])}</span></div>
        <h3 id="ct">${esc(FEAT[0].t)}</h3>
        <p id="cp">${esc(FEAT[0].d)}</p>
        <a class="btn gold open" id="co" href="${esc(FEAT[0].u)}" target="_blank" rel="noopener" data-t="${esc(FEAT[0].t)}">Open live demo ${ARROW}</a>
        <p class="hint">Swipe the laptop screen left or right for the next demo.</p>
      </div>
    </div>
    <a class="skipall" href="#all">See all ${ALL.length} demos in a list ↓</a>
  </div>
</section>

<section class="mkt" id="marketing"><div class="wrap">
  <div>
    <span class="mono lbl">Also from Virtelon</span>
    <h2>We run your <b>monthly digital marketing</b> too.</h2>
    <p class="lead">One team for your software and your social media. Every month we plan, shoot, edit and post for your business, and run ads that bring enquiries straight to your WhatsApp.</p>
    <div class="cta"><a class="btn gold" href="${esc(WAM)}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn" href="/digital-marketing">See what is included</a></div>
  </div>
  <ul class="mk">${MK.slice(0, 4).map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>

<section class="band" id="solutions"><div class="wrap">
  <span class="mono lbl">What we build</span>
  <h2 class="h2">One team. <b>Four kinds of work.</b></h2>
  <div class="eng">${engines.map(([h, p, t], i) => `<article><span class="mono gold">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p><ul class="tags">${t.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>
</div></section>

<section class="band" id="all" style="padding-top:0"><div class="wrap">
  <span class="mono lbl">Every demo, by industry</span>
  <h2 class="h2">Find your business. <b>Open its demo.</b></h2>
  <p class="lead">${ALL.length} live demos with sample data. Tap any one to open it full screen, on your phone or computer.</p>
  <div class="find"><input id="q" type="search" placeholder="Search your business, e.g. pharma, gym, hotel" aria-label="Search demos" autocomplete="off"></div>
  <nav class="chips" aria-label="Industries">${GK.map(g => `<a href="#demos-${g}">${esc(G[g])}</a>`).join('')}</nav>
  <div class="grid" id="res" hidden></div>
${groupsHtml}
  <p id="none" hidden>No demo with that name yet. <a class="gold" href="${esc(WA)}" target="_blank" rel="noopener">Tell us your business on WhatsApp</a> and we will show you one.</p>
</div></section>

<section class="band" id="process" style="padding-top:0"><div class="wrap">
  <span class="mono lbl">How we work</span>
  <h2 class="h2">From first call to go-live, <b>without the guesswork.</b></h2>
  <ol class="steps">${steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
</div></section>

<section class="band view" style="padding-top:0"><div class="wrap">
  <span class="mono lbl">Our view</span>
  <p>Most software is bought, installed and forgotten. We build the kind your business <span class="serif">runs on</span>: it keeps every lead in one place, follows up on its own and shows you the numbers before you ask.</p>
</div></section>

<section class="band" id="find" style="padding-top:0"><div class="wrap">
  <span class="mono lbl">Find your business</span>
  <h2 class="h2">Software and websites <b>by business type.</b></h2>
  <p class="lead" style="margin-top:14px">Each one has its own page with what it covers and a live demo you can open.</p>
  <div class="fnd">${GK.map((g, i) => `<details${i ? '' : ' open'}><summary>${esc(G[g])} <span class="mono mute">${ALL.filter(d => d.g === g && d.page).length}</span></summary><div class="sl">${solLinks(inG(g).slice(0, HOME_N))}<a class="gold" href="/industries/${IND[g].slug}">All ${ALL.filter(d => d.g === g && d.page).length} →</a></div></details>`).join('')}</div>
</div></section>
<section class="band" id="faq" style="padding-top:0"><div class="wrap">
  <span class="mono lbl">Questions owners ask</span>
  <h2 class="h2">Before you <b>message us.</b></h2>
  <div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>

<section class="band contact" id="contact"><div class="wrap">
  <span class="mono lbl">Start a project</span>
  <h2>Tell us what you want to build.</h2>
  <p class="lead">Two minutes, no obligation. Explain your business and we will come back with an honest view on scope and where to start.</p>
  <div class="cta"><a class="btn gold" href="/start">Start a Project</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
  <div class="ways">
    <a href="mailto:contact@virtelon.com"><span class="mono mute">Email</span><strong>contact@virtelon.com</strong></a>
    <a href="${esc(WA)}" target="_blank" rel="noopener"><span class="mono mute">WhatsApp</span><strong>+91 92202 45244</strong></a>
    <a href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener"><span class="mono mute">Instagram</span><strong>@virtelon.pvt.ltd</strong></a>
  </div>
</div></section>
</main>
<footer><div class="wrap">
  <a class="brand" href="/">${V}Virtelon</a>
  <nav aria-label="Footer"><a href="/digital-marketing">Digital marketing</a>${GK.map(g => `<a href="/industries/${IND[g].slug}">${esc(IND[g].nav)}</a>`).join('')}<a href="/solutions">Solutions</a><a href="/industries">Industries</a><a href="/products">Products</a><a href="/work">Work</a><a href="/company">Company</a><a href="/tools">Free tools</a><a href="/start">Start a project</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
  <span>© 2026 Virtelon Private Limited · CIN U63122BR2025PTC073368</span>
</div></footer>
<div id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="mf"><div class="mb"><b id="mt">Demo</b><a id="mo" href="#" target="_blank" rel="noopener">Open in new tab</a><button id="mx" type="button">Close</button></div></div></div>
<script>${js}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'hostinger-dist', 'index.html'), html);
fs.writeFileSync(path.join(ROOT, 'hostinger-dist/assets/demos/all.json'), JSON.stringify(ALL.map(d => [d.t, d.s, d.u, d.shot || '', G[d.g]])));
console.log(`build-home: home written, ${ALL.length} demos, ${FEAT.length} on the laptop, ${(html.length / 1024).toFixed(0)} KB`);

// ---- industry pages ----
const cut = (a, b) => html.slice(html.indexOf(a), html.indexOf(b) + b.length);
const headerHtml = cut('<header class="nav">', '</header>'), footerHtml = cut('<footer>', '</footer>'), modalHtml = cut('<div id="modal"', '<script>').replace('<script>', '');
const jsModal = `(function(){var d=document;d.documentElement.classList.remove('nojs');d.documentElement.classList.add('js');var modal=d.getElementById('modal'),mt=d.getElementById('mt'),mo=d.getElementById('mo'),mx=d.getElementById('mx'),last=null;
function close(){modal.classList.remove('open');var f=modal.querySelector('iframe');if(f)f.remove();d.body.style.overflow='';if(last)last.focus()}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.dc,a.open');if(!a||a.dataset.ext||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();last=a;mt.textContent=a.dataset.t;mo.href=a.href;var f=d.createElement('iframe');f.title=a.dataset.t+' demo';f.src=a.href;modal.querySelector('.mf').appendChild(f);modal.classList.add('open');d.body.style.overflow='hidden';mx.focus()});
mx.addEventListener('click',close);modal.addEventListener('click',function(e){if(e.target===modal)close()});addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))close()});var hd=d.querySelector('header.nav'),mb=d.getElementById('mbtn');mb.addEventListener('click',function(){var o=hd.classList.toggle('mopen');mb.setAttribute('aria-expanded',o?'true':'false')});hd.querySelector('nav').addEventListener('click',function(){hd.classList.remove('mopen')});var iq=d.getElementById('iq');if(iq){var cs=[].slice.call(d.querySelectorAll('#demos .dc'));iq.addEventListener('input',function(){var w=iq.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);cs.forEach(function(c){c.hidden=!w.every(function(x){return c.dataset.q.indexOf(x)>=0})})})}})();`;
const jsMenu = `(function(){var d=document;d.documentElement.classList.remove('nojs');d.documentElement.classList.add('js');var hd=d.querySelector('header.nav'),mb=d.getElementById('mbtn');mb.addEventListener('click',function(){var o=hd.classList.toggle('mopen');mb.setAttribute('aria-expanded',o?'true':'false')});hd.querySelector('nav').addEventListener('click',function(){hd.classList.remove('mopen')});})();`;
const jsonld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
fs.mkdirSync(path.join(ROOT, 'hostinger-dist', 'industries'), { recursive: true });
for (const g of GK) {
  const I = IND[g], list = inG(g), url = 'https://virtelon.com/industries/' + I.slug;
  must(I.title.length <= 75 && I.desc.length <= 200, 'title or description too long for ' + g);
  const lds = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://virtelon.com/' }, { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://virtelon.com/industries' }, { '@type': 'ListItem', position: 3, name: I.nav, item: url }] },
    { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url + '#page', url, name: I.title, description: I.desc, inLanguage: 'en-IN', isPartOf: { '@id': 'https://virtelon.com/#website' }, about: { '@id': 'https://virtelon.com/#organization' },
      mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.t + ' demo', description: d.s, url: d.u })) } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: I.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const page = `<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#181919">
<title>${esc(I.title)}</title>
<meta name="description" content="${esc(I.desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:site_name" content="Virtelon"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(I.title)}"><meta property="og:description" content="${esc(I.desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://virtelon.com/assets/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(I.title)}"><meta name="twitter:description" content="${esc(I.desc)}"><meta name="twitter:image" content="https://virtelon.com/assets/social-card.png">
${lds.map(jsonld).join('\n')}
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#demos">Skip to demos</a>
${logoDefs}
${headerHtml}
<main>
<section class="ihero"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/industries">Industries</a> / ${esc(I.nav)}</nav>
  <h1>${esc(I.h1[0])} <b>${esc(I.h1[1])}</b></h1>
  <p class="lead">${esc(I.intro)}</p>
  <div class="cta"><a class="btn gold" href="#demos">Open ${list.length} live demos</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div></section>
<section class="band" id="demos" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">${list.length} live demos, sample data</span>
  <h2 class="h2">Open the one <b>closest to your business.</b></h2>
  ${list.length > 24 ? `<input class="iq" id="iq" type="search" placeholder="Search in these ${list.length} demos" aria-label="Search demos" autocomplete="off">` : ''}
  <div class="grid" style="margin-top:28px">${list.map(d => card(d, 1)).join('')}</div>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">What it covers</span>
  <h2 class="h2">Made for the <b>daily work.</b></h2>
  <ul class="cov">${I.cov.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Questions owners ask</span>
  <div class="faq">${I.faq.concat(faqs.slice(2, 5)).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Read more by business type</span>
  <div class="sl">${solLinks(list)}</div>
</div></section>
<section class="band"><div class="wrap">
  <span class="mono lbl">Other industries</span>
  <div class="others">${GK.filter(x => x !== g).map(x => `<a class="btn" href="/industries/${IND[x].slug}">${esc(IND[x].nav)}</a>`).join('')}<a class="btn" href="/#all">All ${ALL.length} demos</a></div>
</div></section>
<section class="band contact" id="contact"><div class="wrap">
  <span class="mono lbl">Start a project</span>
  <h2>Tell us how your business works.</h2>
  <p class="lead">Two minutes, no obligation. We will come back with a preview made for your process and an honest view on scope.</p>
  <div class="cta"><a class="btn gold" href="/start">Start a Project</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div></section>
</main>
${footerHtml}
${modalHtml}<script>${jsModal}</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'hostinger-dist', 'industries', I.slug + '.html'), page);
}

// ---- one page per demo: /solutions/<slug> ----
const cssV = crypto.createHash('sha1').update(css).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(ROOT, 'hostinger-dist/assets/site.css'), css);
fs.mkdirSync(path.join(ROOT, 'hostinger-dist', 'solutions'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'hostinger-dist', 'solutions'))) fs.unlinkSync(path.join(ROOT, 'hostinger-dist', 'solutions', f));
for (const d of SOL) {
  const I = IND[d.g], web = d.g === 'web', url = 'https://virtelon.com' + d.page, same = SOL.filter(x => x.g === d.g), at = same.indexOf(d);
  const rel = []; for (let i = 1; i < same.length && rel.length < 8; i++) rel.push(same[(at + i) % same.length]);
  const pts = d.s.split(/,\s+/).map(cap1), low = d.s.charAt(0).toLowerCase() + d.s.slice(1);
  // Search Console (31 Dec 2026): people search "<industry> software demo", so the title carries the word demo next to the name.
  const tk = d.k.replace(/\s+demo$/i, '');
  let title = web ? d.k + ': Live Sample | Virtelon' : tk + ' Demo: Try It Live | Virtelon';
  if (title.length > 70) title = web ? d.k + ' | Virtelon' : tk + ' Demo | Virtelon';
  if (title.length > 70) title = d.k + ' | Virtelon';
  let desc = web ? `${d.k} by Virtelon: ${low}. Open the live sample site, then get one made for your own business.` : `${tk} demo by Virtelon: ${low}. Try it live with sample data, then get it set up for your business.`;
  if (desc.length > 190) desc = `${d.k} by Virtelon: ${low}. Open the live demo.`;
  if (desc.length > 190) desc = desc.slice(0, 186).replace(/[,\s]+\S*$/, '') + '...';
  must(title.length <= 75, 'solution title too long: ' + title);
  const intro = web
    ? `This is a working ${d.t.toLowerCase()} made by Virtelon. It shows ${low}. Open it on your phone or laptop, see how it feels, and tell us what your own business needs. We design and build yours with your photos, your services and your WhatsApp number.`
    : `This is a working demo of ${d.k.toLowerCase()} made by Virtelon, filled with sample data. It covers ${low}. Open it, click through the screens, and tell us what is different in your business. We then set up your own names, steps, rates and reports on top of it.`;
  const fq = (web
    ? [[`Can you make a ${d.t.toLowerCase()} like this for my business?`, `Yes. The live sample shows the layout and features. We make yours with your own brand, photos, services, prices if you want them shown, and enquiry or booking on WhatsApp.`], ['Will the website work well on phones and show up on Google?', 'Yes. Every site we build is made for phones first, loads fast, and has the page titles, descriptions and structured data that search engines read.']]
    : [[`Can I try the ${tk.toLowerCase()} demo right now?`, `Yes. The demo on this page opens in your browser on a phone or a laptop and is filled with sample data. Nothing to download and nothing to pay.`], [`Is this ${d.k.toLowerCase()} ready-made or custom made?`, `The demo is a working base with sample data. For your business we change the screens, steps, roles and reports to match how you already work, so your team does not have to change its process.`], [`What does the ${d.t.replace(/\s*\([^)]*\)/g, '').toLowerCase()} demo cover?`, `It covers ${low}. If you need something that is not in the demo, tell us and we add it to your setup.`]]).concat(I.faq.slice(0, 1), web ? [] : [faqs[2]], [faqs[4]]);
  const lds = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://virtelon.com/' }, { '@type': 'ListItem', position: 2, name: I.nav, item: 'https://virtelon.com/industries/' + I.slug }, { '@type': 'ListItem', position: 3, name: d.k, item: url }] },
    { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: d.k, serviceType: web ? 'Website design and development' : 'Custom business software development', description: desc, url, provider: { '@id': 'https://virtelon.com/#organization' }, areaServed: { '@type': 'Country', name: 'India' }, ...(d.shot ? { image: 'https://virtelon.com/assets/demos/shots/' + d.shot + '.webp' } : {}) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: fq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const og = d.shot ? 'https://virtelon.com/assets/demos/shots/' + d.shot + '.webp' : 'https://virtelon.com/assets/social-card.png';
  const page = `<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#181919">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:site_name" content="Virtelon"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${og}">
${lds.map(jsonld).join('\n')}
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${cssV}">
</head>
<body>
<a class="skip" href="#demo">Skip to the demo</a>
${logoDefs}
${headerHtml}
<main>
<section class="ihero"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/industries/${I.slug}">${esc(I.nav)}</a> / ${esc(d.k)}</nav>
  <h1>${esc(d.k)} <b>${web ? 'with a live sample.' : 'with a live demo.'}</b></h1>
  <p class="lead">${esc(intro)}</p>
  <div class="cta"><a class="btn gold open" href="${esc(d.u)}" target="_blank" rel="noopener" data-t="${esc(d.t)}">${web ? 'Open the live website' : 'Open the live demo'}</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
  ${d.shot ? `<a class="dshot open" id="demo" href="${esc(d.u)}" target="_blank" rel="noopener" data-t="${esc(d.t)}"><img src="/assets/demos/shots/${esc(d.shot)}.webp" alt="${esc(d.k)}: screenshot of the live demo" width="1280" height="800" fetchpriority="high"></a>` : '<span id="demo"></span>'}
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">${web ? 'On this website' : 'In this demo'}</span>
  <h2 class="h2">What the ${esc(d.t.replace(/\s*\([^)]*\)/g, '').toLowerCase())} ${web ? 'sample' : 'demo'} <b>covers.</b></h2>
  <ul class="pts">${pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">${esc(I.nav)}</span>
  <h2 class="h2">What we set up <b>for your business.</b></h2>
  <ul class="cov">${I.cov.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">How it works</span>
  <h2 class="h2">From a call to a <b>working system.</b></h2>
  <ul class="cov">${steps.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Questions owners ask</span>
  <div class="faq">${fq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap">
  <span class="mono lbl">Related</span>
  <div class="sl">${solLinks(rel)}</div>
  <div class="others"><a class="btn" href="/industries/${I.slug}">All ${esc(I.nav.toLowerCase())}</a>${mkByU.has(d.u) ? `<a class="btn" href="${mkByU.get(d.u).page}">${esc(mkByU.get(d.u).ind)} digital marketing</a>` : ''}<a class="btn" href="/#all">All ${ALL.length} live demos</a></div>
</div></section>
<section class="band contact" id="contact"><div class="wrap">
  <span class="mono lbl">Start a project</span>
  <h2>Tell us how your business works.</h2>
  <p class="lead">Two minutes, no obligation. We will come back with a preview made for your process and an honest view on scope.</p>
  <div class="cta"><a class="btn gold" href="/start">Start a Project</a><a class="btn" href="${esc(WA)}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div></section>
</main>
${footerHtml}
${modalHtml}<script>${jsModal}</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'hostinger-dist', 'solutions', d.slug + '.html'), page);
}
console.log(`build-home: ${SOL.length} solution pages written`);

// ---- digital marketing page ----
{
  const url = 'https://virtelon.com/digital-marketing', title = 'Monthly Digital Marketing & Social Media Management | Virtelon',
    desc = 'Monthly social media management for businesses: reels, posts, stories, shoots and Meta ads that bring enquiries to WhatsApp. One team for your marketing and your software.',
    mfaq = [['What do I get every month?', 'A fixed number of reels, posts and stories every month, planned on a content calendar, made in your brand look and posted for you. Bigger plans include shoots at your place.'],
      ['Do you also run ads?', 'Yes. We set up and run Instagram and Facebook ads through Meta. Most of our ads open a WhatsApp chat with your business, so enquiries come straight to your phone.'],
      ['Do I have to shoot the videos myself?', 'No. In plans with a shoot, our team comes to your place for photo and video. In plans without a shoot, we work with the photos and clips you already have.'],
      ['Can you fix my Instagram and Meta account first?', 'Yes. As a one-time setup we can revamp the profile, fix the Meta business account, and set up the pixel and catalogue before the monthly work starts.'],
      ['Which businesses do you do this for?', 'Venues, hotels, restaurants, cafes, salons, clinics, coaching institutes, shops and manufacturers. The content is planned for your industry and your city.']];
  const lds = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://virtelon.com/' }, { '@type': 'ListItem', position: 2, name: 'Digital marketing', item: url }] },
    { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: 'Monthly digital marketing and social media management', serviceType: 'Digital marketing', description: desc, url, areaServed: 'IN', provider: { '@id': 'https://virtelon.com/#organization' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: mfaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const msteps = [['Understand', 'We look at your business, your city and your current profile.'], ['Plan', 'You get a content calendar for the month before anything is posted.'], ['Create', 'We shoot, edit and design. You approve on WhatsApp.'], ['Post and run', 'We post on schedule and run the ads.'], ['Review', 'We look at what worked and plan the next month around it.']];
  const page = `<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#181919">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:site_name" content="Virtelon"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://virtelon.com/assets/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="https://virtelon.com/assets/social-card.png">
${lds.map(jsonld).join('\n')}
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#included">Skip to content</a>
${logoDefs}
${headerHtml}
<main>
<section class="ihero"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Digital marketing</nav>
  <h1>Monthly digital marketing, <b>handled for you.</b></h1>
  <p class="lead">Reels, posts, stories, shoots and Meta ads for your business, every month, by the same team that builds your software. You run the business. We keep your pages active and the enquiries coming to your WhatsApp.</p>
  <div class="cta"><a class="btn gold" href="${esc(WAM)}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn" href="/start">Start a Project</a></div>
</div></section>
<section class="band" id="included" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">What is included</span>
  <h2 class="h2">Everything your pages need, <b>every month.</b></h2>
  <ul class="cov">${MK.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">How a month runs</span>
  <h2 class="h2">Planned first, <b>posted on time.</b></h2>
  <ol class="steps">${msteps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Questions owners ask</span>
  <div class="faq">${mfaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="band" id="industries" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">By industry</span>
  <h2 class="h2">Marketing samples for <b>${MKT.length} kinds of business.</b></h2>
  <p class="lead">Each page shows sample posts, reel ideas, an ad and the Google searches we would work on for that business.</p>
  ${Object.keys(MKG).map(g => `<div class="mgl"><h3>${esc(MKG[g])}</h3><div class="sl">${MKT.filter(m => m.grp === g).map(m => `<a href="${m.page}">${esc(m.ind)}</a>`).join('')}</div></div>`).join('')}
</div></section>
<section class="band"><div class="wrap">
  <span class="mono lbl">Websites and software too</span>
  <div class="others"><a class="btn gold" href="/solutions/digital-marketing-work-samples">See our marketing work samples</a><a class="btn" href="/industries/business-websites">Business websites</a><a class="btn" href="/#all">All ${ALL.length} live demos</a><a class="btn" href="/solutions">Solutions</a></div>
</div></section>
<section class="band contact" id="contact"><div class="wrap">
  <span class="mono lbl">Talk to us</span>
  <h2>Send your Instagram or Google link.</h2>
  <p class="lead">Share your business name and your Instagram or Google link on WhatsApp. We will look at it and tell you honestly what we would do.</p>
  <div class="cta"><a class="btn gold" href="${esc(WAM)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
</div></section>
</main>
${footerHtml}
<script>${jsMenu}</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'hostinger-dist', 'digital-marketing.html'), page);
}

// ---- digital marketing by industry: /digital-marketing/<slug> ----
fs.rmSync(path.join(ROOT, 'hostinger-dist', 'digital-marketing'), { recursive: true, force: true });
fs.mkdirSync(path.join(ROOT, 'hostinger-dist', 'digital-marketing'), { recursive: true });
for (const m of MKT) {
  const url = 'https://virtelon.com' + m.page, live = 'https://virtelon-links.vercel.app/marketing/' + m.slug;
  let title = `Digital Marketing for ${m.ind}: Reels, Posts & Ads | Virtelon`;
  if (title.length > 70) title = `Digital Marketing for ${m.ind} | Virtelon`;
  const desc = `Monthly digital marketing for ${m.an} ${m.low} business: sample Instagram posts, reel ideas, a WhatsApp ad and Google listing work. See the live sample.`.replace(/ business: /, m.low.length > 28 ? ': ' : ' business: ');
  const img = `/assets/marketing/${m.slug}.webp`, og = 'https://virtelon.com' + img;
  const kind = { ph: 'Photo post', ty: 'Question post', ls: 'Steps post', of: 'Offer post', sp: 'Speciality post', ct: 'Enquiry post' };
  const fq = [
    [`What do you post for ${m.an} ${m.low} business?`, `A mix of photo posts, question posts that get comments, step-by-step posts, offers and reels shot at your place. The samples on this page show the style for ${m.an} ${m.low} business. Your own plan is made for your brand and your city.`],
    ['Are these real client posts?', `No. They are samples made by our team to show the style. "${m.brand}" is an example name, not a client. Your posts are made with your own photos, name and offers.`],
    ['Do you also run ads?', 'Yes. We set up and run Instagram and Facebook ads through Meta. Most of our ads open a WhatsApp chat with your business, so enquiries come straight to your phone.'],
    ['Will you work on Google also?', `Yes. We set up and keep your Google Business Profile active, so people who search for ${m.an} ${m.low} nearby can find you, call you and get directions.`],
    ['How do we start?', 'Send your business name and your Instagram or Google link on WhatsApp. We look at it and tell you honestly what we would do.']];
  const rel = MKT.filter(x => x.grp === m.grp && x !== m);
  const lds = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://virtelon.com/' }, { '@type': 'ListItem', position: 2, name: 'Digital marketing', item: 'https://virtelon.com/digital-marketing' }, { '@type': 'ListItem', position: 3, name: m.ind, item: url }] },
    { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: `Digital marketing for ${m.low}`, serviceType: 'Digital marketing', description: desc, url, image: og, areaServed: 'IN', provider: { '@id': 'https://virtelon.com/#organization' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: fq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const page = `<!DOCTYPE html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#181919">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:site_name" content="Virtelon"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${og}">
${lds.map(jsonld).join('\n')}
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${cssV}">
</head>
<body>
<a class="skip" href="#sample">Skip to the sample</a>
${logoDefs}
${headerHtml}
<main>
<section class="ihero"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/digital-marketing">Digital marketing</a> / ${esc(m.ind)}</nav>
  <h1>${esc(m.ind)} <b>digital marketing.</b></h1>
  <p class="lead">Reels, posts, stories and Meta ads for ${m.an} ${esc(m.low)} business, planned and posted every month. Below is a sample of the kind of work we do, so you can see it before you talk to us.</p>
  <div class="cta"><a class="btn gold" href="${live}" target="_blank" rel="noopener">See the live sample</a><a class="btn" href="${esc(WAM)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
  <a class="dshot" id="sample" href="${live}" target="_blank" rel="noopener"><img src="${img}" alt="Digital marketing sample for ${esc(m.low)}: Instagram posts and reels" width="1200" height="630" fetchpriority="high"></a>
  <p class="mnote">Sample brand "${esc(m.brand)}" is an example name, not a client.</p>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Sample posts</span>
  <h2 class="h2">Six post ideas for <b>your pages.</b></h2>
  <ul class="mk3">${m.posts.map(([k, t, u, c]) => `<li><b>${esc(t)}</b><span>${esc(kind[k] || 'Post')}: ${esc(u.split(';').join(', '))}</span><em>${esc(c)}</em></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Sample reels</span>
  <h2 class="h2">Three reels we would <b>shoot at your place.</b></h2>
  <ul class="mk3">${m.reels.map(r => `<li><b>${esc(r.t)}</b><span>Opening line: ${esc(r.h)}</span><ol>${r.s.map(x => `<li>${esc(x)}</li>`).join('')}</ol><em>Ends with: ${esc(r.e)}</em></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Ads and Google</span>
  <h2 class="h2">Enquiries on WhatsApp, <b>found on Google.</b></h2>
  <ul class="mk3"><li><b>Sample ad</b><span>${esc(m.ad[0])}</span><em>Headline: ${esc(m.ad[1])}</em></li><li><b>Who sees the ad</b><span>${esc(m.who.join('. '))}</span><em>The ad opens a WhatsApp chat with your business.</em></li><li><b>Google searches we work on</b><span>${esc(m.gq.join(', '))}</span><em>Through your Google Business Profile, kept active with posts and photos.</em></li></ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Festival stories</span>
  <h2 class="h2">Story ideas around <b>the calendar.</b></h2>
  <ul class="pts">${m.fest.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">What is included</span>
  <h2 class="h2">Everything your pages need, <b>every month.</b></h2>
  <ul class="cov">${MK.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
</div></section>
<section class="band" style="padding-bottom:0"><div class="wrap">
  <span class="mono lbl">Questions owners ask</span>
  <div class="faq">${fq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap">
  <span class="mono lbl">Related</span>
  <div class="others">${m.sw ? `<a class="btn" href="${m.sw.page}">${esc(m.sw.k)}</a>` : ''}${m.web ? `<a class="btn" href="${m.web.page}">${esc(m.web.k)}</a>` : ''}<a class="btn" href="/digital-marketing">All digital marketing</a></div>
  <div class="sl">${rel.map(x => `<a href="${x.page}">${esc(x.ind)} marketing</a>`).join('')}</div>
</div></section>
<section class="band contact" id="contact"><div class="wrap">
  <span class="mono lbl">Talk to us</span>
  <h2>Send your Instagram or Google link.</h2>
  <p class="lead">Share your business name and your Instagram or Google link on WhatsApp. We will look at it and tell you honestly what we would do.</p>
  <div class="cta"><a class="btn gold" href="${esc(WAM)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
</div></section>
</main>
${footerHtml}
<script>${jsMenu}</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'hostinger-dist', 'digital-marketing', m.slug + '.html'), page);
}
console.log(`build-home: ${MKT.length} marketing industry pages written`);

// ---- older pages (solutions, industries, work, products, company, start, tools...): same header, menu and footer as the home page.
// Their own nav and footer stay in the file but are hidden, so their scripts keep working. Text, titles and URLs are not touched.
{
  const links = headerHtml.match(/<nav aria-label="Main">(.*?)<\/nav>/s)[1], flinks = footerHtml.match(/<nav aria-label="Footer">(.*?)<\/nav>/s)[1];
  const symbol = logoDefs;
  const vcss = `<style id="vh-css">
@font-face{font-family:Manrope;src:url("/assets/fonts/manrope-latin.woff2") format("woff2");font-weight:200 800;font-style:normal;font-display:swap}
body>nav,body>header,.mob-menu,body>footer{display:none!important}
.vh{position:fixed;top:0;left:0;right:0;z-index:80;background:rgba(24,25,25,.92);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(244,240,231,.12);font-family:Manrope,system-ui,sans-serif;color:#f4f0e7}
.vh *,.vf *{box-sizing:border-box}
.vh-in{max-width:1240px;margin:0 auto;padding:0 max(5vw,18px);height:68px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.vh a,.vf a{color:inherit;text-decoration:none}
.vh-brand{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:19px;letter-spacing:-.02em}.vh-brand svg{width:30px;height:25px}
.vh-links{display:flex;gap:26px;font-size:15px;color:#c9c4b8}.vh-links a:hover,.vh-links a[aria-current]{color:#f4f0e7}.vh-links a[aria-current]{font-weight:700}
.vh-r{display:flex;align-items:center;gap:10px}
.vh-cta{display:inline-flex;align-items:center;padding:10px 18px;border-radius:999px;background:#f4bb62;color:#1a1405!important;font-weight:700;font-size:14px;line-height:1.2;white-space:nowrap}
.vh-mb{display:none;width:42px;height:42px;border-radius:50%;border:1px solid rgba(244,240,231,.25);background:none;place-items:center;align-content:center;gap:4px;padding:0;cursor:pointer}.vh-mb i{display:block;width:16px;height:2px;border-radius:2px;background:#f4f0e7}
@media (max-width:1080px){.vh-mb{display:grid}.vh-links{display:none;position:absolute;left:0;right:0;top:68px;flex-direction:column;gap:0;padding:8px max(5vw,18px) 16px;background:#181919;border-bottom:1px solid rgba(244,240,231,.12);max-height:calc(100vh - 68px);overflow:auto}.vh-links a{padding:13px 0;border-bottom:1px solid rgba(244,240,231,.12);font-size:17px;color:#f4f0e7}.vh-links a:last-child{border-bottom:0}.vh.mopen .vh-links{display:flex}}
@media (max-width:400px){.vh-cta{padding:9px 13px;font-size:13px}}
.vf{background:#111212;border-top:1px solid rgba(244,240,231,.12);color:#9d988d;font:13.5px/1.6 Manrope,system-ui,sans-serif;position:relative;z-index:2}
.vf-in{max-width:1240px;margin:0 auto;padding:26px max(5vw,18px);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px 24px}
.vf-links{display:flex;flex-wrap:wrap;gap:6px 18px}.vf a:hover{color:#f4f0e7}.vf .vh-brand{color:#f4f0e7;font-size:17px}.vf .vh-brand svg{width:26px;height:22px}
</style>`;
  const vjs = `<script id="vh-js">(function(){var h=document.getElementById('vh'),b=document.getElementById('vh-mb');if(!h||!b)return;b.addEventListener('click',function(){var o=h.classList.toggle('mopen');b.setAttribute('aria-expanded',o?'true':'false')});})();</script>`;
  const strip = t => t.replace(/<!--vh-->[\s\S]*?<!--\/vh-->\n?/g, '');
  const dist = path.join(ROOT, 'hostinger-dist');
  let n = 0;
  for (const f of ['solutions', 'industries', 'work', 'products', 'company', 'start', 'tools', 'whatsapp-tool', 'roi-calculator', 'privacy', 'terms', '404']) {
    const fp = path.join(dist, f + '.html');
    if (!fs.existsSync(fp)) continue;
    let t = strip(fs.readFileSync(fp, 'utf8'));
    must(/<body[^>]*>/.test(t) && t.includes('</body>') && t.includes('</head>'), 'unexpected page shape: ' + f);
    const cur = links.replace(`href="/${f}"`, `href="/${f}" aria-current="page"`);
    const pad = /<nav id="nav">|<nav><div class="nav-in">/.test(t) ? '' : '<style>body{padding-top:68px}</style>';
    const head = `<!--vh-->${vcss}${pad}<!--/vh-->\n`;
    const top = `<!--vh-->${symbol}<div class="vh" id="vh" role="banner"><div class="vh-in"><a class="vh-brand" href="/" aria-label="Virtelon home">${V}Virtelon</a><div class="vh-links" role="navigation" aria-label="Main">${cur}</div><span class="vh-r"><a class="vh-cta" href="/start">Start a Project</a><button class="vh-mb" id="vh-mb" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button></span></div></div><!--/vh-->\n`;
    const bot = `<!--vh--><div class="vf" role="contentinfo"><div class="vf-in"><a class="vh-brand" href="/">${V}Virtelon</a><div class="vf-links">${flinks}</div><span>© 2026 Virtelon Private Limited · CIN U63122BR2025PTC073368</span></div></div>${vjs}<!--/vh-->\n`;
    t = t.split('Hi%20Virtelon%2C%20I%27d%20like%20to%20build%20something').join(encodeURIComponent("Hey Virtelon, I'd like to build something for my business.").replace(/'/g, '%27'));
    t = t.replace('</head>', head + '</head>').replace(/<body[^>]*>/, m => m + '\n' + top).replace('</body>', bot + '</body>');
    fs.writeFileSync(fp, t); n++;
  }
  console.log(`build-home: header, menu and footer refreshed on ${n} older pages`);
}

// sitemap: keep every existing URL, refresh the home date, add the industry pages
const smPath = path.join(ROOT, 'hostinger-dist', 'sitemap.xml'), today = new Date().toISOString().slice(0, 10);
let sm = fs.readFileSync(smPath, 'utf8').replace(/\s*<url><loc>https:\/\/virtelon\.com\/(industries\/|solutions\/|digital-marketing)[^<]*<\/loc>.*?<\/url>/g, '')
  .replace(/(<loc>https:\/\/virtelon\.com\/<\/loc><lastmod>)[^<]+/, '$1' + today);
sm = sm.replace('</urlset>', `  <url><loc>https://virtelon.com/digital-marketing</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n` + MKT.map(m => `  <url><loc>https://virtelon.com${m.page}</loc><lastmod>${today}</lastmod><priority>0.7</priority><image:image><image:loc>https://virtelon.com/assets/marketing/${m.slug}.webp</image:loc></image:image></url>\n`).join('') + GK.map(g => `  <url><loc>https://virtelon.com/industries/${IND[g].slug}</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>\n`).join('') + SOL.map(d => `  <url><loc>https://virtelon.com${d.page}</loc><lastmod>${today}</lastmod><priority>0.7</priority>${d.shot ? `<image:image><image:loc>https://virtelon.com/assets/demos/shots/${d.shot}.webp</image:loc></image:image>` : ''}</url>\n`).join('') + '</urlset>');
if (!sm.includes('xmlns:image')) sm = sm.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">');
fs.writeFileSync(smPath, sm);
console.log(`build-home: ${GK.length} industry pages + sitemap written`);
