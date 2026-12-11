import { Logo, type Locale } from './Nav';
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

const ZH_COLS: typeof COLS = [
  { t: '产品', links: [['功能', '/zh-cn/features/'], ['对比（英文）', '/compare/'], ['博客（英文）', '/blog/']] },
  { t: '文档（英文）', links: [['快速开始', '/docs/'], ['核心概念', '/docs/concepts/'], ['自行托管', '/docs/self-host/'], ['架构', '/docs/architecture/'], ['常见问题', '/docs/faq/']] },
  { t: '项目', links: [['源代码', GITHUB.repo], ['问题反馈', GITHUB.issues], ['版本发布', GITHUB.releases], [SITE.license, GITHUB.license]] },
];

export default function Footer({ locale = 'en' }: { locale?: Locale }) {
  const zh = locale === 'zh-CN';
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 border-t border-linesoft">
      <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-8 px-6 pb-10 pt-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-2.5 flex items-center gap-2.5 text-[17px] font-bold text-ink">
            <Logo size={20} />
            hardesk
          </div>
          <p className="max-w-[320px] text-[14px] leading-relaxed text-faint">{zh ? '开源、自托管的 AI Agent 执行引擎。在同一个工作台里组织流程、跟踪任务、把关交付。' : SITE.definition}</p>
        </div>
        {(zh ? ZH_COLS : COLS).map((c) => (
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
        <span>© {year} hardesk. {SITE.license} {zh ? '开源' : 'open source.'}</span>
        <span>{zh ? '自行托管 · 本地账户 · 使用自己的模型密钥' : 'Self-hosted · local accounts · bring your own model keys'}</span>
      </div>
    </footer>
  );
}
