import Page, { SectionHead, Card } from '../components/Page';

// 表里每一格都对照各家官方文档核实过（核实日期见页面）。写「—」只表示对方文档没把它作为能力描述，
// 不等于对方做不到——宁可少说，不说错。
const HEAD = ['', 'hardesk', 'Workflow automation', 'Multi-agent frameworks', 'Coding agents'];
const SUB = ['', '', 'n8n', 'MetaGPT · ChatDev', 'Claude Code and similar'];

const ROWS: [string, string, string, string, string][] = [
  [
    'What it is',
    'Self-hosted agent execution engine',
    'Workflow automation tool',
    'An agent framework (MetaGPT) and a zero-code multi-agent platform (ChatDev)',
    'Agentic coding tools for a terminal or IDE',
  ],
  ['Unit of work', 'A task filed on the board or the CLI', 'A trigger event or a message', 'A prompt, or a task you configure', 'A prompt in a coding session'],
  [
    'How work is orchestrated',
    'A workflow file: nodes, typed outlets, loops with a limit',
    'A visual flow of nodes',
    'Role scripts (MetaGPT); agents and workflows you define (ChatDev)',
    'You steer; the agent plans and acts',
  ],
  [
    'Where a person steps in',
    'Human nodes stop the task until a project approver signs or rejects',
    'Approval before an agent runs a tool',
    '—',
    'Permission prompts before tools run',
  ],
  [
    'Runs your checks',
    'Gates and script nodes run commands your project registers, in a worktree per task',
    'Via its nodes and integrations',
    '—',
    'When asked, or through hooks',
  ],
  [
    'Cost visibility',
    'A ledger per task, station and model, recorded on every run',
    'Token usage and cost per workflow and model',
    '—',
    'Session usage and estimated cost, per model',
  ],
  ['License', 'AGPL-3.0', 'Sustainable Use License (source-available)', 'MIT (MetaGPT) · Apache-2.0 (ChatDev)', 'Varies'],
  ['Maturity', 'Early public alpha', 'Production', 'Research-grade', 'Fast-moving'],
];

const SOURCES: [string, string][] = [
  ['n8n — documentation', 'https://docs.n8n.io/'],
  ['n8n — license', 'https://github.com/n8n-io/n8n/blob/master/LICENSE.md'],
  ['MetaGPT — README', 'https://github.com/FoundationAgents/MetaGPT'],
  ['ChatDev — README', 'https://github.com/OpenBMB/ChatDev'],
  ['Claude Code — permissions', 'https://code.claude.com/docs/en/permission-modes'],
  ['Claude Code — costs', 'https://code.claude.com/docs/en/costs'],
];

function CmpRow({ label, vals }: { label: string; vals: [string, string, string, string] }) {
  const cell = (v: string) => (v === '—' ? 'text-faint' : 'text-dim');
  return (
    <tr className="border-b border-line last:border-none">
      <th scope="row" className="px-4.5 py-3 text-left text-sm font-semibold text-ink">
        {label}
      </th>
      <td className="px-4.5 py-3 text-sm font-semibold text-accent-soft">{vals[0]}</td>
      {vals.slice(1).map((v, i) => (
        <td key={i} className={`px-4.5 py-3 text-sm ${cell(v)}`}>
          {v}
        </td>
      ))}
    </tr>
  );
}

export default function Compare() {
  return (
    <Page current="/compare/">
      <section data-od-id="compare-hero" className="py-14">
        <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">Field comparison</div>
        <h1 className="mb-4 max-w-[760px] font-mono text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[42px]">
          Frameworks give you blocks.<br />
          hardesk gives you a <span className="text-accent">shift</span>
        </h1>
        <p className="max-w-[600px] text-[17px] leading-relaxed text-dim">
          Different tools, different jobs. Here is the honest matrix — including where the others beat us today. Every
          cell was checked against each project's own documentation on 2026-12-09.
        </p>
      </section>

      <section data-od-id="compare-matrix" className="pt-2">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[820px] border-collapse text-sm">
            <thead>
              <tr className="bg-soft">
                <th scope="col" className="px-4.5 py-3 text-left">
                  <span className="sr-only">Capability</span>
                </th>
                {HEAD.slice(1).map((h, i) => (
                  <th key={h} scope="col" className="px-4.5 py-3 text-left text-[13px] font-semibold text-dim">
                    {h}
                    <span className="block font-normal text-faint">{SUB[i + 1]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, ...vals]) => (
                <CmpRow key={label} label={label} vals={vals} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-faint">
          — means the project's documentation does not describe the capability. It is not a claim that the tool cannot
          be made to do it.
        </p>
      </section>

      <section data-od-id="compare-wins" className="border-t border-line py-14">
        <SectionHead eyebrow="Honest take" title="Where each one wins" />
        <div className="grid gap-4.5 lg:grid-cols-3">
          <Card title="Workflow automation wins at…">
            Connecting SaaS. If the problem is “when a form is submitted, update the CRM”, use n8n. hardesk borrows its
            file format on purpose — but agents building software are not webhooks.
          </Card>
          <Card title="Multi-agent frameworks win at…">
            Producing a whole project, or a multi-agent scenario, from one prompt. Strong for research and demos. They
            do not aim to sit inside a real backlog with a review process and a merge gate.
          </Card>
          <Card title="Coding agents win at…">
            Open-ended work in one repository with a developer in the loop: exploring, refactoring, fixing a hard bug
            right now. Less so when a queue of tickets has to move through checks and sign-offs while nobody watches.
          </Card>
        </div>
        <div className="mt-6 rounded-lg border border-warn/40 bg-soft px-4.5 py-3.5 text-sm leading-relaxed text-dim">
          <b className="font-mono uppercase tracking-wide text-warn">And where hardesk wins:</b> a standing queue of
          tasks on real repositories — each in its own worktree, each passing checks, each waiting for a signature
          unless the diff is provably small, with the cost of every step on record. It is early, and says so.
        </div>
      </section>

      <section data-od-id="compare-sources" className="border-t border-line py-10">
        <h2 className="mb-3 font-mono text-[14px] font-bold uppercase tracking-[0.06em] text-ink">Sources checked on 2026-12-09</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          {SOURCES.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-dim">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
