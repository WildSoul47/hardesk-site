import type { ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { DOCS_NAV } from '../consts';

// 文档壳：左侧栏导航 + 右侧正文
export default function DocsLayout({ current, title, lede, children }: { current: string; title: string; lede?: string; children: ReactNode }) {
  return (
    <>
      <Nav current="/docs/" />
      <main id="main" className="mx-auto grid max-w-[1080px] grid-cols-1 gap-0 px-6 pb-20 pt-11 lg:grid-cols-[220px_1fr] lg:gap-10">
        <nav aria-label="Documentation" className="hidden lg:sticky lg:top-[84px] lg:block lg:self-start">
          <div className="mb-2.5 text-xs font-bold uppercase tracking-widest text-faint">Documentation</div>
          {DOCS_NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={current === n.href ? 'page' : undefined}
              className={`mb-0.5 block border-l-2 px-3 py-1.5 font-mono text-[13px] ${current === n.href ? 'border-accent bg-card font-semibold text-ink' : 'border-transparent text-dim hover:bg-card hover:text-ink'}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <article className="max-w-[760px] min-w-0 [&_h1]:mb-2 [&_h1]:font-mono [&_h1]:text-[28px] [&_h1]:font-extrabold [&_h1]:tracking-tight [&_h2]:mt-9 [&_h2]:mb-3 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-5 [&_h2]:font-mono [&_h2]:text-[19px] [&_h2]:font-bold [&_h2:first-of-type]:mt-6 [&_h2:first-of-type]:border-none [&_h2:first-of-type]:pt-0 [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-mono [&_h3]:text-[14px] [&_h3]:font-bold [&_h3]:uppercase [&_h3]:tracking-[0.06em] [&_p]:mb-3.5 [&_p]:text-[15px] [&_p]:text-dim [&_ul]:mb-3.5 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:text-[15px] [&_ul]:text-dim [&_ol]:mb-3.5 [&_ol]:ml-5 [&_ol]:list-decimal [&_ol]:text-[15px] [&_ol]:text-dim [&_li]:mb-1.5 [&_li]:leading-relaxed [&_code]:rounded-[3px] [&_code]:border [&_code]:border-line [&_code]:bg-soft [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_strong]:text-ink [&_a]:text-accent-soft [&_table]:w-full [&_table]:border-collapse [&_table]:text-[14.5px] [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-[12.5px] [&_th]:uppercase [&_th]:tracking-[0.06em] [&_th]:text-ink [&_td]:border-b [&_td]:border-linesoft [&_td]:py-2 [&_td]:align-top [&_td]:pr-4">
          <h1>{title}</h1>
          {lede && <p className="mb-7 text-[16px] text-dim">{lede}</p>}
          {children}
        </article>
      </main>
      <div className="mx-auto max-w-[1080px] px-0">
        <Footer />
      </div>
    </>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 rounded-lg border border-warn/40 bg-soft px-4 py-3.5 text-sm leading-relaxed text-dim [&_b]:font-mono [&_b]:uppercase [&_b]:tracking-wide [&_b]:text-warn">
      {children}
    </div>
  );
}
