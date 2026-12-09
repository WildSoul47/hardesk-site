// 从仓库根 README 的「Quickstart (Docker)」代码块生成 src/data/quickstart.generated.ts。
// 官网首页和文档页的终端块只渲染这份生成数据，所以命令不可能和 README 漂移。
//   node scripts/sync-quickstart.mjs          → 写文件（改了 README 的命令后运行）
//   node scripts/sync-quickstart.mjs --check  → 只比对（CI 用），不一致退出码 1
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readmePath = path.join(site, '..', 'README.md');
const outPath = path.join(site, 'src', 'data', 'quickstart.generated.ts');
const HEADING = '## Quickstart (Docker)';

function render() {
  const readme = readFileSync(readmePath, 'utf8');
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

  return `// 由 scripts/sync-quickstart.mjs 从仓库根 README.md 生成——不要手改。
// 改了 README 的 Quickstart 命令后运行：pnpm quickstart:sync
export interface QuickstartEntry {
  kind: 'comment' | 'cmd';
  lines: string[];
}

export const QUICKSTART: QuickstartEntry[] = ${JSON.stringify(entries, null, 2)};
`;
}

const next = render();
if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(outPath, 'utf8');
  } catch {
    // 文件不存在也算不一致
  }
  if (current !== next) {
    console.error('Quickstart 与 README 不一致：在 site/ 下运行 pnpm quickstart:sync 并提交结果。');
    process.exit(1);
  }
  console.log('quickstart: in sync with README');
} else {
  writeFileSync(outPath, next);
  const cmds = JSON.parse(next.slice(next.indexOf('= [') + 2, next.lastIndexOf('];') + 1)).filter((e) => e.kind === 'cmd').length;
  console.log(`quickstart: wrote ${cmds} commands from README → src/data/quickstart.generated.ts`);
}
