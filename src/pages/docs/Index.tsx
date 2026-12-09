import DocsLayout, { Callout } from '../../components/DocsLayout';
import Terminal, { cmd, say } from '../../components/Terminal';
import { QUICKSTART } from '../../data/quickstart.generated';
import { GITHUB } from '../../consts';

// README Quickstart 的六条命令，按首次部署的步骤分组（顺序与 README 一致）
const [password, build, startDb, seedSample, createAdmin, startEngine] = QUICKSTART.filter((e) => e.kind === 'cmd');

export default function DocsIndex() {
  return (
    <DocsLayout current="/docs/" title="Quickstart" lede="From a clone to a task completed by an agent, in six commands.">
      <Callout>
        <b>Read this first.</b> This is an early public alpha for a trusted, local deployment. The engine runs project
        commands and agent tools, and worktrees are not security sandboxes. Run only repositories and workflows you
        trust, and do not expose it to the public internet.
      </Callout>

      <h2>What you need</h2>
      <ul>
        <li>Docker with Compose v2.</li>
        <li>
          A clone of <a href={GITHUB.repo}>the repository</a>. Every command below runs from its <code>hardesk/</code>{' '}
          directory.
        </li>
        <li>An API key for an OpenAI- or Anthropic-compatible model provider. You bring your own.</li>
      </ul>
      <p>
        The commands create a fresh example project inside the workspace volume, so you need no other repository to
        try it. Later sections show how to point the engine at your own.
      </p>

      <h2>1. Set the database password</h2>
      <p>
        On a fresh deployment, generate a unique database password once and keep the local <code>.env</code> file. The
        password must be URL-safe; the example generates hex. Do not commit the file or regenerate it while reusing
        the database volume. If an <code>.env</code> already exists, add or set the variable there instead of
        overwriting the file.
      </p>
      <Terminal bar="bash" entries={[QUICKSTART[0], password]} />

      <h2>2. Build the image and start the database</h2>
      <Terminal bar="bash" entries={[build, startDb]} />

      <h2>3. Create the sample project</h2>
      <p>
        First deployment only. This copies the bundled <code>hello</code> workflow into <code>/workspace/main</code>{' '}
        and makes it a git repository.
      </p>
      <Terminal bar="bash" entries={[seedSample]} />

      <h2>4. Create the administrator</h2>
      <p>
        First deployment only. The command prompts for an email, a display name and a password. The first administrator
        also holds approval rights for the project.
      </p>
      <Terminal bar="bash" entries={[createAdmin]} />

      <h2>5. Start the workbench and the engine</h2>
      <Terminal bar="bash" entries={[startEngine]} />
      <p>
        Open <code>http://localhost:4319</code> and sign in. The workbench port is bound to localhost only, and this
        Compose profile does not publish PostgreSQL.
      </p>

      <h2>6. Add a model provider</h2>
      <p>
        Under <strong>Platform Settings → Models</strong>, add a Pi-compatible provider with your own API key and save.
        The key is stored with the engine, never in your repository.
      </p>

      <h2>7. Run the hello workflow</h2>
      <ol>
        <li>
          In <strong>Flow Canvas</strong>, open <code>hello</code>, select your configured model on the Write Greeting
          Agent node (<code>glm-5.3-flash</code> is only the example), and save.
        </li>
        <li>
          In <strong>Chat</strong>, choose <em>File task</em>, pick the <code>hello</code> workflow, and file the task
          with the acceptance criterion “Deliver a short greeting as a Markdown document”.
        </li>
        <li>
          On <strong>Board</strong>, open the completed task to see the <code>Greeting</code> artifact.
        </li>
      </ol>
      <p>
        This example does not write to the repository or publish externally. AR-assisted workflow design is
        experimental in this Alpha.
      </p>

      <h2>Use your own repository</h2>
      <p>Instead of the sample initialization in step 3, clone your trusted repository inside the one-off container:</p>
      <Terminal
        bar="bash"
        entries={[
          say('first deployment only — replace <your-project-url>'),
          cmd(
            'docker compose -p hardesk -f docker/deploy.yml run --rm --no-deps engine \\',
            'git clone <your-project-url> /workspace/main',
          ),
        ]}
      />
      <p>
        The repository needs a commit. If it uses a branch other than <code>master</code>, set{' '}
        <code>baseBranch</code> in its <code>hardesk.json</code> before cloning.
      </p>

      <h2>Day two</h2>
      <ul>
        <li>
          The workbench and the worker start together. If the worker exits while the workbench stays up, read the log
          and restart <code>engine</code> after addressing the error:
        </li>
      </ul>
      <Terminal bar="bash" entries={[cmd('docker compose -p hardesk -f docker/deploy.yml logs engine')]} />
      <ul>
        <li>
          Keep the same Compose project name: <code>hardesk</code>. The database, the repository and the credentials
          live in its named volumes. <code>docker compose -p hardesk -f docker/deploy.yml down</code> stops the stack
          without deleting them — do not add <code>-v</code> unless you intend to erase them.
        </li>
        <li>Git and the agent runtimes come with the image. Commands for the target project may need additional tooling.</li>
      </ul>
      <Callout>
        <b>Costs run from the first task.</b> Every model call is recorded. The Cost Insights page shows the spend per
        station and model.
      </Callout>

      <h2>Without Docker</h2>
      <p>
        From <code>hardesk/</code>, with Node 24, pnpm and PostgreSQL running (set <code>HARDESK_DATABASE_URL</code> if
        it differs from the local default):
      </p>
      <Terminal
        bar="bash"
        entries={[
          cmd('pnpm install'),
          cmd('pnpm --dir frontend install'),
          cmd('pnpm --dir frontend build'),
          say('first administrator, once per instance'),
          cmd('pnpm hardesk auth bootstrap --repo <path-to-your-git-repo>'),
          cmd('pnpm hardesk start --web --repo <path-to-your-git-repo> --interval 10000'),
        ]}
      />
      <p>
        Use the URL printed by <code>start</code>. Under <strong>Platform Settings → Models</strong>, add a
        Pi-compatible provider, test the connection, select its model ID and save. In <strong>Agent Settings</strong>,
        assign that Pi model to the planning, implementation and review cards. File a task from <strong>Chat</strong>{' '}
        and follow it on <strong>Board</strong>; a project approver can sign once the checks pass. Invite a teammate
        from <strong>Members</strong> to exercise approval under a separate account.
      </p>
      <p>
        Use a repository with a commit on its configured base branch and runnable project checks (defaults:{' '}
        <code>master</code>, <code>pnpm typecheck</code> and <code>pnpm test</code>). <code>Ctrl+C</code> stops the
        workbench and its worker; <code>serve</code> alone still only serves the workbench.
      </p>
    </DocsLayout>
  );
}
