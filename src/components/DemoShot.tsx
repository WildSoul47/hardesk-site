import { DEV_LINE } from './StationBoard';

// 首页演示区：工作台的 CSS 复刻——真 hardesk 是 React 做的，这里用 React+CSS 复刻它的活相
// （含真品签名 conic-gradient 旋转激活灯）。纯 CSS 动画，构建期渲染照跑，零客户端 JS、零素材。
// 图里的页面名与状态词全部取自产品真实词条（frontend/src/locales/langs/en-us）；任务行是示意的样例数据。
const RAIL = [
  'Board',
  'Flow Canvas',
  'Merge Graph',
  'Daily Report',
  'Cost Insights',
  'Agent Settings',
  'Chat',
  'Autonomous Loop',
  'Knowledge',
  'Ports',
  'Members',
  'Platform Settings',
];

type Tone = 'ok' | 'hold' | 'idle' | 'live';
// from：这一行从哪个断点开始显示（窄屏放不下就少画几行）
const ROWS: { title: string; chip: string; tone: Tone; from: 'base' | 'sm' | 'lg' }[] = [
  { title: 'Add YY feature to page XX', chip: 'Merged', tone: 'ok', from: 'base' },
  { title: 'Fix merge-graph test', chip: 'Awaiting sign-off', tone: 'hold', from: 'base' },
  { title: 'Loop cap after sign-off', chip: 'Implementing', tone: 'live', from: 'base' },
  { title: 'Draft release notes', chip: 'Reviewing', tone: 'live', from: 'sm' },
  { title: 'Update self-host docs', chip: 'Intake', tone: 'idle', from: 'sm' },
  { title: 'Harden verdict parser', chip: 'Planning', tone: 'idle', from: 'lg' },
  { title: 'Split onboarding flow', chip: 'Awaiting decompose', tone: 'hold', from: 'lg' },
  { title: 'Wire sample project', chip: 'Merged', tone: 'ok', from: 'lg' },
];
const SHOW = { base: 'flex', sm: 'hidden sm:flex', lg: 'hidden lg:flex' };
const DOT: Record<Tone, string> = {
  ok: 'bg-ok',
  hold: 'border-[1.5px] border-dashed border-warn',
  idle: 'bg-faint/40',
  live: '',
};
const CHIP: Record<Tone, string> = {
  ok: 'bg-ok/10 text-ok',
  hold: 'bg-warn/10 text-warn',
  idle: 'bg-soft text-dim',
  live: 'bg-accent/10 text-accent-soft',
};
// 底部工位条同理：始终画主干，闸和次要工位从宽屏起补齐
const STATIONS: [string, 'base' | 'sm' | 'lg'][] = [
  ['Intake', 'base'],
  ['Scout', 'sm'],
  ['PM', 'base'],
  ['Decompose', 'lg'],
  ['Plan', 'lg'],
  ['TDD build', 'base'],
  ['Self-check', 'lg'],
  ['Review', 'sm'],
  ['Design review', 'lg'],
  ['Rerun', 'lg'],
  ['Merge', 'sm'],
  ['Done', 'base'],
];
const GATE = new Set(DEV_LINE.filter((s) => s.gate).map((s) => s.label));

export default function DemoShot() {
  return (
    <section data-od-id="home-demo" className="border-b border-line py-14">
      {/* 暂停开关的原生 checkbox：零 JS 满足「自动播放超 5 秒的动效必须可暂停」 */}
      <input type="checkbox" id="demo-pause" className="demo-pause" />
      <div className="mb-3 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-dim">
        <span className="inline-block h-[9px] w-[9px] rounded-[2px] bg-accent" aria-hidden="true" />
        The workbench
      </div>
      <h2 className="mb-3 font-mono text-[24px] font-bold leading-tight tracking-tight sm:text-[30px]">Watch the legion work</h2>
      <p className="mb-4 max-w-[640px] text-[16px] leading-relaxed text-dim">
        Every task becomes a row on the board: statuses change as agents take work, gates hold for a signature, and
        costs are recorded per station and model.
      </p>
      <div className="demo-pause-row mb-4">
        <label htmlFor="demo-pause" className="demo-pause-label">
          <span className="when-playing">Pause animation</span>
          <span className="when-paused">Play animation</span>
        </label>
      </div>
      <figure
        className="demo-figure overflow-hidden rounded-lg border border-line bg-card"
        role="img"
        aria-label="Illustration of the hardesk workbench: a sidebar listing Board, Flow Canvas and the other pages, a task list with statuses such as Merged, Awaiting sign-off and Implementing, and the dev pipeline's stations lighting up in turn."
      >
        <div aria-hidden="true">
          {/* 浏览器窗框 */}
          <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-2">
            <span className="flex gap-1.5">
              <span className="h-[9px] w-[9px] rounded-full bg-line" />
              <span className="h-[9px] w-[9px] rounded-full bg-line" />
              <span className="h-[9px] w-[9px] rounded-full bg-line" />
            </span>
            <span className="ml-2 font-mono text-[12px] text-dim">hardesk — Board</span>
            <span className="ml-auto hidden items-center gap-1.5 font-mono text-[12px] text-ok sm:flex">
              <span className="h-2 w-2 rounded-full bg-ok" />
              Engine running
            </span>
          </div>

          {/* 工作台本体：左导航轨 + 看板列表 + 底部工位条 */}
          <div className="flex min-h-[200px] w-full text-left sm:min-h-[300px] lg:min-h-[380px]">
            <div className="hidden w-[164px] shrink-0 flex-col gap-1 border-r border-line bg-soft/60 p-3 sm:flex">
              {RAIL.map((n, i) => (
                <span
                  key={n}
                  className={`truncate rounded px-2 py-1 font-mono text-[12px] ${
                    i === 0 ? 'bg-card font-semibold text-ink shadow-[inset_2px_0_0_var(--color-accent)]' : 'text-faint'
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
              <div className="grid content-start">
                <div className="flex items-center gap-3 border-b border-line pb-2 font-mono text-[12px] uppercase tracking-wide text-faint">
                  <span className="w-3.5 shrink-0" />
                  <span>Task</span>
                  <span className="ml-auto">Status</span>
                </div>
                {ROWS.map((r) => (
                  <div key={r.title} className={`${SHOW[r.from]} items-center gap-3 border-b border-linesoft py-2`}>
                    {r.tone === 'live' ? (
                      // 真品签名：激活工位的 conic-gradient 旋转灯
                      <span className="demo-spin h-3 w-3 shrink-0 rounded-full" />
                    ) : (
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[r.tone]}`} />
                    )}
                    <span className="min-w-0 truncate text-[12px] text-ink">{r.title}</span>
                    <span className={`ml-auto shrink-0 rounded-[3px] px-1.5 py-0.5 font-mono text-[12px] ${CHIP[r.tone]}`}>{r.chip}</span>
                  </div>
                ))}
              </div>
              {/* 底部工位条：信号灯巡点亮 + 任务芯片巡游 */}
              <div className="relative">
                <div className="station-strip flex items-center justify-between border-t border-line pt-3.5">
                  {STATIONS.map(([label, from]) => (
                    <span key={label} className={`${SHOW[from]} flex-col items-center gap-1.5`}>
                      <span className="demo-lamp h-2.5 w-2.5 rounded-full bg-ok" />
                      <span className={`font-mono text-[12px] ${GATE.has(label) ? 'text-warn' : 'text-dim'}`}>{label}</span>
                    </span>
                  ))}
                </div>
                <span className="demo-chip absolute -top-[7px] rounded-[3px] bg-accent px-1.5 py-[1px] font-mono text-[12px] text-white">task</span>
              </div>
            </div>
          </div>
        </div>
      </figure>
      <p className="mt-3 text-[14px] leading-relaxed text-faint">
        An illustration of the workbench: page names and statuses are the product's own; the task rows are sample data.
      </p>
    </section>
  );
}
