import Page, { SectionHead, SpecRow } from '../components/Page';
import StationBoard from '../components/StationBoard';
import DemoShot from '../components/DemoShot';
import Terminal, { say } from '../components/Terminal';
import { QUICKSTART } from '../data/quickstart.generated';
import { SITE, GITHUB } from '../consts';

// 首页的终端块：README Quickstart 的六条命令原样照排，只加分组注释
const CMDS = QUICKSTART.filter((e) => e.kind === 'cmd');
const TERMINAL = [
  say('from the hardesk/ directory — the full walkthrough is in the Quickstart'),
  CMDS[0],
  say('build the engine image and start the database'),
  CMDS[1],
  CMDS[2],
  say('first run only: seed the sample project, then create the administrator'),
  CMDS[3],
  CMDS[4],
  say('start the workbench and the engine loop, then open http://localhost:4319'),
  CMDS[5],
];

// 只放核实得掉的事实，不放读数
const FACTS: [string, string][] = [
  [SITE.license, 'open source, self-hosted'],
  ['Docker Compose', 'one engine image, one PostgreSQL, named volumes'],
  ['Your own keys', 'any OpenAI- or Anthropic-compatible endpoint'],
  ['TypeScript', 'React 19 · Hono · tRPC · PostgreSQL · Drizzle'],
];

export default function Index() {
  return (
    <Page>
      {/* HERO —— 编辑式左对齐：键牌眉题 + mono 大标题 + 状态板签名件 */}
      <section data-od-id="home-hero" className="blueprint-grid border-b border-line py-16">
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">
          <span className="rounded-[3px] bg-accent px-2 py-1 text-white">Agent execution engine</span>
          <span>Open source · {SITE.license}</span>
          <span>Self-hosted · Docker Compose</span>
          <span>Early public alpha</span>
        </div>
        <h1 className="mb-5 max-w-[900px] font-mono text-[34px] font-bold leading-[1.1] tracking-tight text-ink sm:text-[54px]">
          Give every issue
          <br className="hidden sm:inline" />{' '}
          <span className="text-accent">legion</span> that actually ships
        </h1>
        <p className="mb-8 max-w-[640px] text-[17px] leading-relaxed text-dim">
          hardesk is an open-source, self-hosted agent execution engine. Tasks come in through its own board and CLI,
          and a pipeline of LLM agents plans, builds, reviews and merges real work in your git repositories — with human
          gates exactly where you want them. Identity is local: no external tracker or SaaS is required.
        </p>
        <p className="mb-8 font-mono text-[13px] uppercase tracking-[0.1em] text-faint">
          Agents are ephemeral; the legion is a library.
        </p>
        <div className="mb-12 flex flex-wrap gap-3">
          <a href="/docs/" className="rounded bg-accent px-[20px] py-3 font-mono text-[14px] font-semibold text-white transition-colors hover:bg-accent-soft hover:no-underline">
            Read the quickstart
          </a>
          <a href={GITHUB.repo} className="rounded border border-ink/25 px-[20px] py-3 font-mono text-[14px] font-semibold text-ink transition-colors hover:border-ink hover:no-underline">
            View on GitHub
          </a>
        </div>
        <StationBoard />
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.08em] text-faint">
          The dev pipeline this repository ships, node for node — ▸ dashed = gates
        </p>
      </section>

      {/* 演示区：工作台 CSS 复刻（React+CSS 动画，零素材） */}
      <DemoShot />

      {/* TERMINAL + 一眼事实 */}
      <section data-od-id="home-quickstart" className="border-b border-line py-14">
        <SectionHead
          eyebrow="First deployment"
          title="From a clone to a running engine"
          sub="The same commands as the README, in the same order. Everything runs on your machine; the workbench answers on localhost."
        />
        <Terminal bar="bash — first deployment (README Quickstart)" entries={TERMINAL} />
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
          {FACTS.map(([head, lbl]) => (
            <div key={head} className="bg-card px-5 py-5">
              <div className="font-mono text-[22px] font-bold leading-tight text-ink">{head}</div>
              <div className="mt-2 text-[14px] leading-snug text-dim">{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES —— 规格台账（datasheet 行，不是三卡网格） */}
      <section data-od-id="home-spec" className="border-b border-line py-14">
        <SectionHead
          eyebrow="Specification"
          title="An execution engine, not another chatbot"
          sub="The parts that make agent work reviewable, affordable, and reversible."
        />
        <div className="border-t border-line">
          <SpecRow plate="Pipelines are files">
            Workflows live as n8n-shaped JSON (<code>nodes[]</code> plus <code>connections</code>) in your repository.
            Edit them on the canvas or through the API; the file is the single source of truth the engine executes, and
            every save is validated first.
          </SpecRow>
          <SpecRow plate="Every node is an agent">
            An Agent node carries its own model, prompt, skills, task, the artifacts it receives and delivers, and its
            outlets. Script nodes run commands your project registered. Human nodes stop the task until a project
            approver signs.
          </SpecRow>
          <SpecRow plate="Real git, real merges">
            Every task gets its own git worktree and branch, so concurrent agents never step on each other. Merges land
            with <code>--no-ff</code>: reviewable and revertible.
          </SpecRow>
          <SpecRow plate="Human gates, not babysitting">
            Decompose drafts, sign-offs, kill-switches: the legion pauses for decisions, not instructions. A rejection
            carries a mandatory note back to the node that did the work.
          </SpecRow>
          <SpecRow plate="Per-agent runtime and model">
            Each agent card picks its own runtime — pi for agentic coding, dsh for single-shot writing — and its own
            model. Change one field; the rest of the pipeline is untouched.
          </SpecRow>
          <SpecRow plate="Cost telemetry built-in">
            Every run records tokens and credits per station and model. You see what planning costs against building,
            before the invoice does.
          </SpecRow>
        </div>
        <p className="mt-6">
          <a href="/features/" className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em]">
            Full specification →
          </a>
        </p>
      </section>

      {/* 诚实的现状 */}
      <section data-od-id="home-status" className="border-b border-line py-14">
        <SectionHead eyebrow="Status" title="An alpha, in the open" />
        <div className="border-t border-line">
          <SpecRow plate="What it is today">
            An early public alpha, primarily exercised by a single operator. Invitations and per-project approvals have
            not yet been validated in a full team deployment. Expect rough edges, and report them.
          </SpecRow>
          <SpecRow plate="What it is not">
            Not a sandbox. The engine runs project commands and agent tools, and worktrees are isolation, not a
            security boundary. Run only repositories and workflows you trust, and keep it off the public internet.
          </SpecRow>
          <SpecRow plate="Local by default">
            Tasks arrive on the built-in board or through the CLI. Accounts, invitations and per-project approvals live
            in your own PostgreSQL. An early Plane adapter was retired; the core is tracker-agnostic.
          </SpecRow>
        </div>
      </section>

      {/* CTA */}
      <section data-od-id="home-cta" className="py-16 text-center">
        <h2 className="mx-auto mb-4 max-w-[640px] font-mono text-[24px] font-bold leading-tight tracking-tight sm:text-[30px]">
          Your backlog is a queue of jobs.
        </h2>
        <p className="mx-auto mb-7 max-w-[520px] leading-relaxed text-dim">
          Give it an engine that reads the ticket, builds the fix, proves it with tests, and waits for your signature.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/docs/" className="rounded bg-accent px-[20px] py-3 font-mono text-[14px] font-semibold text-white transition-colors hover:bg-accent-soft hover:no-underline">
            Read the quickstart
          </a>
          <a href="/compare/" className="rounded border border-ink/25 px-[20px] py-3 font-mono text-[14px] font-semibold text-ink transition-colors hover:border-ink hover:no-underline">
            See how it compares
          </a>
        </div>
      </section>
    </Page>
  );
}
