// 构建脚本：React 组件 → renderToStaticMarkup → 每页完整静态 HTML（SSG 等效）
// 选型依据（ai-coding-preference 准绳）：全链死板模式（React 模板 + 零客户端运行时），
// 语料最厚、产物纯静态 HTML（GEO/SEO 爬虫拿全文）、无路由无水合。
// ROUTES 是站点地图的单一真相：页面、sitemap、canonical、结构化数据都从它出。
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement, type ReactNode } from 'react';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { SITE, GITHUB } from '../src/consts';
import { FAQ_ITEMS } from '../src/pages/docs/Faq';
import NotFound from '../src/pages/NotFound';
import Index from '../src/pages/Index';
import Features from '../src/pages/Features';
import Compare from '../src/pages/Compare';
import BlogIndex from '../src/pages/BlogIndex';
import DogfoodNight from '../src/pages/DogfoodNight';
import DocsIndex from '../src/pages/docs/Index';
import DocsConcepts from '../src/pages/docs/Concepts';
import DocsSelfHost from '../src/pages/docs/SelfHost';
import DocsArchitecture from '../src/pages/docs/Architecture';
import DocsFaq from '../src/pages/docs/Faq';

type Kind = 'home' | 'page' | 'docs' | 'article';

interface Route {
  path: string; // 站内路径（带尾斜杠，即 canonical）
  out: string; // dist 相对目录（落 index.html）
  title: string; // <title> 主体（首页之外自动追加「 — hardesk」）
  desc: string; // meta description / og:description
  updated: string; // 内容最后对照产品核对的日期 → sitemap lastmod
  kind: Kind;
  lang?: 'zh-CN';
  alternate?: string;
  section?: string; // 文档页在侧栏里的名字（面包屑用）
  published?: string; // 文章发布日期
  el: ReactNode;
}

// 全站内容对照公开仓核对的日期
const CHECKED = '2026-12-09';
const OG_ALT = 'hardesk — an open-source, self-hosted agent execution engine';

const ROUTES: Route[] = [
  {
    path: '/',
    out: '.',
    alternate: '/zh-cn/',
    kind: 'home',
    title: `${SITE.name} — ${SITE.tagline}`,
    desc: SITE.definition,
    updated: CHECKED,
    el: createElement(Index),
  },
  {
    path: '/features/',
    out: 'features',
    alternate: '/zh-cn/features/',
    kind: 'page',
    title: 'Features',
    desc: 'What the hardesk alpha does today: workflow files, agent, script and human nodes, a worktree per task, quality gates, cost telemetry per station and model, and local accounts.',
    updated: CHECKED,
    el: createElement(Features),
  },
  {
    path: '/zh-cn/',
    out: 'zh-cn',
    lang: 'zh-CN',
    alternate: '/',
    kind: 'home',
    title: 'hardesk — 开源 AI Agent 执行引擎',
    desc: '在自己的 Git 仓库里编排 AI Agent，从看板接收任务，经规划、实现、评审和人工审批交付。',
    updated: CHECKED,
    el: createElement(Index, { locale: 'zh-CN' }),
  },
  {
    path: '/zh-cn/features/',
    out: 'zh-cn/features',
    lang: 'zh-CN',
    alternate: '/features/',
    kind: 'page',
    title: '产品功能',
    desc: '了解 Hardesk 的流程画布、任务看板、质量闸和人工签字。',
    updated: CHECKED,
    el: createElement(Features, { locale: 'zh-CN' }),
  },
  {
    path: '/compare/',
    out: 'compare',
    kind: 'page',
    title: 'Compare',
    desc: 'hardesk against workflow automation, multi-agent frameworks and coding agents: an honest matrix, including where the others win.',
    updated: CHECKED,
    el: createElement(Compare),
  },
  {
    path: '/blog/',
    out: 'blog',
    kind: 'page',
    title: 'Blog',
    desc: 'Notes from inside the engine room: how hardesk is built, including the nights it broke.',
    updated: CHECKED,
    el: createElement(BlogIndex),
  },
  {
    path: '/blog/dogfood-night/',
    out: 'blog/dogfood-night',
    kind: 'article',
    title: 'We let our agent pipeline fix itself — six bugs in one night',
    desc: 'Six bugs found in one dogfood run — a frozen heartbeat, a zombie harness, a parser reading the wrong event shape — and two implementer agents that independently fixed one of them.',
    published: '2026-11-13',
    updated: '2026-11-13',
    el: createElement(DogfoodNight),
  },
  {
    path: '/docs/',
    out: 'docs',
    kind: 'docs',
    section: 'Quickstart',
    title: 'Docs — Quickstart',
    desc: 'From a clone of hardesk to a task completed by an agent: Docker Compose, a model key, and the hello workflow.',
    updated: CHECKED,
    el: createElement(DocsIndex),
  },
  {
    path: '/docs/concepts/',
    out: 'docs/concepts',
    kind: 'docs',
    section: 'Concepts',
    title: 'Docs — Concepts',
    desc: 'How a task moves through hardesk: workflow files, agent, script and human nodes, typed outlets, delivery and artifacts, the return limit, and the nine reasons a task stops and waits.',
    updated: CHECKED,
    el: createElement(DocsConcepts),
  },
  {
    path: '/docs/self-host/',
    out: 'docs/self-host',
    kind: 'docs',
    section: 'Self-hosting',
    title: 'Docs — Self-hosting',
    desc: 'The Docker Compose deployment: two containers, three named volumes, one port on localhost, plus logs, restarts and upgrades.',
    updated: CHECKED,
    el: createElement(DocsSelfHost),
  },
  {
    path: '/docs/architecture/',
    out: 'docs/architecture',
    kind: 'docs',
    section: 'Architecture',
    title: 'Docs — Architecture',
    desc: 'One TypeScript codebase: the engine, the workbench, workflow files, and what gets written down along the way.',
    updated: CHECKED,
    el: createElement(DocsArchitecture),
  },
  {
    path: '/docs/faq/',
    out: 'docs/faq',
    kind: 'docs',
    section: 'FAQ',
    title: 'Docs — FAQ',
    desc: 'Trackers, model providers, agent runtimes, safety, cost, maturity, and what is still experimental in the hardesk alpha.',
    updated: CHECKED,
    el: createElement(DocsFaq),
  },
];

const ORG_ID = `${SITE.origin}/#organization`;
const SITE_ID = `${SITE.origin}/#website`;

// 结构化数据：标记只描述页面上看得见的内容（FAQ 的问答与正文同源）
function jsonld(r: Route): string {
  const url = SITE.origin + r.path;
  const graph: object[] = [
    { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.origin, sameAs: [GITHUB.repo] },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      name: SITE.name,
      url: SITE.origin,
      description: SITE.definition,
      publisher: { '@id': ORG_ID },
      license: GITHUB.license,
    },
  ];
  if (r.kind === 'home') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${SITE.origin}/#software`,
      name: SITE.name,
      url: SITE.origin,
      description: SITE.definition,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      softwareHelp: `${SITE.origin}/docs/`,
      license: GITHUB.license,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
    });
  }
  if (r.kind === 'article' || r.kind === 'docs') {
    graph.push({
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: r.title,
      description: r.desc,
      url,
      mainEntityOfPage: url,
      dateModified: r.updated,
      ...(r.published ? { datePublished: r.published } : {}),
      articleSection: r.kind === 'docs' ? 'Documentation' : 'Engineering notes',
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      isPartOf: { '@id': SITE_ID },
    });
  }
  if (r.kind === 'docs' && r.path !== '/docs/' && r.section) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Docs', item: `${SITE.origin}/docs/` },
        { '@type': 'ListItem', position: 2, name: r.section, item: url },
      ],
    });
  }
  if (r.path === '/docs/faq/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  // 「<」转义，防止内容里出现 </script> 提前闭合
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// 写进属性前转义（标题与描述里有引号和破折号）
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function document(opts: { title: string; body: string; head: string; lang?: Route['lang'] }): string {
  return `<!doctype html>
<html lang="${opts.lang ?? 'en'}" data-zcode-design>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#ffffff" />
<title>${esc(opts.title)}</title>
${opts.head}
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=${ICON_VERSION}" />
<link rel="icon" href="/favicon.ico?v=${ICON_VERSION}" sizes="16x16 32x32 48x48" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${ICON_VERSION}" />
<link rel="stylesheet" href="/assets/site.css?v=${CSS_HASH}" />
</head>
<body>
<a class="skip-link" href="#main">${opts.lang ? '跳到正文' : 'Skip to content'}</a>
${opts.body}
</body>
</html>
`;
}

function shell(r: Route): string {
  const url = SITE.origin + r.path;
  const title = r.kind === 'home' ? r.title : `${r.title} — ${SITE.name}`;
  const ogType = r.kind === 'article' ? 'article' : 'website';
  const head = `<meta name="description" content="${esc(r.desc)}" />
<link rel="canonical" href="${esc(url)}" />
${r.alternate ? `<link rel="alternate" hreflang="${r.lang ?? 'en'}" href="${url}" />
<link rel="alternate" hreflang="${r.lang ? 'en' : 'zh-CN'}" href="${SITE.origin}${r.alternate}" />` : ''}
<meta property="og:type" content="${ogType}" />
<meta property="og:site_name" content="${SITE.name}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(r.desc)}" />
<meta property="og:url" content="${esc(url)}" />
<meta property="og:image" content="${SITE.origin}/og.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(OG_ALT)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(r.desc)}" />
<meta name="twitter:image" content="${SITE.origin}/og.png" />
<script type="application/ld+json">${jsonld(r)}</script>`;
  return document({ title, head, lang: r.lang, body: renderToStaticMarkup(r.el) });
}

function notFoundShell(): string {
  const head = `<meta name="robots" content="noindex" />
<meta name="description" content="This page does not exist." />`;
  return document({ title: `Page not found — ${SITE.name}`, head, body: renderToStaticMarkup(createElement(NotFound)) });
}

function sitemap(): string {
  const rows = ROUTES.map((r) => `  <url><loc>${SITE.origin}${r.path}</loc><lastmod>${r.updated}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

const dist = path.resolve(import.meta.dirname, '../dist');
// 先清空：删掉的页面不能留在产物里
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(path.resolve(import.meta.dirname, '../public'), dist, { recursive: true });

// CSS 带内容哈希：内容一变，URL 就变，可以放心长缓存
const CSS_HASH = createHash('sha256').update(readFileSync(path.join(dist, 'assets/site.css'))).digest('hex').slice(0, 10);
// 图标版本号：浏览器对站点图标缓存极狠（不看 Cache-Control），换了图标就把它加一，逼浏览器重新取
const ICON_VERSION = '3';

for (const r of ROUTES) {
  const dir = path.join(dist, r.out);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), shell(r));
}
writeFileSync(path.join(dist, '404.html'), notFoundShell());
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap());
console.log(`built ${ROUTES.length} pages + 404 + sitemap → dist/`);
