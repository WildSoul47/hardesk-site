import Page from '../components/Page';
import { GITHUB } from '../consts';

const POSTS = [
  {
    href: '/blog/dogfood-night/',
    date: '2026-11-13',
    tag: 'engineering',
    title: 'We let our agent pipeline fix itself — six bugs in one night',
    blurb:
      'Frozen heartbeats, zombie harnesses, a JSON parser that read the wrong event shape — and two implementer agents that independently healed the same bug while colliding in the merge gate. A full autopsy.',
  },
];

export default function BlogIndex() {
  return (
    <Page current="/blog/">
      <section data-od-id="blog-hero" className="py-14">
        <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">Engine room log</div>
        <h1 className="mb-4 max-w-[760px] font-mono text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[42px]">
          Notes from inside<br />
          the <span className="text-accent">engine room</span>
        </h1>
        <p className="max-w-[600px] text-[17px] leading-relaxed text-dim">
          We develop hardesk with hardesk. This log is the honest account — including the nights it broke.
        </p>
      </section>

      <section data-od-id="blog-posts" className="pt-2">
        {POSTS.map((p) => (
          <a key={p.href} href={p.href} className="block rounded-lg border border-line bg-card px-6 py-5.5 transition-colors hover:border-ink/40 hover:no-underline">
            <div className="mb-2 font-mono text-[12.5px] uppercase tracking-[0.08em] text-faint">
              {p.date} · {p.tag}
            </div>
            <h2 className="mb-1.5 font-mono text-lg font-bold leading-snug text-ink">{p.title}</h2>
            <p className="text-[14.5px] leading-relaxed text-dim">{p.blurb}</p>
          </a>
        ))}
      </section>

      <section data-od-id="blog-changelog" className="border-t border-line py-10">
        <h2 className="mb-3 font-mono text-[14px] font-bold uppercase tracking-[0.06em] text-ink">Release notes</h2>
        <p className="max-w-[640px] text-[15px] leading-relaxed text-dim">
          Releases and the full change history live on GitHub, next to the code:{' '}
          <a href={GITHUB.releases}>Releases</a> · <a href={`${GITHUB.repo}/commits/master/`}>Commits</a>
        </p>
      </section>
    </Page>
  );
}
