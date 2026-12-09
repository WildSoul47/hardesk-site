import DocsLayout, { Callout } from '../../components/DocsLayout';
import Terminal, { cmd } from '../../components/Terminal';

const COMPOSE = 'docker compose -p hardesk -f docker/deploy.yml';

const SERVICES: [string, string][] = [
  [
    'engine',
    'The image built from hardesk/: Node 24 on Alpine with Git, Git LFS and an OpenSSH client, holding the workbench, the API and the engine loop. The agent runtimes come with it.',
  ],
  ['engine-pg', 'PostgreSQL 17. Its port is not published; only the engine reaches it.'],
];

const VOLUMES: [string, string][] = [
  ['hardesk-workspace', 'The target repositories, one directory per project (/workspace/main by default).'],
  ['hardesk-home', 'The engine home directory (/root): the credentials vault and the workspaces registry.'],
  ['engine-pg-data', 'The PostgreSQL data directory.'],
];

export default function SelfHost() {
  return (
    <DocsLayout
      current="/docs/self-host/"
      title="Self-hosting"
      lede="Two containers, three volumes, one port on localhost. Everything runs on your machine."
    >
      <Callout>
        <b>Not for the public internet.</b> This alpha is for a trusted, local deployment. Worktrees are not security
        sandboxes, the engine runs project commands and agent tools, and the Compose file keeps the workbench on
        localhost on purpose. Do not expose it to untrusted task authors.
      </Callout>

      <h2>What runs</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Service</th>
            <th scope="col">What it is</th>
          </tr>
        </thead>
        <tbody>
          {SERVICES.map(([name, what]) => (
            <tr key={name}>
              <td className="font-mono text-ink">{name}</td>
              <td className="text-dim">{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The engine starts with <code>start --web</code>: workbench and worker together, one tick every ten seconds.
      </p>

      <h2>The port</h2>
      <p>
        The workbench is published on <code>127.0.0.1:4319</code> only, so it is reachable from the host and from
        nothing else. Set <code>HARDESK_HOST_PORT</code> to change the host-side port. For access from a trusted
        network, put the workbench behind an HTTPS reverse proxy and set <code>HARDESK_AUTH_URL</code> to its public
        address; the Compose file carries that line, commented, for exactly this.
      </p>

      <h2>The password</h2>
      <p>
        <code>HARDESK_DB_PASSWORD</code> lives in the <code>.env</code> file next to the Compose file. PostgreSQL reads
        it only when its data volume is first initialized. Changing the file afterwards does not change the password of
        an existing database.
      </p>

      <h2>Storage</h2>
      <p>Everything that must survive a restart lives in three named volumes under the Compose project name:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Volume</th>
            <th scope="col">What it holds</th>
          </tr>
        </thead>
        <tbody>
          {VOLUMES.map(([name, what]) => (
            <tr key={name}>
              <td className="font-mono text-ink">{name}</td>
              <td className="text-dim">{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Keep the project name <code>hardesk</code>. Another name gives you a second, empty set of volumes, and the
        engine will not find its database, repositories or keys.
      </p>
      <Terminal
        bar="bash"
        entries={[
          cmd(`${COMPOSE} down`),
          { kind: 'comment', lines: ['stops both containers and keeps the volumes; -v would erase them'] },
        ]}
      />

      <h2>Logs and restarts</h2>
      <p>
        Both containers restart unless stopped. If the workbench still answers but tasks stop moving, the worker has
        exited: read the log, fix the cause, and restart the engine.
      </p>
      <Terminal bar="bash" entries={[cmd(`${COMPOSE} logs engine`), cmd(`${COMPOSE} restart engine`)]} />

      <h2>Upgrading an existing database</h2>
      <ul>
        <li>Stop every prior Hardesk web and worker process before starting the new version. Back up PostgreSQL and the named volumes.</li>
        <li>On the first start, confirmed legacy project logins are restricted and rotated. No project schema is dropped.</li>
        <li>
          Rotating the administrator password is a database-side operation. Do it through your PostgreSQL maintenance
          procedure while the engine is stopped, discard old connections, then set the matching URL-safe value in{' '}
          <code>.env</code>.
        </li>
        <li>Recreate the engine container. Do not delete the data volume to get through an upgrade.</li>
      </ul>

      <h2>What stays out of your repository</h2>
      <p>
        Model API keys are entered in the workbench and stored in the engine's home volume, never in a repository.
        Workflows are the opposite: they are files in the target repository, so they travel with the code they build.
      </p>
    </DocsLayout>
  );
}
