import Nav from '../components/Nav';
import Footer from '../components/Footer';

const h2 = 'mt-9 mb-3 text-[21px] font-bold';
const p = 'mb-4 text-[15.5px] leading-relaxed text-dim';
const ul = 'mb-4 ml-5 list-disc text-[15.5px] leading-relaxed text-dim';

// 2026-11-13 的复盘，正文原样保留。它讲的是公开 Alpha 之前的内部构建，工位名和数字都是当晚那一版的。
export default function DogfoodNight() {
  return (
    <>
      <Nav current="/blog/" />
      <main id="main">
        <article className="mx-auto max-w-[720px] px-6 pb-22 pt-13">
          <div className="mb-4.5 font-mono text-[12.5px] uppercase tracking-[0.08em] text-faint">2026-11-13 · engineering · 6 min</div>
          <h1 className="mb-2.5 font-mono text-[30px] font-extrabold leading-[1.18] tracking-tight text-ink">
            We let our agent pipeline fix itself — six bugs in one night
          </h1>
          <p className="mb-6 border-y border-line py-3 font-mono text-[14px] leading-relaxed text-faint">
            Note, 2026-12: this account was written the night it happened, against a build that predates the public
            alpha. Station names and numbers are those of that build.
          </p>

          <p className={p}>
            hardesk develops hardesk. On the night we kicked off the first real dogfood run of the new stack, the canvas
            sat spinning at the TDD station and the obvious question was asked: <em>"Is it actually doing anything?"</em>
          </p>
          <p className={p}>
            No. And then yes. Here's the full autopsy — six bugs, two self-healing agents, and one merge conflict
            between a bot and itself.
          </p>

          <h2 className={h2}>Bug 1 — The spin was a screensaver</h2>
          <p className={p}>
            The pipeline canvas showed a station animating "work in progress." The data underneath hadn't moved in 49
            hours. The animation was honest — the task <em>was</em> in an implementing state — but the process that
            drives the loop had never been started after a stack migration. Lesson one of observability:{' '}
            <strong>a spinning indicator proves rendering, not work</strong>. We now check three things: task
            timestamps, the event log, and the worktree directory.
          </p>

          <h2 className={h2}>Bugs 2–4 — The zombie and the wrong event shape</h2>
          <p className={p}>
            Once the loop ran, every implementer spawn died after exactly 30 minutes with zero output. The cause chain
            was almost embarrassing: we passed a <code>--cwd</code> flag that the harness CLI doesn't support; on
            unknown options it waits for interactive confirmation on stdin; our process manager never closed stdin. A
            zombie by three layers of politeness.
          </p>
          <p className={p}>
            Fixing that exposed the next layer: the JSON parser waited for an event type that doesn't exist in the
            CLI's output stream. Every review came back as a parse error, and rejected tasks looped back to
            implementation — burning real tokens each lap.
          </p>
          <p className={p}>
            Both fixes are the kind you only find by <strong>running the real thing against the real API</strong>. Our
            test suite was green the entire time.
          </p>

          <h2 className={h2}>The part we didn't plan: agents healing the platform</h2>
          <p className={p}>
            Here's where it gets interesting. The rework feedback we pipe back to implementer agents contained the raw
            parser error. Two separate agents — working two separate tickets — read that feedback, diagnosed it as a
            parsing bug, and each shipped a hardened verdict parser <em>plus tests</em> in their own branches.
          </p>
          <p className={p}>
            They were both right. They also both edited the same file from the same base, so when the first branch
            merged, the second hit a conflict at the merge gate — which is exactly the failure mode that inspired our
            integrator-station design (a dedicated agent that reads both intents and produces a structured resolution
            memo).
          </p>

          <h2 className={h2}>Scoreboard</h2>
          <ul className={ul}>
            <li>6 infrastructure bugs found and fixed in one session</li>
            <li>2 agent-authored self-heals merged (with tests)</li>
            <li>1 human-resolved merge conflict — the manual prototype of the integrator station</li>
            <li>9 real tickets merged by the pipeline, with per-station token metering on</li>
          </ul>

          <h2 className={h2}>What we take from it</h2>
          <p className={p}>
            Deterministic pipelines don't remove the need to read your own logs — they make the logs{' '}
            <em>possible</em>. Every failure above left a corpse: spawn PIDs, exit codes, durations, raw streams. And
            agents that receive their failure feedback as first-class context will sometimes fix the platform itself.
            Design for that: feedback is fuel.
          </p>
          <p className={p}>
            The engine that executed all of this? Deployed by the pipeline it powers. That's the dogfood deal.
          </p>
        </article>
      </main>
      <div className="mx-auto max-w-[1080px] px-6">
        <Footer />
      </div>
    </>
  );
}
