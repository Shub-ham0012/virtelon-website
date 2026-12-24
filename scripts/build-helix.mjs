// Home page in the "helix" design. Rewrites only hostinger-dist/index.html (run: npm run build:home).
// Do not chain it after build-hostinger.mjs: that script recreates hostinger-dist and would drop assets/helix.
// Source: helix/home.src.html (page) + helix/demos.json (every live demo, grouped by industry).
// SEO head (title, description, canonical, Open Graph, JSON-LD) is carried over from the page build-hostinger wrote,
// so the home URL keeps exactly the tags it had.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'hostinger-dist', 'index.html');
const must = (ok, msg) => { if (!ok) { console.error('build-helix: ' + msg); process.exit(1); } };

const old = fs.readFileSync(OUT, 'utf8');
let page = fs.readFileSync(path.join(ROOT, 'helix', 'home.src.html'), 'utf8');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'helix', 'demos.json'), 'utf8'));

let head;
if (old.includes('<!--helix-seo-->')) head = old.slice(old.indexOf('<!--helix-seo-->'), old.indexOf('<!--/helix-seo-->') + 17);
else {
  const a = old.indexOf('<meta name="robots"'), b = old.indexOf('<style>');
  must(a > 0 && b > a, 'could not find the SEO head in the existing index.html');
  head = '<!--helix-seo-->\n' + old.slice(a, b).split('\n').filter(l => !l.includes('rel="preload"')).join('\n').trim() + '\n<!--/helix-seo-->';
}
must(head.includes('<title>') && head.includes('rel="canonical"') && head.includes('application/ld+json'), 'SEO head is incomplete');

for (const d of data.demos) {
  must(d.g in data.groups && d.t && d.u && /^https:\/\//.test(d.u), 'bad demo entry: ' + JSON.stringify(d));
  if (d.shot) for (const dir of ['shots', 'thumbs']) must(fs.existsSync(path.join(ROOT, 'hostinger-dist/assets/helix', dir, d.shot + '.webp')), 'missing screenshot: ' + dir + '/' + d.shot);
}
must(page.includes('<!--SEO_HEAD-->') && page.includes('/*__DEMOS__*/{ groups: {}, demos: [] }'), 'placeholders missing in helix/home.src.html');
page = page.replace('<!--SEO_HEAD-->', () => head)
  .replace('/*__DEMOS__*/{ groups: {}, demos: [] }', () => JSON.stringify(data).replace(/</g, '\\u003c'));
fs.writeFileSync(OUT, page);
console.log(`build-helix: home written, ${data.demos.length} demos, ${data.demos.filter(d => d.feat).length} on the spiral`);
