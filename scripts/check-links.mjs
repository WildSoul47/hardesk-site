// 构建产物的自检：内链、锚点、结构化数据、canonical、sitemap。
//   node scripts/check-links.mjs   → 有问题退出码 1（CI 与 pnpm verify 都跑它）
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const ORIGIN = 'https://www.hardesk.com';

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const decode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

// 站内路径 → dist 里的文件（目录 URL 取 index.html）
function fileFor(pathname) {
  const clean = path.posix.normalize(pathname).replace(/^\/+/, '').replace(/\/$/, '');
  if (clean && existsSync(path.join(dist, clean)) && statSync(path.join(dist, clean)).isFile()) return path.join(dist, clean);
  const idx = path.join(dist, clean, 'index.html');
  return existsSync(idx) ? idx : null;
}

const problems = [];
const pages = walk(dist).filter((f) => f.endsWith('.html'));
let internal = 0;
const external = new Set();

for (const file of pages) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  const html = readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = decode(m[1]);
    if (/^(https?:|mailto:|data:)/.test(url) || url.startsWith('//')) {
      if (url.startsWith('http')) external.add(url);
      continue;
    }
    internal++;
    const [pathname, hash] = url.split('#');
    const target = pathname ? fileFor(pathname.split('?')[0]) : file;
    if (!target) {
      problems.push(`${rel}: dead link ${url}`);
      continue;
    }
    if (hash && target.endsWith('.html') && !idsOf(readFileSync(target, 'utf8')).has(decodeURIComponent(hash))) {
      problems.push(`${rel}: no anchor for ${url}`);
    }
  }

  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${rel}: expected exactly one <h1>`);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (is404) {
    if (canonical) problems.push(`${rel}: the 404 page must not have a canonical`);
  } else {
    const route = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    if (canonical !== ORIGIN + decodeURIComponent(route)) problems.push(`${rel}: canonical is ${canonical}, expected ${ORIGIN + route}`);
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      problems.push(`${rel}: JSON-LD does not parse (${e.message})`);
    }
  }
}

const sitemap = readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  if (!loc.startsWith(ORIGIN)) problems.push(`sitemap: ${loc} is not on ${ORIGIN}`);
  else if (!fileFor(new URL(loc).pathname)) problems.push(`sitemap: ${loc} has no page`);
}

// 页面<head>里引用、但不走 href/src 的文件
for (const required of ['og.png', 'robots.txt', 'llms.txt', 'favicon.svg', '_headers']) {
  if (!existsSync(path.join(dist, required))) problems.push(`missing ${required} in dist`);
}

console.log(`checked ${pages.length} pages, ${internal} internal links, ${external.size} external links (not fetched), ${locs.length} sitemap entries`);
for (const p of problems) console.error(`  ✗ ${p}`);
if (problems.length) process.exit(1);
console.log('links, anchors, JSON-LD, canonical and sitemap: ok');
