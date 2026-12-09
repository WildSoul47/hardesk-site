import { Logo } from './Nav';
import { SITE, GITHUB } from '../consts';

const COLS: { t: string; links: [string, string][] }[] = [
  {
    t: 'Product',
    links: [
      ['Features', '/features/'],
      ['Compare', '/compare/'],
      ['Blog', '/blog/'],
    ],
  },
  {
    t: 'Documentation',
    links: [
      ['Quickstart', '/docs/'],
      ['Concepts', '/docs/concepts/'],
      ['Self-hosting', '/docs/self-host/'],
      ['Architecture', '/docs/architecture/'],
      ['FAQ', '/docs/faq/'],
    ],
  },
  {
    t: 'Project',
    links: [
      ['Source code', GITHUB.repo],
      ['Issues', GITHUB.issues],
      ['Releases', GITHUB.releases],
      [SITE.license, GITHUB.license],
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 border-t border-linesoft">
      <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-8 px-6 pb-10 pt-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-2.5 flex items-center gap-2.5 text-[17px] font-bold text-ink">
            <Logo size={20} />
            hardesk
          </div>
          <p className="max-w-[320px] text-[14px] leading-relaxed text-faint">{SITE.definition}</p>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="mb-2.5 text-[12.5px] font-bold text-dim">{c.t}</div>
            <ul className="list-none">
              {c.links.map(([label, href]) => (
                <li key={label} className="mb-[7px]">
                  <a href={href} className="text-[14px] text-faint hover:text-dim hover:no-underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-2 border-t border-linesoft px-6 pb-10 pt-5 text-[13px] text-faint">
        <span>© {year} hardesk. {SITE.license} open source.</span>
        <span>Self-hosted · local accounts · bring your own model keys</span>
      </div>
    </footer>
  );
}
