import DocsLayout from '../../components/DocsLayout';
import CodeBlock, { C } from '../../components/CodeBlock';

export default function Architecture() {
  return (
    <DocsLayout
      current="/docs/architecture/"
      title="Architecture"
      lede="One TypeScript codebase, deliberately boring where it counts."
    >
      <h2>The layout</h2>
      <CodeBlock bar="the engine, in one screen">
        <C>{'┌─ frontend/  '}</C>{'React 19 · TanStack Router/Query · tRPC typed end-to-end · shadcn (Base UI) · Tailwind v4\n'}
        <C>{'├─ backend/   '}</C>{'Hono REST + tRPC + Zod\n'}
        <C>{'│   ├─ engine '}</C>{'DAG executor · state machine · gates · worktrees · merge/revert\n'}
        <C>{'│   ├─ intake '}</C>{'local board + CLI tasks (the core is tracker-agnostic)\n'}
        <C>{'│   ├─ auth   '}</C>{'Better Auth local accounts, invitations, and per-project sign-off\n'}
        <C>{'│   └─ db     '}</C>{'PostgreSQL, one schema per project (drizzle + raw SQL, role-scoped)\n'}
        <C>{'├─ workflows/ '}</C>{'n8n-shaped JSON pipelines (agent-writable single source of truth)\n'}
        <C>{'└─ SKILLS/    '}</C>{'Anthropic-format skill library (pinned / auto / disabled)\n'}
      </CodeBlock>

      <h2>How a task moves</h2>
      <p>
        <code>start</code> is the resident process. It serves the workbench and, with <code>--web</code>, starts a
        detached worker alongside it. The worker ticks on an interval — ten seconds in the Docker image — and each tick
        advances every task by one step along its workflow: run the node, check what it delivered, follow the outlet.
        State lives in PostgreSQL, one schema per project, so projects do not share tables.
      </p>
      <p>
        <code>serve</code> hosts only the workbench and API. Without the worker, nothing progresses.
      </p>

      <h2>Types end to end</h2>
      <p>
        The frontend talks to the backend over tRPC, and the types bridge from the backend into the frontend build: a
        change on one side fails the type check on the other. REST routes cover the same surface for scripts and agents
        — the workflow API, tasks and artifacts, sign-off.
      </p>

      <h2>No vendor lock</h2>
      <p>
        The provider registry is plain config: a base URL, the name of the variable or vault entry that holds the key,
        and a list of model IDs. Any OpenAI- or Anthropic-compatible endpoint works, and you bring your own keys. Agent
        runtimes are registered the same way — adding one is one adapter and one registry entry.
      </p>

      <h2>What gets written down</h2>
      <p>
        Three kinds of record answer “what happened”. Workflow files hold the plan. Each task keeps an event log: gate
        results, agent runs, MCP calls, merge commits. And an operations ledger stores tokens, duration, outcome and
        review score for every run, by task, station and model. The Daily Report and Cost Insights pages read from
        these.
      </p>

      <h2>Stack</h2>
      <p>TypeScript · Hono · tRPC · PostgreSQL + Drizzle · React 19 · Vite · Tailwind v4 · shadcn/ui (Base UI) · @xyflow/react</p>
    </DocsLayout>
  );
}
