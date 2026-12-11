import { NAV, GITHUB } from '../consts';
import type { ReactNode } from 'react';

// 斜看的桌子（已认可的标志）：线条跟随文字色，桌面上的镂空取页面底色，浅色站只有一套。
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 40 V74"/><path d="M88 40 V74"/><path d="M50 58 V90"/></g>
      <polygon points="50,18 92,38 50,58 8,38" fill="currentColor"/>
      <path d="M30 38 L50 29 L70 38" fill="none" stroke="var(--color-base)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      <polygon points="30,34.75 36.5,38 30,41.25 23.5,38" fill="var(--color-base)"/>
      <polygon points="50,25.75 56.5,29 50,32.25 43.5,29" fill="var(--color-base)"/>
      <polygon points="70,34.75 76.5,38 70,41.25 63.5,38" fill="var(--color-base)"/>
    </svg>
  );
}

export type Locale = 'en' | 'zh-CN';

export function LanguageTabs({ locale, current }: { locale: Locale; current: 'home' | 'features' }) {
  const links = current === 'features'
    ? { en: '/features/', zh: '/zh-cn/features/' }
    : { en: '/', zh: '/zh-cn/' };
  return (
    <div aria-label={locale === 'zh-CN' ? '网站语言' : 'Site language'} role="group" className="locale-tabs">
      <a aria-current={locale === 'zh-CN' ? 'page' : undefined} href={links.zh} lang="zh-CN" hrefLang="zh-CN">中文</a>
      <a aria-current={locale === 'en' ? 'page' : undefined} href={links.en} lang="en" hrefLang="en">English</a>
    </div>
  );
}

export default function Nav({ current, locale = 'en' }: { current?: string; locale?: Locale }) {
  const home = locale === 'zh-CN' ? '/zh-cn/' : '/';
  const features = locale === 'zh-CN' ? '/zh-cn/features/' : '/features/';
  const labels: Record<string, string> = locale === 'zh-CN'
    ? { '/features/': '功能', '/docs/': '文档（英文）', '/compare/': '对比（英文）', '/blog/': '博客（英文）' }
    : Object.fromEntries(NAV.map((item) => [item.href, item.label]));
  const navLinks = NAV.map((item) => ({ ...item, href: item.href === '/features/' ? features : item.href, label: labels[item.href] ?? item.label }));
  const link = (n: { href: string; label: string }) => (
    <a key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}
      className={`text-[13px] uppercase tracking-[0.08em] ${current === n.href ? 'font-semibold text-accent-soft' : 'text-dim hover:text-ink'}`}>
      {n.label}
    </a>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base">
      <nav aria-label={locale === 'zh-CN' ? '主导航' : 'Main'} className="mx-auto flex min-h-[64px] max-w-[1180px] items-center gap-2 px-4 sm:gap-5 sm:px-6">
        <a href={home} className="flex shrink-0 items-center gap-2.5 font-mono text-[17px] font-bold tracking-wide text-ink hover:text-ink hover:no-underline">
          <Logo /> hardesk
        </a>
        <div className="nav-links ml-2 hidden flex-wrap items-center gap-[22px] lg:flex">{navLinks.map(link)}</div>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {(current === home || current === features) && <LanguageTabs locale={locale} current={current === features ? 'features' : 'home'} />}
          <a href={GITHUB.repo} className="hidden rounded border border-line bg-transparent px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:no-underline sm:inline-flex">GitHub</a>
          <a href="/docs/" className="hidden rounded bg-accent px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-accent-soft hover:no-underline sm:inline-flex">{locale === 'zh-CN' ? '快速开始（英文）' : 'Get started'}</a>
          <details className="nav-menu lg:hidden">
            <summary aria-label={locale === 'zh-CN' ? '菜单' : 'Menu'} className="flex cursor-pointer list-none items-center gap-1.5 rounded border border-line px-2.5 py-2 text-[13px] text-dim hover:border-ink [&::-webkit-details-marker]:hidden">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" /></svg>
              <span className="hidden min-[360px]:inline">{locale === 'zh-CN' ? '菜单' : 'Menu'}</span>
            </summary>
            <div className="nav-menu-panel">{navLinks.map(link)}<a href="/docs/">{locale === 'zh-CN' ? '快速开始（英文）' : 'Get started'}</a></div>
          </details>
        </div>
      </nav>
    </header>
  );
}
