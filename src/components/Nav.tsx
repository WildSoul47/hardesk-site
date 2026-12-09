import { NAV, GITHUB } from '../consts';

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="#1d5fbf" />
      <path d="M20 16v32M44 16v32M20 32h24" stroke="#fbfaf7" strokeWidth="6" strokeLinecap="round" />
      <circle cx="44" cy="16" r="5" fill="#131a24" />
    </svg>
  );
}

export default function Nav({ current }: { current?: string }) {
  const link = (n: { href: string; label: string }) => (
    <a
      key={n.href}
      href={n.href}
      aria-current={current === n.href ? 'page' : undefined}
      className={`font-mono text-[12.5px] uppercase tracking-[0.08em] ${current === n.href ? 'font-semibold text-accent-soft' : 'text-dim hover:text-ink'}`}
    >
      {n.label}
    </a>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base">
      <nav aria-label="Main" className="mx-auto flex h-[60px] max-w-[1080px] items-center gap-7 px-6">
        <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold tracking-wide text-ink hover:text-ink hover:no-underline">
          <Logo />
          hardesk
        </a>
        <div className="nav-links ml-2 hidden flex-wrap items-center gap-[22px] lg:flex">
          {NAV.map(link)}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <a href={GITHUB.repo} className="rounded border border-ink/25 bg-transparent px-4 py-2 font-mono text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:no-underline">
            GitHub
          </a>
          <a href="/docs/" className="hidden rounded bg-accent px-4 py-2 font-mono text-[13px] font-semibold text-white transition-colors hover:bg-accent-soft hover:no-underline sm:inline-flex">
            Get started
          </a>
          {/* 移动端菜单：原生 details，零 JS 也能用键盘开合 */}
          <details className="nav-menu lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded border border-ink/25 px-3 py-2 font-mono text-[13px] text-dim hover:border-ink [&::-webkit-details-marker]:hidden">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
              </svg>
              Menu
            </summary>
            <div className="nav-menu-panel">
              {NAV.map(link)}
              <a href="/docs/" className="font-mono text-[12.5px] uppercase tracking-[0.08em] text-dim hover:text-ink sm:hidden">
                Get started
              </a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
