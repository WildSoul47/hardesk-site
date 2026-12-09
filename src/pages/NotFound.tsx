import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { GITHUB } from '../consts';

const LINKS: { label: string; href: string; primary?: boolean }[] = [
  { label: 'Read the quickstart', href: '/docs/', primary: true },
  { label: 'See what hardesk does', href: '/features/' },
  { label: 'Report a broken link', href: GITHUB.issues },
];

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-[1080px] px-6 py-24">
        <div className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">404 · outlet not connected</div>
        <h1 className="mb-4 max-w-[760px] font-mono text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[44px]">
          This page is not wired to anything.
        </h1>
        <p className="mb-8 max-w-[560px] text-[17px] leading-relaxed text-dim">
          The address you followed has no node on the other end. Here is where the flow goes next.
        </p>
        <ul className="flex flex-wrap gap-3">
          {LINKS.map(({ label, href, primary }) => (
            <li key={href}>
              <a
                href={href}
                className={`inline-flex rounded px-[18px] py-3 font-mono text-[14px] font-semibold transition-colors hover:no-underline ${
                  primary ? 'bg-accent text-white hover:bg-accent-soft' : 'border border-ink/25 text-ink hover:border-ink'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <div className="mx-auto max-w-[1080px] px-6">
        <Footer />
      </div>
    </>
  );
}
