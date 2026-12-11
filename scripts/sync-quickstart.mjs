// 从引擎仓库 README 的「Quickstart (Docker)」代码块生成 src/data/quickstart.generated.ts。
// 官网首页和文档页的终端块只渲染这份生成数据，所以命令不可能和 README 漂移。
// 官网和引擎是两个仓库：README 优先取 HARDESK_ENGINE_README 指的本地文件，其次取本机克隆的引擎仓库
// （本仓库放在引擎仓库文件夹里时就是上一级的 README.md），都没有就从 GitHub 拉 master 上的原文（CI 走这条）。
//   node scripts/sync-quickstart.mjs          → 写文件（引擎 README 的命令变了之后运行）
//   node scripts/sync-quickstart.mjs --check  → 只比对（CI 用），不一致退出码 1
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ENGINE_README_URL = 'https://raw.githubusercontent.com/WildSoul47/hardesk/master/README.md';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(site, 'src', 'data', 'quickstart.generated.ts');
const HEADING = '## Quickstart (Docker)';
/** 本机上引擎 README 可能在的位置：本仓库放在引擎仓库文件夹里（上一级就是引擎仓根），或与引擎仓库并排 */
const LOCAL_READMES = [path.resolve(site, '..', 'README.md'), path.resolve(site, '..', 'hardesk', 'README.md')];

async function readEngineReadme() {
  if (process.env.HARDESK_ENGINE_README) return readFileSync(process.env.HARDESK_ENGINE_README, 'utf8');
  const local = LOCAL_READMES.find((p) => existsSync(p));
  if (local) return readFileSync(local, 'utf8');
  const res = await fetch(ENGINE_README_URL);
  if (!res.ok) throw new Error(`拉取引擎 README 失败（HTTP ${res.status}）：${ENGINE_README_URL}`);
  return res.text();
}

async function render() {
  const readme = await readEngineReadme();
  const start = readme.indexOf(HEADING);
  if (start < 0) throw new Error(`README 里找不到「${HEADING}」`);
  const fence = readme.indexOf('```bash', start);
  const end = readme.indexOf('```', fence + 7);
  if (fence < 0 || end < 0) throw new Error(`README「${HEADING}」下找不到 bash 代码块`);

  const entries = [];
  for (const raw of readme.slice(fence + 7, end).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('#')) {
      entries.push({ kind: 'comment', lines: [line.replace(/^#+\s*/, '').replace(/\s+/g, ' ')] });
      continue;
    }
    const prev = entries.at(-1);
    if (prev?.kind === 'cmd' && prev.lines.at(-1).endsWith('\\')) prev.lines.push(line);
    else entries.push({ kind: 'cmd', lines: [line] });
  }

  return `// 由 scripts/sync-quickstart.mjs 从引擎仓库（WildSoul47/hardesk）的 README.md 生成——不要手改。
// 引擎 README 的 Quickstart 命令变了之后运行：pnpm quickstart:sync
export interface QuickstartEntry {
  kind: 'comment' | 'cmd';
  lines: string[];
}

export const QUICKSTART: QuickstartEntry[] = ${JSON.stringify(entries, null, 2)};
`;
}

const next = await render();
if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(outPath, 'utf8');
  } catch {
    // 文件不存在也算不一致
  }
  if (current !== next) {
    console.error('Quickstart 与引擎 README 不一致：运行 pnpm quickstart:sync 并提交结果。');
    process.exit(1);
  }
  console.log('quickstart: in sync with the engine README');
} else {
  writeFileSync(outPath, next);
  const cmds = JSON.parse(next.slice(next.indexOf('= [') + 2, next.lastIndexOf('];') + 1)).filter((e) => e.kind === 'cmd').length;
  console.log(`quickstart: wrote ${cmds} commands from the engine README → src/data/quickstart.generated.ts`);
}
