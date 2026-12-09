import Page, { SectionHead, SpecRow, Card } from '../components/Page';
import StationBoard from '../components/StationBoard';
import { GITHUB } from '../consts';

export default function Features() {
  return (
    <Page current="/features/">
      <section data-od-id="features-hero" className="py-14">
        <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">Specification sheet</div>
        <h1 className="mb-4 max-w-[820px] font-mono text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[42px]">
          An execution engine,<br />not another <span className="text-accent">chatbot</span>
        </h1>
        <p className="max-w-[600px] text-[17px] leading-relaxed text-dim">
          What the public alpha does today. Every line below is checked against the code in{' '}
          <a href={GITHUB.repo}>the repository</a>, not against a roadmap.
        </p>
      </section>

      <section data-od-id="features-engine" className="border-t border-line py-12">
        <SectionHead eyebrow="Execution" title="The pipeline engine" />
        <div className="border-t border-line">
          <SpecRow plate="Workflows are files">
            Pipelines live as n8n-shaped JSON in the repository's <code>workflows/</code> directory — nodes plus a
            connections map, versioned in git. The file is the single source of truth: edit it on the canvas or through{' '}
            <code>PUT /api/workflow</code>, and the engine executes it as written.
          </SpecRow>
          <SpecRow plate="Validated before it runs">
            One validator guards every save and reports all problems at once, each with its path in plain words. The
            canvas marks them on the nodes, so a broken file can be opened and repaired instead of disappearing.
          </SpecRow>
          <SpecRow plate="Outlets are typed">
            A wire means what its outlet declares: pass the result on, send it back with a reason, or wait for a
            person's approval. The type lives on the source node, so the graph says what happens without a legend.
          </SpecRow>
          <SpecRow plate="Loops, with a limit">
            Rejection loops back to the node that did the work, carrying the failed log or the person's note. After the
            same outlet returns to the same node three times in a row, the task stops and waits for a person.
          </SpecRow>
          <SpecRow plate="Worktree isolation">
            Every task builds in its own git worktree and branch. Agents build, test and commit without touching the
            main tree — or each other.
          </SpecRow>
          <SpecRow plate="Revert as a verb">
            Merged something wrong? One command applies <code>git revert</code> to the merge commit. A rollback-rate
            fuse watches how often that happens.
          </SpecRow>
        </div>
      </section>

      <section data-od-id="features-nodes" className="border-t border-line py-12">
        <SectionHead eyebrow="Nodes" title="Three kinds, one contract" sub="A hand-built pipeline needs only these, plus an intake and a done." />
        <div className="border-t border-line">
          <SpecRow plate="Agent node">
            One node is one agent. Its model, prompt, skills, MCP tools, the task for this step, the artifacts it
            receives and delivers, and its outlets all sit on the node. To reuse an agent, copy the node.
          </SpecRow>
          <SpecRow plate="Script node">
            Runs a command your project registered in <code>hardesk.json</code>, delivers the log, and has two outlets:
            pass and fail.
          </SpecRow>
          <SpecRow plate="Human node">
            Really stops. A project approver approves, and the task continues; or rejects with a required note, which
            travels back to the node that did the work.
          </SpecRow>
          <SpecRow plate="Artifacts">
            Nodes hand over documents, repository file references and command output — by name, and only what another
            node declared. Finishing a run is not delivery: an agent must produce everything it promised before the
            task moves on.
          </SpecRow>
        </div>
        <p className="mt-6">
          <a href="/docs/concepts/" className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em]">
            How the pieces fit →
          </a>
        </p>
      </section>

      <section data-od-id="features-agents" className="border-t border-line py-12">
        <SectionHead eyebrow="Agents" title="Runtimes, skills, tools" />
        <div className="border-t border-line">
          <SpecRow plate="Per-agent runtime and model">
            Each agent card picks its runtime — pi, the Pi coding agent, for agentic coding; dsh, DeepSeek's CLI, for
            single-shot writing — and its model. Agent nodes on the canvas currently run on pi.
          </SpecRow>
          <SpecRow plate="Skills as documents">
            A skill is a folder with a <code>SKILL.md</code>: front matter that says when to use it, and a body that
            says how. The format is compatible with Anthropic's Claude Skills, so skills from that ecosystem can be
            copied in as they are.
          </SpecRow>
          <SpecRow plate="MCP with explicit grants">
            Register MCP connections once for the instance; each agent selects the subset it may use. Registration is
            not authorization: tools are discovered, then approved, and an agent can never widen the instance's list.
          </SpecRow>
        </div>
      </section>

      <section data-od-id="features-governance" className="border-t border-line py-12">
        <SectionHead eyebrow="Governance" title="Gates, metering, reversibility" />
        <div className="mb-10">
          <StationBoard />
        </div>
        <div className="border-t border-line">
          <SpecRow plate="Three machine gates, one policy">
            Self-check runs your checks in the task's worktree. Code review is an independent reviewer scoring against
            the acceptance criteria. Rerun runs the checks again. Then policy decides: all three green and a small diff
            away from sensitive paths merges automatically; anything else waits for a project approver.
          </SpecRow>
          <SpecRow plate="Cost metering">
            Every agent run lands in an operations ledger: tokens in and out, duration, outcome and review score — per
            task, station and model. The Cost Insights page aggregates it by station and model.
          </SpecRow>
          <SpecRow plate="Audit trail">
            Each task keeps an event log: gate results, agent runs, MCP calls, merge commits. When something hangs,
            there is a record to read.
          </SpecRow>
          <SpecRow plate="Local accounts">
            Invite members and grant sign-off per project. Approvers never see system settings or provider keys, and
            accounts live in your own PostgreSQL.
          </SpecRow>
        </div>
      </section>

      <section data-od-id="features-edges" className="border-t border-line py-12">
        <SectionHead eyebrow="Honest edges" title="What is experimental, and what to watch" />
        <div className="grid gap-4.5 lg:grid-cols-2">
          <Card title="Experimental in this alpha">
            <ul>
              <li>AR-assisted workflow design: agents that help draft a pipeline from a goal.</li>
              <li>MCP tool calls, which currently work only for Pi planning agents.</li>
              <li>Agent nodes, which currently run on pi only.</li>
              <li>
                The <code>escalate</code> and <code>delegate</code> outlet kinds, which the validator rejects until the
                engine wires them up.
              </li>
            </ul>
          </Card>
          <Card title="Not a sandbox">
            <ul>
              <li>The engine runs project commands and agent tools on your machine or in its container.</li>
              <li>A worktree isolates changes from the main tree; it does not isolate code from the system.</li>
              <li>Run only repositories and workflows you trust, and keep the alpha off the public internet.</li>
            </ul>
          </Card>
        </div>
        <p className="mt-6">
          <a href="/docs/faq/" className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em]">
            More questions →
          </a>
        </p>
      </section>
    </Page>
  );
}
