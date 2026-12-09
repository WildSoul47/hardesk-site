// 站点常量：品牌、地址、导航。
// 文案的事实来源是仓库 README、GLOSSARY.md 与 workflows/SCHEMA.md——产品变了先改那边，再同步这里。
export const SITE = {
  name: 'hardesk',
  // 正式域名：canonical、sitemap、结构化数据、OG 图都从这里拼
  origin: 'https://hardesk.com',
  // 标语：与 README 首句一致
  tagline: 'Give every issue a legion that actually ships.',
  // 定位句（GEO 钉死句）：首页 lede、meta description、llms.txt 共用
  definition:
    'hardesk is an open-source, self-hosted agent execution engine — tasks go in on the built-in board, and a gated agent legion plans, builds, reviews, and merges real git work.',
  license: 'AGPL-3.0',
} as const;

export const GITHUB = {
  repo: 'https://github.com/WildSoul47/hardesk',
  issues: 'https://github.com/WildSoul47/hardesk/issues',
  releases: 'https://github.com/WildSoul47/hardesk/releases',
  license: 'https://github.com/WildSoul47/hardesk/blob/master/LICENSE',
} as const;

export const NAV = [
  { href: '/features/', label: 'Features' },
  { href: '/docs/', label: 'Docs' },
  { href: '/compare/', label: 'Compare' },
  { href: '/blog/', label: 'Blog' },
];

export const DOCS_NAV = [
  { href: '/docs/', label: 'Quickstart' },
  { href: '/docs/concepts/', label: 'Concepts' },
  { href: '/docs/self-host/', label: 'Self-hosting' },
  { href: '/docs/architecture/', label: 'Architecture' },
  { href: '/docs/faq/', label: 'FAQ' },
];
