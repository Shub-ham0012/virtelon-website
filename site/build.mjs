// Virtelon site v2 build. Writes the 8 main pages into hostinger-dist/ (served as-is by vercel.json).
// The three free-tool pages, the GSC file, robots.txt and vercel.json redirects are left untouched.
// Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'hostinger-dist');
const ORIGIN = 'https://virtelon.com';
const TODAY = process.env.SEO_LASTMOD || new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wa = (t) => 'https://wa.me/919220245244?text=' + encodeURIComponent(t);
const WA_MAIN = wa('Hi Virtelon, I saw your website and want a demo for my business');

/* ---------- assets (content-hashed so the 1 year cache on /assets is safe) ---------- */
const asset = (file, ext) => {
  const src = fs.readFileSync(path.join(ROOT, 'site', file));
  const h = crypto.createHash('sha1').update(src).digest('hex').slice(0, 8);
  for (const f of fs.readdirSync(path.join(OUT, 'assets'))) if (new RegExp(`^site\\.[0-9a-f]{8}\\.${ext}$`).test(f)) fs.unlinkSync(path.join(OUT, 'assets', f));
  const name = `site.${h}.${ext}`; fs.writeFileSync(path.join(OUT, 'assets', name), src); return '/assets/' + name;
};
const CSS = asset('site.css', 'css'); const JS = asset('site.js', 'js');

/* ---------- shared data ---------- */
const NAV = [['/products', 'OneView'], ['/industries', 'Live demos'], ['/work', 'Work'], ['/solutions', 'Services'], ['/company', 'About'], ['/tools', 'Free tools']];
const DEMOS = [
  { id: 'uniform', n: '01', name: 'Uniform factory', tag: 'Garments and school uniforms', url: 'https://essay-oneview-sample.vercel.app', img: null,
    short: 'Size wise quotation with PDF, sales order, production stages, dispatch.',
    pain: 'Orders come on WhatsApp, sizes sit in Excel, and nobody knows which order is at which stage.',
    get: ['Quotation with size wise rates, sent as PDF from the phone', 'One order sheet for every school, house and size', 'Cutting, printing, stitching and packing tracked stage by stage', 'Dispatch and pending payment for every customer'] },
  { id: 'tape', n: '02', name: 'Tape manufacturer', tag: 'Tape and packaging', url: 'https://pvc-tape-oneview-demo.vercel.app', img: 'tape',
    short: 'IndiaMART enquiry to quotation, coating to packing, barcode stock.',
    pain: 'Enquiries come from IndiaMART, WhatsApp and calls. Quotes are typed by hand and stock is a guess.',
    get: ['Every enquiry from every source in one list', 'Quotation by width, length, micron, colour and core', 'Production from coating to rewinding, slitting and packing', 'Finished stock with barcode, dispatch with LR, dealer payment reminders'] },
  { id: 'rice-mill', n: '03', name: 'Rice mill', tag: 'Rice mill', url: 'https://rice-mill-oneview-demo.vercel.app', img: 'rice',
    short: 'Paddy purchase, milling batches, yield, rice stock, party ledger.',
    pain: 'Paddy comes in by the truck, but yield, stock and party dues live in different registers.',
    get: ['Gate pass with weight and moisture at the kanta', 'Milling batches with head rice yield for each batch', 'Grading, packing and rice stock by variety', 'Loading slips, party ledgers and dues older than 30 days'] },
  { id: 'supermart', n: '04', name: 'Supermart', tag: 'Supermart and retail', url: 'https://supermart-oneview-demo.vercel.app', img: 'supermart',
    short: 'Barcode billing, customer udhaar, vendor ledger, day close.',
    pain: 'Billing is on one software, udhaar is in a diary, and vendor payments are in your head.',
    get: ['Fast billing with a barcode scanner', 'Customer profiles with udhaar and WhatsApp reminders', 'Goods received, vendor ledger and payment due', 'Items low in stock, items near expiry, best sellers, day close'] },
  { id: 'import', n: '05', name: 'Import business', tag: 'Import and trading', url: 'https://infrared-oneview-demo.vercel.app', img: 'import',
    short: 'Purchase orders, containers, landed cost, serial wise dispatch, warranty.',
    pain: 'Three containers are on the way and the real cost of each item is known only after weeks.',
    get: ['Purchase orders and container tracking', 'Landed cost for each item after duty and freight', 'Dispatch with serial numbers for every piece', 'Dealer payments and warranty by serial number'] },
  { id: 'medical', n: '06', name: 'Medical products maker', tag: 'Bandages and rehab products', url: 'https://medicrest-oneview-demo.vercel.app', img: 'medical',
    short: 'Enquiry, quotation, production, quality check, dispatch, bills.',
    pain: 'Sales, production, store and accounts each keep their own sheet, so the owner calls four people for one answer.',
    get: ['Enquiries, quotations and orders for the sales team', 'Production stages, packing and quality check', 'Raw material and purchase for the store', 'Dispatch with transport details, bills and payments'] },
  { id: 'venue', n: '07', name: 'Wedding venue', tag: 'Banquets, hotels and resorts', url: 'https://green-heritage-oneview-demo.vercel.app', img: null,
    short: 'Enquiry, date availability, visit, quotation, booking, payment.',
    pain: 'Two people promise the same date to two families, and advance payments are tracked in a notebook.',
    get: ['Every enquiry with date, guests and budget', 'Date and shift availability at a glance', 'Site visits, quotations and follow ups', 'Bookings, advance receipts and pending payments'] }
];
const OLD_BUILDS = [
  ['VenueOS', 'Wedding venues', 'https://virtelon-venue-os.vercel.app'], ['Resort and Spa CRM', 'Resorts and wellness', 'https://resort-spa-crm.vercel.app'],
  ['Hostel GrowthOS', 'Hostels and stays', 'https://hostel-growth-os.vercel.app'], ['Boutique StayOS', 'Boutique hospitality', 'https://rangbul-la-stayos.vercel.app'],
  ['Food Manufacturing Operations CRM', 'Food manufacturing', 'https://maipra-foods-operations-crm-demo.vercel.app'], ['Distribution OneView CRM', 'Distribution and branches', 'https://phular-oneview-crm-demo.vercel.app'],
  ['InteriorOS', 'Interior studios', 'https://virtelon-interior-os.vercel.app'], ['Solar FieldOps', 'Solar and field teams', 'https://solar-fieldops.vercel.app'],
  ['Hospital Management', '20 bed hospital', 'https://hospital-management-20-bed-demo.vercel.app']
];
const RELEASES = [
  ['R1', 'Masters, sales and orders', 'Every order from first enquiry to production release.'], ['R2', 'WhatsApp and printing', 'Every document and update reaches the right person by itself.'],
  ['R3', 'Production floor', 'Every bundle tracked by scan, from cutting table to finishing.'], ['R4', 'Quality check, dispatch, money', 'Closes the loop from finishing to payment received.'],
  ['R5', 'Fabric and purchase', 'Fabric tracked roll by roll, and stock you can trust.'], ['R6', 'Construction sheet', 'What goes into each article, and whether the order is ready to start.'],
  ['R7', 'People and costing', 'Who did what, what it cost, and what each style really earned.'], ['R8', 'Automation, AI, CRM', 'The system follows up, reminds and reports for the owner.'],
  ['R9', 'Accounts and GST', 'Books inside OneView, run side by side before the switch.']
];
const LOG = [
  ['08 Dec', 'Client team starts daily use of Release 1', 'Uniform factory software, Delhi NCR.'], ['07 Dec', 'Three industry demos shipped in one day', 'Supermart, import business and tape manufacturer.'],
  ['04 Dec', '142 feature release plan put on one page', 'The full nine release roadmap.'], ['28 Nov', 'Nine release software project signed', 'OneView\'s largest build so far.']
];
const FAQ = [
  ['What exactly does Virtelon make?', 'We make software for your business. It is called OneView. Your enquiries, orders, production, stock, dispatch and payments sit in one app that opens on your phone, tablet and computer. We also make websites and run digital marketing.'],
  ['Is it ready made or made for me?', 'Made for you. We start from a working base for your industry, then change it to match how your business already runs. You can open that base today on the live demos page.'],
  ['How do you charge?', 'A one time price for the software. There is no per user fee, so you can add your whole team. Message us on WhatsApp with your business type and we will share a clear quote.'],
  ['Who owns the software and the data?', 'You do. The code and the database stay in your own account. If you ever stop working with us, everything stays with you.'],
  ['Will it work with Tally or Busy?', 'Yes, by export. OneView gives you files that your accountant can bring into Tally or Busy. We tell you clearly what is possible before you pay.'],
  ['How long does it take?', 'We build in releases. The first release usually reaches your team in a few weeks, and you start using it while we build the next one.'],
  ['Can my staff use it in Hindi?', 'Yes. Staff screens can be in Hindi, and each person sees only what their role needs.']
];

/* ---------- layout ---------- */
const ORG = { '@context': 'https://schema.org', '@type': 'Organization', '@id': ORIGIN + '/#organization', name: 'Virtelon Private Limited', legalName: 'Virtelon Private Limited', alternateName: 'Virtelon', url: ORIGIN + '/',
  logo: { '@type': 'ImageObject', url: ORIGIN + '/assets/apple-touch-icon.png', contentUrl: ORIGIN + '/assets/apple-touch-icon.png', width: 180, height: 180 }, image: ORIGIN + '/assets/social-card.png', foundingDate: '2025',
  founder: [{ '@type': 'Person', name: 'Shubham Raj', jobTitle: 'Founder', sameAs: 'https://www.linkedin.com/in/shubhamraj06' }],
  email: 'mailto:contact@virtelon.com', telephone: '+91-92202-45244', contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'contact@virtelon.com', telephone: '+91-92202-45244', availableLanguage: ['English', 'Hindi'] },
  sameAs: ['https://www.instagram.com/virtelon.pvt.ltd/'], address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  description: 'Founder-led software company building OneView custom business software, CRM, ERP dashboards, websites and digital marketing for owner-run businesses in India.' };
const SITE = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': ORIGIN + '/#website', name: 'Virtelon', alternateName: 'Virtelon Private Limited', url: ORIGIN + '/', publisher: { '@id': ORIGIN + '/#organization' }, inLanguage: 'en-IN' };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

function layout(p) {
  const url = ORIGIN + p.path; const noindex = p.noindex;
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: ORIGIN + '/' }]; if (p.path !== '/') crumbs.push({ '@type': 'ListItem', position: 2, name: p.crumb, item: url });
  const graph = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': url + '#webpage', url, name: p.title, description: p.desc, isPartOf: { '@id': ORIGIN + '/#website' }, about: { '@id': ORIGIN + '/#organization' }, breadcrumb: { '@id': url + '#breadcrumb' }, inLanguage: 'en-IN' }, { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs }, ...(p.graph || [])] };
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h === p.path ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
${noindex ? '' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0b0b0a">
<meta property="og:site_name" content="Virtelon">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">
<meta property="og:image" content="${ORIGIN}/assets/social-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Virtelon. Run your business from one screen.">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${ORIGIN}/assets/social-card.png">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/favicon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${CSS}">
${ld(ORG)}
${ld(SITE)}
${ld(graph)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap nav">
  <a class="logo" href="/" aria-label="Virtelon home"><img src="/assets/favicon.png" alt="" width="26" height="26">Virtelon</a>
  <nav aria-label="Main">${nav}</nav>
  <div class="right"><a class="pill wa" href="${WA_MAIN}">WhatsApp</a><button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="drawer">Menu</button></div>
</div>
<div class="drawer" id="drawer">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="/start">Start a project</a></div></header>
<main id="main">
${p.body}
</main>
<footer class="site"><div class="wrap">
  <div class="fgrid">
    <div><b>Virtelon</b>We make software that runs your business from one screen. Also websites and digital marketing. Built in India.</div>
    <div><b>Explore</b><a href="/products">OneView</a><a href="/industries">Live demos</a><a href="/work">Work</a><a href="/solutions">Services</a></div>
    <div><b>Company</b><a href="/company">About</a><a href="/tools">Free tools</a><a href="/whatsapp-tool">WhatsApp link maker</a><a href="/roi-calculator">Missed lead calculator</a></div>
    <div><b>Contact</b><a href="${WA_MAIN}">WhatsApp +91 92202 45244</a><a href="mailto:contact@virtelon.com">contact@virtelon.com</a><a href="https://www.instagram.com/virtelon.pvt.ltd/" rel="noopener">Instagram</a><a href="/start">Start a project</a></div>
  </div>
  <div class="legal">© 2026 Virtelon Private Limited · CIN U63122BR2025PTC073368</div>
</div></footer>
<div class="dock"><a class="pill o" href="/industries">Live demos</a><a class="pill wa" href="${WA_MAIN}">WhatsApp</a></div>
<script src="${JS}" defer></script>
</body>
</html>
`;
}

/* ---------- reusable blocks ---------- */
const kick = (a, b) => `<div class="kick mono"><span>${a}</span><span>${b}</span></div>`;
const demoCard = (d) => `<a class="demo rv" href="${d.url}" target="_blank" rel="noopener">
  <div class="shot${d.img ? '' : ' type'}">${d.img ? `<img src="/assets/demos/${d.img}.webp" alt="${d.name} software screen with sample data" width="1200" height="702" loading="lazy">` : `<span>${d.name}</span>`}</div>
  <div class="txt"><span class="n mono">${d.n} · ${d.tag}</span><h3>${d.name}</h3><p>${d.short}</p><div class="go">Open live demo ↗<span>sample data</span></div></div></a>`;
const form = (id, tall) => `<form class="form${tall ? ' tall' : ''}" data-lead data-ok="${id}-ok" novalidate>
  <input name="name" placeholder="Your name" autocomplete="name" aria-label="Your name" required>
  <input name="phone" placeholder="WhatsApp number" inputmode="tel" autocomplete="tel" aria-label="WhatsApp number" required>
  <select name="business" aria-label="Business type"><option>Manufacturing</option><option>Trading or distribution</option><option>Retail or supermart</option><option>Venue, hotel or restaurant</option><option>Clinic or healthcare</option><option>Website or marketing</option><option>Other</option></select>
  ${tall ? '<textarea name="message" placeholder="What do you need? (optional)" aria-label="What do you need"></textarea>' : ''}
  <input class="hp" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="pill g big" type="submit">Send →</button>
</form>
<div class="ok" id="${id}-ok" role="status"><b>Got it. Thank you.</b><p class="fine" style="margin:6px 0 14px">We reply on WhatsApp, usually the same day. Opening WhatsApp now.</p><a class="pill wa big" href="${WA_MAIN}">Open WhatsApp</a></div>`;
const endCta = (line = 'Tell us about your business. We reply on WhatsApp, usually the same day.') => `<section class="end" id="talk"><div class="wrap">
  ${kick('Start', 'Free preview before you pay')}
  <h2>Let's <em>talk.</em></h2>
  <p class="lead">${line}</p>
  ${form('end')}
  <div class="cta" style="margin-top:18px"><a class="pill wa big" href="${WA_MAIN}">Or WhatsApp +91 92202 45244</a></div>
  <div class="word" aria-hidden="true">VIRTELON</div>
</div></section>`;
const faqBlock = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const pageHero = (eyebrow, h1, sub, cta = '') => `<div class="hero"><div class="wrap">
  <div class="top mono"><span>${eyebrow}</span><span class="gold">Virtelon</span></div>
  <h1 class="page">${h1}</h1>
  <div class="sub"><p>${sub}</p>${cta ? `<div class="cta">${cta}</div>` : ''}</div>
</div></div>`;
const whyBento = `<div class="bento">
  <div class="b hot w3 rv"><span class="huge">₹0</span><div><h3>per user. Forever.</h3><p>Add your whole team. The price does not change.</p></div></div>
  <div class="b w3 rv"><span class="mono gold">You own it</span><div><h3>Your software. Your data.</h3><p>It stays in your own account. If you leave us, it stays with you.</p></div></div>
  <div class="b rv"><span class="mono gold">Phone first</span><div><h3>Works on your phone</h3><p>Also on tablet and computer. Staff screens in Hindi if you want.</p></div></div>
  <div class="b rv"><span class="mono gold">In writing</span><div><h3>No surprises</h3><p>Every feature and the price are written down before we start.</p></div></div>
  <div class="b rv"><span class="mono gold">Honest</span><div><h3>We say what it can't do</h3><p>Tally and Busy work by export. We tell you that on day one.</p></div></div>
</div>`;
const steps = `<div class="steps">
  <div class="rv"><b>Talk</b><span>A call or a visit. You tell us how work moves today.</span></div>
  <div class="rv"><b>Free preview</b><span>We send screens made for your business before you pay anything.</span></div>
  <div class="rv"><b>Written plan</b><span>Features, releases and price go into an agreement.</span></div>
  <div class="rv"><b>Use it, part by part</b><span>You start using the first part while we build the next.</span></div>
</div>`;

/* ---------- pages ---------- */
const pages = [];

pages.push({ path: '/', file: 'index.html', crumb: 'Home',
  title: 'Custom Software, CRM & AI Automation Company | Virtelon',
  desc: 'Virtelon builds custom CRM, ERP dashboards, AI automation and business software for growing companies—replacing scattered Excel and WhatsApp workflows.',
  graph: [faqLd(FAQ)],
  body: `<div class="hero"><div class="wrap">
  <div class="top mono"><span>We make software for your business</span><span>India · since 2025</span><span class="gold">7 live demos ↓</span></div>
  <h1>Run your <span class="sw" id="sw">factory</span><br>from one screen.</h1>
  <div class="sub">
    <p>Orders, stock, staff work and payments. <b>All in one app on your phone.</b> We build it around how your business already works. It is called OneView.</p>
    <div class="cta"><a class="pill g big" href="#play">Try it right here ↓</a><a class="pill o big" href="/industries">See 7 live demos</a></div>
  </div>
</div></div>

<div class="play" id="play"><div class="wrap">
  <div class="play-head">
    <div><h2>Don't read about it. <span class="gold">Use it.</span></h2><p>Pick a business. Tap "Next" on a card. This is how OneView feels.</p></div>
    <div class="chips" id="chips" role="group" aria-label="Choose a business"></div>
  </div>
  <div class="app">
    <div class="app-bar mono"><i></i><i></i><i></i><span id="app-title">oneview / factory</span><span class="live">● sample data</span></div>
    <div class="kpis" id="kpis"></div>
    <div class="board" id="board"></div>
    <div class="app-foot"><span class="toast mono" id="toast" aria-live="polite">Tap "Next" on any card to move it forward</span><a class="pill o" id="full" href="/industries" target="_blank" rel="noopener">Open the full demo ↗</a></div>
  </div>
</div></div>

<div class="mq" aria-hidden="true"><div>${'<span>Garments</span><em>✳</em><span>Rice mills</span><em>✳</em><span>Supermarts</span><em>✳</em><span>Banquets</span><em>✳</em><span>Importers</span><em>✳</em><span>Tape and packaging</span><em>✳</em><span>Medical products</span><em>✳</em><span>Clinics</span><em>✳</em><span>Restaurants</span><em>✳</em>'.repeat(2)}</div></div>

<section><div class="wrap">
  ${kick('01 · What we do', 'Three things')}
  <h2 class="xl">We do three things. <em>All for business owners.</em></h2>
  <div class="three">
    <a class="b hot rv" href="/products"><span class="mono">Main work</span><div><h3>Business software</h3><p>OneView. One app for orders, production, stock, dispatch and payments. Made for your business.</p></div></a>
    <a class="b rv" href="/solutions#websites"><span class="mono gold">Also</span><div><h3>Websites</h3><p>Fast, good looking websites that send enquiries straight to your WhatsApp.</p></div></a>
    <a class="b rv" href="/solutions#marketing"><span class="mono gold">Also</span><div><h3>Digital marketing</h3><p>Reels, posts, Meta ads and Google profile, so new customers find you.</p></div></a>
  </div>
</div></section>

<section id="demos" style="padding-top:0"><div class="wrap">
  ${kick('02 · Live demos', '7 working apps')}
  <h2 class="xl">Others show screenshots. <em>We hand you the app.</em></h2>
  <p class="lead">Each one is a real, working app with sample data. Open it on your phone, use it for five minutes, then tell us what your business does differently.</p>
  <div class="demos">${DEMOS.map(demoCard).join('')}
    <a class="demo rv" href="${wa('Hi Virtelon, my business type is not on your site. Can you make a demo for me?')}"><div class="shot type"><span>Yours?</span></div><div class="txt"><span class="n mono">08 · Not listed</span><h3>Your business</h3><p>Tell us what you do. We send a preview made for your business on WhatsApp.</p><div class="go">Ask on WhatsApp →<span>free</span></div></div></a>
  </div>
</div></section>

<section class="out" id="proof"><div class="wrap">
  ${kick('03 · Real work', 'Delhi NCR · school uniforms and sportswear')}
  <h2 class="xl">How a uniform maker moved off Excel, <em>one step at a time.</em></h2>
  <p class="lead">Earlier developers had let them down. So we wrote everything down first, split the work into parts, and delivered the first part fast. <b>Their team now uses it every day.</b></p>
  <div class="nums">
    <div class="num rv"><b>142</b><span>features agreed in writing before we wrote any code</span></div>
    <div class="num rv"><b>9</b><span>parts, so the business gets something useful every few weeks</span></div>
    <div class="num rv"><b>1st</b><span>part is live and in daily use by the client's team since December 2026</span></div>
  </div>
  <div class="cta" style="margin-top:30px"><a class="pill g big" href="/work">Read the full story →</a><a class="pill o big" href="/assets/Virtelon-OneView-R1-R9-Plan.pdf" target="_blank" rel="noopener">See the 142 feature plan (PDF)</a></div>
</div></section>

<section><div class="wrap">
  ${kick('04 · Why owners choose us', 'Simple promises')}
  <h2 class="xl">Made like a product. <em>Fitted to you.</em></h2>
  ${whyBento}
</div></section>

<div class="man"><div class="wrap"><p><s>Per user fees.</s> <s>Monthly lock in.</s> <s>Developers who vanish.</s> <em>None of that here.</em></p></div></div>

<section><div class="wrap">
  ${kick('05 · How it works', '4 steps')}
  <h2 class="lg">From first call to daily use.</h2>
  ${steps}
</div></section>

<section style="border-top:1px solid var(--edge)"><div class="wrap log">
  <div>
    ${kick('06 · Build log', 'Public')}
    <h2 class="xl">We build <em>in the open.</em></h2>
    <p class="lead">Every week our founder posts what we built, sold and learned. Watch "Building Virtelon from scratch" on Instagram.</p>
    <div class="cta" style="margin-top:22px"><a class="pill o big" href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener">Watch on Instagram ↗</a></div>
  </div>
  <div class="entries">${LOG.map(([t, b, s]) => `<div class="e rv"><time class="mono">${t}</time><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  ${kick('07 · Questions', 'Straight answers')}
  <h2 class="lg">Things owners ask us first.</h2>
  ${faqBlock(FAQ)}
</div></section>
${endCta()}` });

pages.push({ path: '/products', file: 'products.html', crumb: 'Products',
  title: 'Ready-to-Build CRM & Business Software | Virtelon',
  desc: 'Explore focused CRM, AI assistant, dashboard and operations software offers built from recurring business needs and adapted to your workflow.',
  graph: [{ '@type': 'SoftwareApplication', name: 'OneView', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS', description: 'Custom business software that puts enquiries, orders, production, stock, dispatch and payments on one screen.', publisher: { '@id': ORIGIN + '/#organization' } }],
  body: `${pageHero('Our product · OneView', 'One app for your <em>whole business.</em>', 'OneView is business software made for you. Enquiries, orders, production, stock, dispatch and payments, all connected. <b>Pay once. Add as many users as you like.</b>', `<a class="pill g big" href="/industries">Open a live demo</a><a class="pill wa big" href="${wa('Hi Virtelon, please share OneView details and price for my business')}">Ask price on WhatsApp</a>`)}
<section><div class="wrap">
  ${kick('What is inside', '12 parts, pick what you need')}
  <h2 class="lg">Start with what hurts most. Add the rest later.</h2>
  <div class="mods">
    <div><b>Enquiries</b><span>WhatsApp, calls, IndiaMART, Instagram in one list</span></div><div><b>Quotations</b><span>Made in a minute, sent as PDF</span></div>
    <div><b>Orders</b><span>Every order and its status</span></div><div><b>Production</b><span>Stage by stage, who has what</span></div>
    <div><b>Job work</b><span>What went out, what came back</span></div><div><b>Stock</b><span>Raw material and finished goods</span></div>
    <div><b>Purchase</b><span>Vendors, goods received, dues</span></div><div><b>Dispatch</b><span>Challan, transport, LR number</span></div>
    <div><b>Billing</b><span>Bills and GST details</span></div><div><b>Payments</b><span>Who has to pay, reminders on WhatsApp</span></div>
    <div><b>Reports</b><span>Owner dashboard on your phone</span></div><div><b>Team</b><span>Each person sees only their work</span></div>
  </div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  ${kick('Why OneView', 'Simple promises')}
  <h2 class="xl">Made like a product. <em>Fitted to you.</em></h2>
  ${whyBento}
</div></section>
<section class="out"><div class="wrap">
  ${kick('A real plan', 'Garment factory · 142 features')}
  <h2 class="xl">Big software, <em>delivered in parts.</em></h2>
  <p class="lead">This is the real plan we are building for a sportswear maker in Delhi NCR. Each part goes live before the next one starts, so the business never waits a year.</p>
  <div class="entries" style="border-color:#cfc8b6;margin-top:34px">${RELEASES.map(([r, t, s]) => `<div class="e" style="border-color:#cfc8b6"><span class="mono tag" style="color:#a86a00">${r}</span><div><b>${t}</b><span style="color:#3e3b32">${s}</span></div></div>`).join('')}</div>
  <div class="cta" style="margin-top:28px"><a class="pill g big" href="/assets/Virtelon-OneView-R1-R9-Plan.pdf" target="_blank" rel="noopener">Open the full plan (PDF)</a><a class="pill o big" href="/work">Read the story</a></div>
</div></section>
<section><div class="wrap">
  ${kick('Also from us', 'Ready bases')}
  <h2 class="lg">Other software we make.</h2>
  <div class="three">
    <a class="b rv" href="/industries#venue"><span class="mono gold">VenueOS</span><div><h3>For banquets and hotels</h3><p>Enquiries, date availability, visits, quotations, bookings and payments.</p></div></a>
    <a class="b rv" href="/industries#supermart"><span class="mono gold">Billing</span><div><h3>For shops and marts</h3><p>Barcode billing, udhaar, vendor ledger and stock.</p></div></a>
    <a class="b rv" href="/solutions#ai"><span class="mono gold">Automation</span><div><h3>WhatsApp and AI helpers</h3><p>Auto replies, reminders and follow ups so no enquiry is missed.</p></div></a>
  </div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  ${kick('Price', 'One time')}
  <h2 class="xl">Pay once. <em>No per user fee.</em></h2>
  <p class="lead">The price depends on which parts you need. Tell us your business on WhatsApp and we send a clear, written quote. First year support is included.</p>
  <div class="cta" style="margin-top:24px"><a class="pill wa big" href="${wa('Hi Virtelon, please share OneView price for my business')}">Get price on WhatsApp</a></div>
  ${faqBlock(FAQ.slice(1))}
</div></section>
${endCta()}` });

pages.push({ path: '/industries', file: 'industries.html', crumb: 'Industries',
  title: 'Industry Software & CRM Solutions in India | Virtelon',
  desc: 'See how Virtelon builds tailored CRM, automation, dashboards and digital products for salons, manufacturers, recruiters, retailers and service businesses.',
  graph: [{ '@type': 'ItemList', name: 'Live OneView demos by industry', itemListElement: DEMOS.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.name + ' software demo', url: d.url })) }],
  body: `${pageHero('Live demos by industry', 'Find your business. <em>Open the demo.</em>', 'Seven working apps with sample data. Open one on your phone and use it like your own. <b>No login, no form.</b>')}
<div class="wrap"><div class="jump">${DEMOS.map(d => `<a class="chip" href="#${d.id}">${d.name}</a>`).join('')}</div>
${DEMOS.map(d => `<div class="ind" id="${d.id}">
  <div><span class="mono gold">${d.n} · ${d.tag}</span><h2>${d.name}</h2><p class="pain">${d.pain}</p>
    <ul>${d.get.map(g => `<li>${g}</li>`).join('')}</ul>
    <div class="cta"><a class="pill g big" href="${d.url}" target="_blank" rel="noopener">Open live demo ↗</a><a class="pill o big" href="${wa(`Hi Virtelon, I saw the ${d.name.toLowerCase()} demo. I want this for my business.`)}">I want this</a></div></div>
  ${d.img ? `<a class="frame rv" href="${d.url}" target="_blank" rel="noopener"><img src="/assets/demos/${d.img}.webp" alt="${d.name} software dashboard with sample data" width="1200" height="702" loading="lazy"></a>` : `<a class="b hot rv" href="${d.url}" target="_blank" rel="noopener"><span class="mono">Live demo</span><div><h3>${d.name}</h3><p>Tap to open the working app with sample data.</p></div></a>`}
</div>`).join('')}
</div>
<section><div class="wrap">
  ${kick('Not on the list?', 'We have built for more')}
  <h2 class="xl">Clinic, restaurant, hostel, school? <em>Just ask.</em></h2>
  <p class="lead">We have also built for clinics, restaurants, resorts, hostels, interior studios, solar teams and hospitals. Tell us your business and we send a preview made for you.</p>
  <div class="cta" style="margin-top:24px"><a class="pill wa big" href="${wa('Hi Virtelon, my business type is not on your site. Can you make a demo for me?')}">Ask on WhatsApp</a><a class="pill o big" href="/work#more">See more builds</a></div>
</div></section>
${endCta()}` });

pages.push({ path: '/work', file: 'work.html', crumb: 'Work',
  title: 'Custom Software & CRM Portfolio | Virtelon',
  desc: 'Explore working CRM, operations software and website projects by Virtelon across hospitality, manufacturing, healthcare, solar, design and local business.',
  graph: [{ '@type': 'ItemList', name: 'Virtelon product demos', itemListElement: [...DEMOS.map(d => [d.name, d.url]), ...OLD_BUILDS.map(o => [o[0], o[2]])].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: u })) }],
  body: `${pageHero('Our work', 'Real businesses. <em>Real software.</em>', 'We do not invent numbers or fake client names. Where a client has not agreed to be named, we say what kind of business it is and show you the work.')}
<section class="out"><div class="wrap">
  ${kick('Case study 01', 'Delhi NCR · school uniforms and sportswear')}
  <h2 class="xl">How a uniform maker moved off Excel, <em>one step at a time.</em></h2>
  <div class="nums">
    <div class="num"><b>142</b><span>features agreed in writing before any code</span></div>
    <div class="num"><b>9</b><span>parts, each one live before the next starts</span></div>
    <div class="num"><b>1st</b><span>part in daily use by the client's team since December 2026</span></div>
  </div>
  <div class="three" style="margin-top:40px">
    <div><span class="mono" style="color:#a86a00">Before</span><p class="lead" style="margin-top:8px">Orders on WhatsApp. Sizes and rates in Excel. Quotations typed by hand. And a bad experience with earlier developers who did not finish the job.</p></div>
    <div><span class="mono" style="color:#a86a00">What we did</span><p class="lead" style="margin-top:8px">We wrote the full plan first: 142 features in 9 parts, signed by both sides. The client designed the screens with us, and we built them exactly that way.</p></div>
    <div><span class="mono" style="color:#a86a00">Now</span><p class="lead" style="margin-top:8px">The team makes size wise quotations on the phone and sends the PDF in a minute. Orders move from enquiry to production in one place. The next parts are being built.</p></div>
  </div>
  <div class="cta" style="margin-top:30px"><a class="pill g big" href="https://essay-oneview-sample.vercel.app" target="_blank" rel="noopener">Open the sample app ↗</a><a class="pill o big" href="/assets/Virtelon-OneView-R1-R9-Plan.pdf" target="_blank" rel="noopener">See the 142 feature plan (PDF)</a></div>
</div></section>
<section><div class="wrap">
  ${kick('Case study 02', 'Bihar · wedding venue')}
  <h2 class="xl">One venue. <em>Software and marketing together.</em></h2>
  <p class="lead">For a wedding venue we run both sides: an enquiry and booking system so no date is promised twice, and monthly digital marketing with reels and posts shot at the venue. <b>New enquiries land on WhatsApp and go straight into the system.</b></p>
  <div class="cta" style="margin-top:24px"><a class="pill g big" href="https://green-heritage-oneview-demo.vercel.app" target="_blank" rel="noopener">Open the venue demo ↗</a><a class="pill o big" href="/solutions#marketing">About our marketing work</a></div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  ${kick('Live demos', '7 working apps')}
  <h2 class="lg">Open any of these on your phone.</h2>
  <div class="demos">${DEMOS.map(demoCard).join('')}</div>
</div></section>
<section id="more" style="padding-top:0"><div class="wrap">
  ${kick('More builds', 'Working demos')}
  <h2 class="lg">More software we have made.</h2>
  <div class="list">${OLD_BUILDS.map(([n, t, u]) => `<a href="${u}" target="_blank" rel="noopener"><b>${n}</b><span>${t}</span><i>Open ↗</i></a>`).join('')}</div>
</div></section>
${endCta('Want to be our next story? Tell us about your business.')}` });

pages.push({ path: '/solutions', file: 'solutions.html', crumb: 'Solutions',
  title: 'AI Automation, CRM & Business Software | Virtelon',
  desc: 'Explore custom AI automation, CRM, ERP dashboards and digital products designed around real workflows for local and growing businesses.',
  body: `${pageHero('Our services', 'Four ways we <em>help you grow.</em>', 'Software to run the business. A website to show it. Marketing to bring customers. And automation so nothing is missed.')}
<div class="wrap">
<div class="ind" id="software"><div><span class="mono gold">01 · Main work</span><h2>Business software</h2><p class="pain">CRM, ERP and owner dashboards made for how you work. This is OneView.</p>
  <ul><li>Enquiries, quotations and orders</li><li>Production, stock and dispatch</li><li>Payments, dues and reports on your phone</li><li>One time price, no per user fee</li></ul>
  <div class="cta"><a class="pill g big" href="/products">See OneView</a><a class="pill o big" href="/industries">Open live demos</a></div></div>
  <a class="frame rv" href="/industries"><img src="/assets/demos/tape.webp" alt="OneView owner dashboard with sample data" width="1200" height="702" loading="lazy"></a></div>
<div class="ind" id="websites"><div><span class="mono gold">02</span><h2>Websites</h2><p class="pain">A fast, clean website that makes you look as good online as you are in person.</p>
  <ul><li>Made for phones first</li><li>Every button sends the enquiry to your WhatsApp</li><li>Shows up on Google for your city and your work</li><li>Online ordering or booking if you need it</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I need a website for my business')}">Ask about a website</a></div></div>
  <div class="b hot rv"><span class="mono">You are looking at one</span><div><h3>This site is our sample.</h3><p>Fast, simple to read, and every page ends on WhatsApp.</p></div></div></div>
<div class="ind" id="marketing"><div><span class="mono gold">03</span><h2>Digital marketing</h2><p class="pain">We bring new customers to your business, not just likes.</p>
  <ul><li>Reels, posts and stories shot at your place by our team</li><li>Meta ads that bring enquiries on WhatsApp</li><li>Google Business Profile managed every week</li><li>A free audit of your social media pages</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I want a free social media audit of my business')}">Get a free audit</a></div></div>
  <div class="b rv"><span class="mono gold">Free</span><div><h3>Social media audit</h3><p>Send us your Instagram or Facebook page. We send back a PDF with what is working, what is not, and what to fix first.</p></div></div></div>
<div class="ind" id="ai"><div><span class="mono gold">04</span><h2>AI and automation</h2><p class="pain">Small helpers that work all day, so your team does not have to remember everything.</p>
  <ul><li>Instant replies to WhatsApp enquiries</li><li>Payment and follow up reminders sent by themselves</li><li>Daily report to the owner on WhatsApp</li><li>Chat assistant trained on your business</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I want to automate WhatsApp replies and reminders')}">Ask about automation</a></div></div>
  <div class="b rv"><span class="mono gold">Honest note</span><div><h3>We use AI where it helps.</h3><p>If a simple reminder does the job, we will tell you that and save you money.</p></div></div></div>
</div>
<section><div class="wrap">${kick('How it works', '4 steps')}<h2 class="lg">From first call to daily use.</h2>${steps}</div></section>
${endCta('Not sure which one you need? Tell us your problem in one line.')}` });

pages.push({ path: '/company', file: 'company.html', crumb: 'About',
  title: 'About Virtelon | Software & AI Company in India',
  desc: 'Meet Virtelon, a founder-led software and AI company in India building practical CRM, automation, dashboards and digital products for growing businesses.',
  body: `${pageHero('About us', 'Small team. <em>Serious work.</em>', 'Virtelon is a founder-led software company from India. We started in 2025 because too much business software is overpriced, overpromised and never finished.')}
<section><div class="wrap">
  ${kick('What we believe', 'Our rules')}
  <h2 class="xl">Say it plainly. <em>Then deliver it.</em></h2>
  <div class="three">
    <div class="b rv"><span class="mono gold">01</span><div><h3>Write it down</h3><p>Every feature and the price go into an agreement before work starts.</p></div></div>
    <div class="b rv"><span class="mono gold">02</span><div><h3>Show, don't tell</h3><p>You see a preview for your business before you pay. Our demos are open to everyone.</p></div></div>
    <div class="b rv"><span class="mono gold">03</span><div><h3>You own it</h3><p>Your software and your data stay with you. Always.</p></div></div>
  </div>
  <div class="table">
    <div><span>Company</span><b>Virtelon Private Limited</b></div>
    <div><span>CIN</span><b>U63122BR2025PTC073368</b></div>
    <div><span>Started</span><b>2025, registered in India</b></div>
    <div><span>Founder</span><b>Shubham Raj</b></div>
    <div><span>We work with</span><b>Manufacturers, traders, shops, venues, clinics</b></div>
    <div><span>Contact</span><b>contact@virtelon.com · +91 92202 45244</b></div>
  </div>
</div></section>
<div class="man"><div class="wrap"><p><s>Per user fees.</s> <s>Monthly lock in.</s> <s>Developers who vanish.</s> <em>None of that here.</em></p></div></div>
<section><div class="wrap log">
  <div>
    ${kick('Build log', 'Public')}
    <h2 class="xl">We build <em>in the open.</em></h2>
    <p class="lead">"Building Virtelon from scratch" is our weekly series on Instagram. What we built, what we sold, what went wrong.</p>
    <div class="cta" style="margin-top:22px"><a class="pill o big" href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener">Watch on Instagram ↗</a></div>
  </div>
  <div class="entries">${LOG.map(([t, b, s]) => `<div class="e rv"><time class="mono">${t}</time><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
</div></section>
${endCta()}` });

pages.push({ path: '/start', file: 'start.html', crumb: 'Start a Project',
  title: 'Start a Software Project with Virtelon',
  desc: 'Tell Virtelon about the website, CRM, dashboard, AI automation or custom software you need. Share your brief and hear back within one business day.',
  body: `${pageHero('Start a project', 'Tell us what <em>you need.</em>', 'Three fields. One minute. We reply on WhatsApp, usually the same day, and send a free preview for your business before you pay anything.')}
<section style="padding-top:20px"><div class="wrap">
  ${form('start', true)}
  <p class="fine">We use your number only to reply to you.</p>
  <div class="three" style="margin-top:44px">
    <a class="b hot" href="${WA_MAIN}"><span class="mono">Fastest</span><div><h3>WhatsApp us</h3><p>+91 92202 45244</p></div></a>
    <a class="b" href="mailto:contact@virtelon.com"><span class="mono gold">Email</span><div><h3>contact@virtelon.com</h3><p>Reply within one business day.</p></div></a>
    <a class="b" href="/industries"><span class="mono gold">Just looking?</span><div><h3>Open the live demos</h3><p>Seven working apps. No login needed.</p></div></a>
  </div>
</div></section>` });

pages.push({ path: '/404', file: '404.html', crumb: 'Not found', noindex: true,
  title: 'Page not found | Virtelon',
  desc: 'Virtelon builds custom CRM, ERP dashboards, AI automation and business software for growing companies—replacing scattered Excel and WhatsApp workflows.',
  body: `${pageHero('Error 404', 'This page <em>does not exist.</em>', 'The link may be old. Here is where most people want to go.', `<a class="pill g big" href="/">Home</a><a class="pill o big" href="/industries">Live demos</a><a class="pill wa big" href="${WA_MAIN}">WhatsApp</a>`)}` });

/* ---------- write ---------- */
for (const p of pages) {
  const html = layout(p);
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) throw new Error(`${p.file}: H1 count ${h1}`);
  fs.writeFileSync(path.join(OUT, p.file), html);
}
// sitemap: bump lastmod only for the pages this build owns
const sm = path.join(OUT, 'sitemap.xml'); let x = fs.readFileSync(sm, 'utf8');
for (const p of pages) if (!p.noindex) x = x.replace(new RegExp(`(<loc>${(ORIGIN + (p.path === '/' ? '/' : p.path)).replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}</loc><lastmod>)[^<]+`), `$1${TODAY}`);
fs.writeFileSync(sm, x);
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# Virtelon

> Virtelon Private Limited (CIN U63122BR2025PTC073368) is an Indian software company founded in 2025. Its main product is OneView: custom business software that puts enquiries, orders, production, stock, dispatch and payments on one screen for owner-run businesses such as manufacturers, traders, retailers and venues. Virtelon also builds websites and runs digital marketing.

Contact: contact@virtelon.com · +91 92202 45244 · https://wa.me/919220245244

## Pages
- [Home](${ORIGIN}/): what Virtelon builds, with a playable OneView sample
- [OneView](${ORIGIN}/products): the product, its parts, the nine release plan and pricing approach
- [Live demos by industry](${ORIGIN}/industries): working demos for uniform factory, tape manufacturer, rice mill, supermart, import business, medical products maker and wedding venue
- [Work](${ORIGIN}/work): case studies and more working demos (sample data, demos are labelled)
- [Services](${ORIGIN}/solutions): business software, websites, digital marketing, AI and automation
- [About](${ORIGIN}/company): company facts and public build log
- [Start a Project](${ORIGIN}/start): project enquiry
- [Free Tools](${ORIGIN}/tools): WhatsApp link and QR generator, missed-lead cost calculator
`);
console.log('built', pages.map(p => p.file).join(', '), '| css', CSS, '| js', JS);
