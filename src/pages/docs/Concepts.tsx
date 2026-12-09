import DocsLayout from '../../components/DocsLayout';
import CodeBlock, { C } from '../../components/CodeBlock';

const NODES: [string, string][] = [
  ['Intake', 'Where tasks enter. No wire may point at it.'],
  ['Agent', 'One independent agent. Its model, prompt, skills, MCP tools, task, artifacts and outlets all live on the node.'],
  ['Script', 'Runs one command your project registered, and passes or fails.'],
  ['Human', 'Stops the task until a project approver approves or rejects.'],
  ['Gates', 'Decompose (a person approves the split), self-check, rerun, and the merge gate — used by the shipped dev pipeline.'],
  ['Stations', 'The dedicated stations of the dev pipeline: scout, PM, planner, implementer, reviewer, designer, integrator.'],
  ['Done, Escalated', 'Endpoints: completed, or returned to a person.'],
  ['Sticky note', 'A comment on the canvas. It never runs.'],
];

const HOLDS: [string, string][] = [
  ['Awaiting sign-off', 'A human node needs a decision.'],
  ['Incomplete delivery', 'An agent finished without delivering everything it declared.'],
  ['Agent question', 'An agent asked for a decision.'],
  ['Repeated returns', 'The return limit was reached.'],
  ['Broken flow', 'The workflow file is invalid, or an outlet leads nowhere.'],
  ['Unmerged changes', 'The task reached its end with changes not merged.'],
  ['Run failed', 'The agent runtime did not finish.'],
  ['Missing input', 'An artifact the node needs has not been delivered.'],
  ['Unregistered command', 'A script node names a command the project has not registered.'],
];

export default function Concepts() {
  return (
    <DocsLayout
      current="/docs/concepts/"
      title="Concepts"
      lede="Nine ideas that decide how a task moves through hardesk."
    >
      <h2>Workflows are files</h2>
      <p>
        A workflow is a JSON file in your repository's <code>workflows/</code> directory: a <code>name</code>, a list
        of <code>nodes</code>, and a <code>connections</code> map that says which node follows which. The shape follows
        n8n on purpose, so the format is already familiar and agents can write it. Open the file on the Flow Canvas or
        send it to <code>PUT /api/workflow</code>. Either way it is validated before anything is saved, and a bad file
        is reported in full — every problem at once, each with its path.
      </p>

      <h2>Nodes</h2>
      <p>The validator accepts these node types:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Node</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {NODES.map(([name, what]) => (
            <tr key={name}>
              <td className="font-mono text-ink">{name}</td>
              <td className="text-dim">{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        A hand-built pipeline usually needs only Intake, Agent, Script and Human, plus Done. The stations and gates
        belong to the dev pipeline the repository ships.
      </p>

      <h2>An Agent node is the whole agent</h2>
      <p>There is no separate card to configure. Everything sits on the node:</p>
      <CodeBlock bar="one Agent node, as it appears in the workflow file">
        <C>{'// required: the task for this step, a model, at least one delivered artifact\n'}</C>
        {'{\n'}
        {'  "name": "Draft release notes",\n'}
        {'  "type": "hardesk.station.agent",\n'}
        {'  "typeVersion": 1,\n'}
        {'  "position": [480, 0],\n'}
        {'  "parameters": {\n'}
        {'    "instruction": "Draft release notes from the merged commits",\n'}
        {'    "modelRef": "your-model-id",\n'}
        {'    "harness": "pi",\n'}
        {'    "access": "read",\n'}
        {'    "delivers": [{ "name": "Release notes", "kind": "doc" }],\n'}
        {'    "outputs": ["flow:Done", "reject:Return"]\n'}
        {'  }\n'}
        {'}\n'}
      </CodeBlock>
      <ul>
        <li>
          <code>modelRef</code> must be a model you have already bound to a provider under Models.
        </li>
        <li>
          <code>access</code> is how the agent works: <code>none</code> without tools, <code>read</code> read-only,{' '}
          <code>write</code> allowed to change the workspace (the default). MCP tools are available only to agents
          working without tools.
        </li>
        <li>
          <code>delivers</code> lists the artifacts the node must hand over; their names are unique across the
          workflow.
        </li>
        <li>
          With a single outlet, <code>outputs</code> can be omitted. With several, the agent picks one by name in its
          delivery, so outlet names on one node must differ.
        </li>
      </ul>

      <h2>Outlets carry the type</h2>
      <p>
        Every wire gets its meaning from the outlet it leaves. A node declares its outlets as{' '}
        <code>&lt;kind&gt;:&lt;name&gt;</code>, for example <code>{'["flow:Done", "reject:Return"]'}</code>, and the
        engine routes by kind:
      </p>
      <ul>
        <li>
          <code>flow</code> — pass the result on.
        </li>
        <li>
          <code>reject</code> — send work back, carrying the reason.
        </li>
        <li>
          <code>approve</code> — a person's approval. It may only lead into a decompose gate or a human node.
        </li>
        <li>
          <code>trigger</code> — the intake's own outlet. Nothing else declares it.
        </li>
      </ul>
      <p>
        <code>escalate</code> and <code>delegate</code> are reserved for later; the validator rejects them today.
      </p>
      <p>
        Three rules keep a graph runnable: one wire per outlet, no wire into the intake, no self-loops. Loops are
        allowed — going back to an earlier node is how rework is written.
      </p>

      <h2>Delivery, not the last message</h2>
      <p>
        An agent finishing its run is not the same as delivering. It must hand over every artifact it declared, in a
        delivery block the engine can read:
      </p>
      <CodeBlock bar="the agent's final message">
        <C>{'```hardesk-deliver\n'}</C>
        {'{"outlet": "Done", "summary": "One line.", "artifacts": [{"name": "Release notes", "content": "…"}]}\n'}
        <C>{'```\n'}</C>
      </CodeBlock>
      <p>
        If something is missing — an artifact, a wrong outlet name, a file path that does not exist — the agent is
        reminded once. If it still falls short, the task stops and waits for a person. When it needs a decision it asks
        instead: <code>{'{"ask": "Which branch should this target?"}'}</code>.
      </p>

      <h2>Artifacts are explicit</h2>
      <p>
        Artifacts come in three kinds: documents, references to repository files, and command output. A node can only
        receive or show artifacts that another node declared by name, and it stops if an expected artifact has not been
        delivered. An agent working without tools cannot receive file references. Nodes allowed to change the workspace
        have their changes committed by the engine, which hands them downstream as an extra code-changes artifact.
      </p>

      <h2>Human nodes really stop</h2>
      <p>
        A human node holds the task. A project approver opens it, sees the artifacts the node lists in{' '}
        <code>views</code>, and either approves — the task leaves through the first outlet — or rejects, which requires
        a note. The note travels back through the reject outlet as an artifact, so the node that did the work reads the
        reason next to its input.
      </p>

      <h2>Rework and the return limit</h2>
      <p>
        A node that receives work back along a reject outlet automatically gets what caused the rejection: the failed
        command's log, or the person's note. No wiring needed. A loop that never converges is a cost, so the engine
        counts. When the same outlet sends work back to the same node three times in a row — the default{' '}
        <code>settings.loopCap</code> — the task stops and waits. Any human decision resets the count.
      </p>

      <h2>Stops and waits</h2>
      <p>Rather than fail silently or loop forever, a task stops and says why. The workbench distinguishes nine reasons:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">What it means</th>
          </tr>
        </thead>
        <tbody>
          {HOLDS.map(([status, why]) => (
            <tr key={status}>
              <td className="font-mono text-ink">{status}</td>
              <td className="text-dim">{why}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Worktrees and the merge gate</h2>
      <p>
        Every task on the dev pipeline builds in its own git worktree and branch, so concurrent tasks stay isolated and
        the main tree only moves at merge. Three machine gates check the work — self-check, code review, rerun — and
        then the merge gate applies a policy. When all three gates are green and the diff is small and touches no
        sensitive paths, it merges automatically (T0). Otherwise a project approver signs (T1).
      </p>
      <p>
        After a merge, re-verification runs the checks your project registered in <code>hardesk.json</code>. If none
        are registered, it uses the <code>typecheck</code> and <code>test</code> scripts that actually exist in{' '}
        <code>package.json</code>, and runs nothing in a repository without one.
      </p>

      <h2>Commands your project registers</h2>
      <p>
        Script nodes do not run arbitrary shell. They run, by name, a command your project registered in{' '}
        <code>hardesk.json</code>:
      </p>
      <CodeBlock bar="hardesk.json">
        <C>{'// a Script node picks its command by name\n'}</C>
        {'"commands": [{ "name": "Build", "command": "pnpm build" }]\n'}
      </CodeBlock>
      <p>
        The node delivers the command's log, and on failure the log travels back with the rejection. A script node whose
        command is not registered stops the task instead of guessing.
      </p>
    </DocsLayout>
  );
}
