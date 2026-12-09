import DocsLayout from '../../components/DocsLayout';

// 问答的单一来源：页面正文和 FAQPage 结构化数据都从这里渲染，标记必须和看得见的内容一致
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'Does hardesk need an external tracker?',
    a: 'No. Tasks come in through the built-in board and the CLI, and identity is local: accounts, invitations and per-project approvals live in your own PostgreSQL. An early Plane adapter was retired; the core is tracker-agnostic, and no other tracker integration ships today.',
  },
  {
    q: 'Which model providers can I use?',
    a: 'Any OpenAI- or Anthropic-compatible endpoint. A provider is plain config — a base URL, an API key and a list of model IDs — so you can point hardesk at GLM, DeepSeek or your own gateway. You bring your own keys and pay the provider directly; hardesk does not resell tokens.',
  },
  {
    q: 'Which agent runtimes does it launch?',
    a: 'Two are registered in the alpha: pi, the Pi coding agent, for agentic coding, and dsh, DeepSeek’s CLI, for single-shot writing. Each agent card picks its runtime and its model. Agent nodes on the canvas currently run on pi.',
  },
  {
    q: 'Will agents run wild on my repository?',
    a: 'Each task builds in its own git worktree, and nothing lands on your base branch without passing the quality gates and — unless the diff qualifies for auto-merge — a project approver’s signature. But a worktree is isolation, not a security sandbox: the engine runs project commands and agent tools. Run only repositories and workflows you trust.',
  },
  {
    q: 'What does it cost?',
    a: 'The software is free under AGPL-3.0. Your spend is model usage, billed to you by your provider. hardesk records tokens and credits per station and model, so the Cost Insights page shows what planning, building and reviewing each consume.',
  },
  {
    q: 'Is it production-ready?',
    a: 'No, and it says so. This is an early public alpha, primarily exercised by a single operator. Invitations and per-project approvals have not yet been validated in a full team deployment. Expect rough edges, and report them in GitHub issues.',
  },
  {
    q: 'Can I put it on the internet?',
    a: 'Not this alpha. The Compose file publishes the workbench on localhost only and does not publish PostgreSQL. For a team on a trusted network, put the workbench behind an HTTPS reverse proxy and set HARDESK_AUTH_URL. Do not expose it to the public internet or to untrusted task authors.',
  },
  {
    q: 'What is still experimental?',
    a: 'AR-assisted workflow design, where agents help draft a pipeline from a goal. MCP tool calls, which currently work only for Pi planning agents. And the escalate and delegate outlet kinds, which the validator rejects until the engine wires them up.',
  },
  {
    q: 'Can people intervene mid-pipeline?',
    a: 'Yes, at the points you design: approve or reject a decompose draft, sign or reject at a human node (a rejection needs a note), continue a stopped task with a note of its own, retry a merge, revert a bad merge, abandon a dead ticket.',
  },
  {
    q: 'How do I file a task?',
    a: 'In the workbench, choose File task on the Chat page and give it a title, acceptance criteria and, optionally, a workflow. From the CLI, run hardesk add with --title and --accept. Acceptance criteria are the spec the reviewer scores against, so write them as checkable statements.',
  },
  {
    q: 'Does it work with a project that is not Node?',
    a: 'Yes. Script nodes and gates run the commands your project registers in hardesk.json. If none are registered, hardesk falls back to the typecheck and test scripts that actually exist in package.json, and runs no checks in a repository without one.',
  },
  {
    q: 'Why AGPL-3.0?',
    a: 'So that improvements flow back, including from hosted offerings. The engine stays open.',
  },
];

export default function Faq() {
  return (
    <DocsLayout current="/docs/faq/" title="FAQ" lede="The questions to ask before running agents on your own repositories.">
      {FAQ_ITEMS.map(({ q, a }) => (
        <section key={q}>
          <h2>{q}</h2>
          <p>{a}</p>
        </section>
      ))}
    </DocsLayout>
  );
}
