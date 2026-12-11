import type { ReactNode } from 'react';
import Nav, { type Locale } from './Nav';
import Footer from './Footer';

// 页面壳：统一容器与版式（页面组件只填内容）
export default function Page({ current, locale = 'en', landing = false, children }: {
  current?: string;
  locale?: Locale;
  landing?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <Nav current={current} locale={locale} />
      <main id="main" className={landing ? 'landing-main' : 'mx-auto max-w-[1080px] px-6'}>
        {children}
      </main>
      <div className={landing ? 'landing-footer landing-container' : 'mx-auto max-w-[1080px] px-6'}>
        <Footer locale={locale} />
      </div>
    </>
  );
}

// 节标题：等宽眉题与正文标题
export function SectionHead({ eyebrow, title, sub, center }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-[680px] ${center ? 'mx-auto text-center' : ''}`}>
      <div className={`mb-3 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-dim ${center ? 'justify-center' : ''}`}>
        <span className="inline-block h-[9px] w-[9px] rounded-[2px] bg-accent" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="mb-3 text-[24px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[30px]">{title}</h2>
      {sub && <p className="text-[16px] leading-relaxed text-dim">{sub}</p>}
    </div>
  );
}

// 规格台账行（datasheet）：左=mono 键牌，右=描述——能力目录的诚实结构
export function SpecRow({ plate, children }: { plate: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-b border-line py-5 last:border-none sm:grid-cols-[220px_1fr] sm:gap-6">
      <div className="font-mono text-[12.5px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-ink">{plate}</div>
      <p className="text-[14.5px] leading-relaxed text-dim">{children}</p>
    </div>
  );
}

// 铭牌卡（对比/FAQ 等确需容器的场合；正文是块级容器，可放列表）
export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-line bg-card p-6">
      <h3 className="mb-2 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-ink">{title}</h3>
      <div className="text-[14.5px] leading-relaxed text-dim [&_ul]:ml-5 [&_ul]:list-disc [&_li]:mb-1.5">{children}</div>
    </div>
  );
}
