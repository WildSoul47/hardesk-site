// 由 scripts/sync-quickstart.mjs 从引擎仓库（WildSoul47/hardesk）的 README.md 生成——不要手改。
// 引擎 README 的 Quickstart 命令变了之后运行：pnpm quickstart:sync
export interface QuickstartEntry {
  kind: 'comment' | 'cmd';
  lines: string[];
}

export const QUICKSTART: QuickstartEntry[] = [
  {
    "kind": "comment",
    "lines": [
      "Once, only if .env is absent (requires Node.js; alternatively use openssl rand -hex 32)."
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "node -e 'require(\"node:fs\").writeFileSync(\".env\", \"HARDESK_DB_PASSWORD=\" + require(\"node:crypto\").randomBytes(32).toString(\"hex\") + \"\\n\", {flag:\"wx\", mode:0o600})'"
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "docker compose -p hardesk -f docker/deploy.yml build engine"
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "docker compose -p hardesk -f docker/deploy.yml up -d --wait engine-pg"
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "docker compose -p hardesk -f docker/deploy.yml run --rm --no-deps engine \\",
      "sh -ec 'mkdir /workspace/main; cp -R /engine/examples/first-workflow/. /workspace/main/; git -C /workspace/main init -b master; git -C /workspace/main add workflows; git -C /workspace/main commit -m \"Add first workflow\"'"
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "docker compose -p hardesk -f docker/deploy.yml run --rm --no-deps engine \\",
      "node --import tsx backend/cli.ts auth bootstrap --repo /workspace/main"
    ]
  },
  {
    "kind": "cmd",
    "lines": [
      "docker compose -p hardesk -f docker/deploy.yml up -d engine"
    ]
  }
];
