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
const NAV = [['/solutions', 'Services'], ['/work', 'Work'], ['/products', 'OneView'], ['/industries', 'Live demos'], ['/company', 'About'], ['/tools', 'Free tools']];
const DEMOS = [
  { id: 'uniform', n: '01', name: 'Uniform factory', tag: 'Garments and school uniforms', url: 'https://essay-oneview-sample.vercel.app', img: 'uniform',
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
  { id: 'venue', n: '07', name: 'Wedding venue', tag: 'Banquets, hotels and resorts', url: 'https://virtelon-venue-os.vercel.app', img: 'venue',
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
  ['What exactly does Virtelon make?', 'Four things for business owners. Software that runs your business from one app (we call it OneView), websites, ads and marketing, and reels and content. Most owners start with one and add the rest later.'],
  ['Is the software ready made or made for me?', 'Made for you. We start from a working base for your industry, then change it to match how your business already runs. You can open that base today on the live demos page.'],
  ['How do you charge?', 'Software is a one time price with no per user fee, so you can add your whole team. Marketing and content are a simple monthly plan. Message us on WhatsApp with your business type and we will share a clear quote.'],
  ['Who owns the software and the data?', 'You do. The code and the database stay in your own account. If you ever stop working with us, everything stays with you.'],
  ['Will it work with Tally or Busy?', 'Yes, by export. OneView gives you files that your accountant can bring into Tally or Busy. We tell you clearly what is possible before you pay.'],
  ['How long does software take?', 'We build in parts. The first part usually reaches your team in a few weeks, and you start using it while we build the next one.'],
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
<meta property="og:image:alt" content="Virtelon. More customers. Less chaos.">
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
    <div><b>Virtelon</b>Growth partner for Indian businesses. Software, websites, ads and content from one team. Built in India.</div>
    <div><b>Explore</b><a href="/solutions">Services</a><a href="/work">Work</a><a href="/products">OneView</a><a href="/industries">Live demos</a></div>
    <div><b>Company</b><a href="/company">About</a><a href="/tools">Free tools</a><a href="/whatsapp-tool">WhatsApp link maker</a><a href="/roi-calculator">Missed lead calculator</a></div>
    <div><b>Contact</b><a href="${WA_MAIN}">WhatsApp +91 92202 45244</a><a href="mailto:contact@virtelon.com">contact@virtelon.com</a><a href="https://www.instagram.com/virtelon.pvt.ltd/" rel="noopener">Instagram</a><a href="/start">Start a project</a></div>
  </div>
  <div class="legal">© 2026 Virtelon Private Limited · CIN U63122BR2025PTC073368</div>
</div></footer>
<div class="dock"><a class="pill o" href="/work">Our work</a><a class="pill wa" href="${WA_MAIN}">WhatsApp</a></div>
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
  <select name="business" aria-label="Business type"><option>Manufacturing</option><option>Trading or distribution</option><option>Retail or supermart</option><option>Venue, hotel or restaurant</option><option>Clinic or healthcare</option><option>I need a website</option><option>I need marketing or ads</option><option>Other</option></select>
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

const SERVICES = [
  ['01', 'Software', 'One app for your orders, stock, staff and payments. Made for your business. We call it OneView.', '15+ working apps you can open today', '/solutions#software'],
  ['02', 'Websites', 'Fast, good looking websites that send every enquiry straight to your WhatsApp.', 'You are on one right now', '/solutions#websites'],
  ['03', 'Ads and marketing', 'Meta ads, Google profile and monthly marketing that bring enquiries, not just likes.', 'Enquiries land on your WhatsApp', '/solutions#marketing'],
  ['04', 'Reels and content', 'We come to your place, shoot, edit and post. You just show up.', 'We post our own series every week', '/solutions#content'],
  ['05', 'Free audit', 'Send us your Instagram page. Get a PDF of what to fix first. No charge.', 'Free, on WhatsApp', wa('Hi Virtelon, I want a free social media audit of my business')]
];
const svcRows = `<div class="svcs">${SERVICES.map(([n, t, p, proof, h]) => `<a class="svc rv" href="${h}"><span class="mono n">${n}</span><h3>${t}</h3><p>${p}</p><span class="mono proof">${proof}</span><i aria-hidden="true">→</i></a>`).join('')}</div>`;
const homeBento = `<div class="bento">
  <div class="b hot w3 rv"><span class="huge">1</span><div><h3>team for everything.</h3><p>Your software, website, ads and content talk to each other, because the same people make them.</p></div></div>
  <div class="b w3 rv"><span class="mono gold">You own it</span><div><h3>Your software. Your data.</h3><p>It stays in your own account. If you leave us, it stays with you.</p></div></div>
  <div class="b rv"><span class="mono gold">WhatsApp first</span><div><h3>Enquiries on your phone</h3><p>Every ad, website button and form ends on your WhatsApp.</p></div></div>
  <div class="b rv"><span class="mono gold">In writing</span><div><h3>No surprises</h3><p>What you get and what you pay are written down before we start.</p></div></div>
  <div class="b rv"><span class="mono gold">Honest</span><div><h3>We say what won't work</h3><p>If you don't need something, we tell you and save you the money.</p></div></div>
</div>`;

pages.push({ path: '/', file: 'index.html', crumb: 'Home',
  title: 'Custom Software, CRM & AI Automation Company | Virtelon',
  desc: 'Virtelon builds custom CRM, ERP dashboards, AI automation and business software for growing companies—replacing scattered Excel and WhatsApp workflows.',
  graph: [faqLd(FAQ)],
  body: `<div class="hero"><div class="wrap">
  <div class="top mono"><span>Growth partner for Indian businesses</span><span>Software · Websites · Ads · Content</span><span class="gold">Since 2025</span></div>
  <h1>More customers.<br><em>Less chaos.</em></h1>
  <div class="sub">
    <p>We bring you customers with ads, reels and websites. Then we build the software that handles them. <b>One team for all of it.</b></p>
    <div class="cta"><a class="pill g big" href="#services">See what we do ↓</a><a class="pill o big" href="/work">See real work</a></div>
  </div>
</div></div>

<div class="mq" aria-hidden="true"><div>${'<span>Software</span><em>✳</em><span>Websites</span><em>✳</em><span>Meta ads</span><em>✳</em><span>Reels</span><em>✳</em><span>Google profile</span><em>✳</em><span>WhatsApp automation</span><em>✳</em><span>Free audits</span><em>✳</em>'.repeat(2)}</div></div>

<section id="services"><div class="wrap">
  ${kick('01 · What we do', 'Pick one or take all')}
  <h2 class="xl">Everything your business needs <em>to grow.</em></h2>
  ${svcRows}
</div></section>

<section class="out" id="proof"><div class="wrap">
  ${kick('02 · Real work', 'No fake numbers')}
  <h2 class="xl">Real businesses. <em>Real work.</em></h2>
  <p class="lead">We do not invent results or client names. Here is what we are actually doing right now.</p>
  <div class="cases">
    <a class="case rv" href="/work"><span class="mono">Software · Uniform maker, Delhi NCR</span><b>142</b><h3>features, agreed in writing, delivered in 9 parts.</h3><p>Their team moved off Excel and uses the first part every day.</p><i>Read the story →</i></a>
    <a class="case rv" href="/work#venue"><span class="mono">Software + marketing · Wedding venue, Bihar</span><b>3</b><h3>jobs for one venue: bookings, billing and marketing.</h3><p>Reels shot at the venue bring enquiries. The software makes sure no date is promised twice.</p><i>See how →</i></a>
    <a class="case rv" href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener"><span class="mono">Content · Our own series</span><b>14</b><h3>episodes of "Building Virtelon from scratch".</h3><p>We make content for ourselves first. What works there, we use for you.</p><i>Watch on Instagram ↗</i></a>
  </div>
</div></section>

<div class="play" id="play"><div class="wrap">
  ${kick('03 · Our own product', 'OneView')}
  <div class="play-head">
    <div><h2>Meet OneView. Run your <span class="sw gold" id="sw">factory</span> from one screen.</h2><p>Don't read about it. Pick a business and tap "Next" on a card.</p></div>
    <div class="chips" id="chips" role="group" aria-label="Choose a business"></div>
  </div>
  <div class="app">
    <div class="app-bar mono"><i></i><i></i><i></i><span id="app-title">oneview / factory</span><span class="live">● sample data</span></div>
    <div class="kpis" id="kpis"></div>
    <div class="board" id="board"></div>
    <div class="app-foot"><span class="toast mono" id="toast" aria-live="polite">Tap "Next" on any card to move it forward</span><a class="pill o" id="full" href="/industries" target="_blank" rel="noopener">Open the full demo ↗</a></div>
  </div>
  <div class="cta" style="margin-top:22px"><a class="pill g big" href="/industries">See all 7 live demos</a><a class="pill o big" href="/products">What is OneView?</a></div>
</div></div>

<section id="marketing"><div class="wrap">
  ${kick('04 · Marketing and content', 'Shot at your place')}
  <h2 class="xl">We don't sell likes. <em>We bring enquiries.</em></h2>
  <p class="lead">Most of our own clients found us through our ads and reels. We run the same playbook for you, and every enquiry lands on your WhatsApp.</p>
  <div class="bento">
    <div class="b w3 rv"><span class="mono gold">Reels and posts</span><div><h3>We shoot. You show up.</h3><p>Our team comes to your shop, factory or venue, shoots, edits and posts every month.</p></div></div>
    <div class="b w3 rv"><span class="mono gold">Meta ads</span><div><h3>Ads that open WhatsApp</h3><p>People tap the ad and start a chat with you. No long forms, no lost leads.</p></div></div>
    <div class="b w3 rv"><span class="mono gold">Google</span><div><h3>Found in your city</h3><p>Google Business Profile and a fast website, so people searching nearby find you first.</p></div></div>
    <a class="b hot w3 rv" href="${wa('Hi Virtelon, I want a free social media audit of my business')}"><span class="mono">Free</span><div><h3>Get your page audited →</h3><p>Send your Instagram or Facebook page. We send back a PDF: what works, what doesn't, what to fix first.</p></div></a>
  </div>
</div></section>

<div class="man"><div class="wrap"><p><s>Likes without leads.</s> <s>Per user fees.</s> <s>Agencies that vanish.</s> <em>None of that here.</em></p></div></div>

<section><div class="wrap">
  ${kick('05 · Why owners choose us', 'Simple promises')}
  <h2 class="xl">Big agency work. <em>Founder on the call.</em></h2>
  ${homeBento}
</div></section>

<section style="border-top:1px solid var(--edge)"><div class="wrap log">
  <div>
    ${kick('06 · Our story', 'Public, every week')}
    <h2 class="xl">Building Virtelon <em>from scratch.</em></h2>
    <p class="lead">We started from zero in 2025. Every week our founder Shubham posts what we built, what we sold and what went wrong. <b>No filter.</b></p>
    <div class="cta" style="margin-top:22px"><a class="pill o big" href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener">Watch on Instagram ↗</a></div>
  </div>
  <div class="entries">${LOG.map(([t, b, s]) => `<div class="e rv"><time class="mono">${t}</time><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  ${kick('07 · How it works', '4 steps')}
  <h2 class="lg">From first call to real work.</h2>
  ${steps}
</div></section>

<section style="padding-top:0"><div class="wrap">
  ${kick('08 · Questions', 'Straight answers')}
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
  body: `${pageHero('Our work', 'Real businesses. <em>Real work.</em>', 'We do not invent numbers or fake client names. Where a client has not agreed to be named, we say what kind of business it is and show you the work.')}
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
<section id="venue"><div class="wrap">
  ${kick('Case study 02', 'Bihar · wedding venue')}
  <h2 class="xl">One venue. <em>Software and marketing together.</em></h2>
  <p class="lead">For a wedding venue we run both sides: an enquiry and booking system so no date is promised twice, a billing app for the front desk, and monthly digital marketing with reels and posts shot at the venue. <b>New enquiries land on WhatsApp and go straight into the system.</b></p>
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
  body: `${pageHero('Our services', 'Five ways we <em>help you grow.</em>', 'Marketing and content to bring customers. A website to show your work. Software to run the business. And automation so nothing is missed. <b>Take one, or take all.</b>')}
<div class="wrap">
<div class="jump"><a class="chip" href="#software">Software</a><a class="chip" href="#websites">Websites</a><a class="chip" href="#marketing">Ads and marketing</a><a class="chip" href="#content">Reels and content</a><a class="chip" href="#ai">Automation</a></div>
<div class="ind" id="software"><div><span class="mono gold">01 · Software</span><h2>Business software</h2><p class="pain">One app made for how you work. Orders, stock, staff and payments on your phone. This is OneView.</p>
  <ul><li>Enquiries, quotations and orders</li><li>Production, stock and dispatch</li><li>Payments, dues and reports on your phone</li><li>One time price, no per user fee</li></ul>
  <div class="cta"><a class="pill g big" href="/products">See OneView</a><a class="pill o big" href="/industries">Open live demos</a></div></div>
  <a class="frame rv" href="/industries"><img src="/assets/demos/tape.webp" alt="OneView owner dashboard with sample data" width="1200" height="702" loading="lazy"></a></div>
<div class="ind" id="websites"><div><span class="mono gold">02 · Websites</span><h2>Websites</h2><p class="pain">A fast, clean website that makes you look as good online as you are in person.</p>
  <ul><li>Made for phones first</li><li>Every button sends the enquiry to your WhatsApp</li><li>Shows up on Google for your city and your work</li><li>Online ordering or booking if you need it</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I need a website for my business')}">Ask about a website</a></div></div>
  <div class="b hot rv"><span class="mono">Proof</span><div><h3>You are looking at one.</h3><p>Fast, simple to read, and every page ends on WhatsApp. We built this site ourselves.</p></div></div></div>
<div class="ind" id="marketing"><div><span class="mono gold">03 · Ads and marketing</span><h2>Ads and marketing</h2><p class="pain">We bring new customers to your business, not just likes.</p>
  <ul><li>Meta ads that open a WhatsApp chat with you</li><li>Google Business Profile managed every week</li><li>A simple monthly plan, with a report you can read</li><li>A free audit of your pages before you start</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I want a free social media audit of my business')}">Get a free audit</a></div></div>
  <div class="b rv"><span class="mono gold">Proof</span><div><h3>We run our own ads every week.</h3><p>Most of our own clients found us through them. You get the same playbook.</p></div></div></div>
<div class="ind" id="content"><div><span class="mono gold">04 · Reels and content</span><h2>Reels and content</h2><p class="pain">People buy from faces they have seen. We put your business on their phone.</p>
  <ul><li>Our team comes to your place and shoots</li><li>Reels, posts and stories edited and posted for you</li><li>Your story, your products and your customers</li><li>A plan for the month, so you are never "posting late"</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I want reels and content for my business')}">Ask about content</a><a class="pill o big" href="https://www.instagram.com/virtelon.pvt.ltd/" target="_blank" rel="noopener">See our reels ↗</a></div></div>
  <div class="b rv"><span class="mono gold">Proof</span><div><h3>14 episodes of our own series.</h3><p>"Building Virtelon from scratch" goes out on Instagram. We also shoot every month for a wedding venue in Bihar.</p></div></div></div>
<div class="ind" id="ai"><div><span class="mono gold">05 · Automation</span><h2>AI and automation</h2><p class="pain">Small helpers that work all day, so your team does not have to remember everything.</p>
  <ul><li>Instant replies to WhatsApp enquiries</li><li>Payment and follow up reminders sent by themselves</li><li>Daily report to the owner on WhatsApp</li><li>Chat assistant trained on your business</li></ul>
  <div class="cta"><a class="pill wa big" href="${wa('Hi Virtelon, I want to automate WhatsApp replies and reminders')}">Ask about automation</a></div></div>
  <div class="b rv"><span class="mono gold">Honest note</span><div><h3>We use AI where it helps.</h3><p>If a simple reminder does the job, we will tell you that and save you money.</p></div></div></div>
</div>
<section><div class="wrap">${kick('How it works', '4 steps')}<h2 class="lg">From first call to real work.</h2>${steps}</div></section>
${endCta('Not sure which one you need? Tell us your problem in one line.')}` });

pages.push({ path: '/company', file: 'company.html', crumb: 'About',
  title: 'About Virtelon | Software & AI Company in India',
  desc: 'Meet Virtelon, a founder-led software and AI company in India building practical CRM, automation, dashboards and digital products for growing businesses.',
  body: `${pageHero('About us', 'Small team. <em>Serious work.</em>', 'Virtelon is a founder-led company from India. We build software, websites, ads and content for owner-run businesses. We started in 2025 because too much agency work is overpriced, overpromised and never finished.')}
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
    <div><span>We do</span><b>Software, websites, ads and marketing, reels and content</b></div>
    <div><span>We work with</span><b>Manufacturers, traders, shops, venues, clinics</b></div>
    <div><span>Contact</span><b>contact@virtelon.com · +91 92202 45244</b></div>
  </div>
</div></section>
<div class="man"><div class="wrap"><p><s>Per user fees.</s> <s>Monthly lock in.</s> <s>Developers who vanish.</s> <em>None of that here.</em></p></div></div>
<section><div class="wrap log">
  <div>
    ${kick('Build log', 'Public')}
    <h2 class="xl">We build <em>in the open.</em></h2>
    <p class="lead">"Building Virtelon from scratch" is our weekly series on Instagram. What we built, what we sold, what went wrong. 14 episodes so far.</p>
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
