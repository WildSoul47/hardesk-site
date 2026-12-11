import Page, { SectionHead } from '../components/Page';
import ProductShot from '../components/ProductShot';
import StationBoard from '../components/StationBoard';
import { GITHUB } from '../consts';
import type { Locale } from '../components/Nav';

const COPY = {
  en: {
    eyebrow: 'Features', title: 'An execution engine for work that has to ship.',
    lede: 'A real workbench for assigning a team of agents to real repositories—with visible workflow, checkpoints and human sign-off.',
    canvas: 'Flow Canvas', boardLabel: 'Board',
    flow: 'Shape the work before it runs.',
    flowBody: 'The Flow Canvas edits the same workflow files that live in your repository. Connect agent, script and human nodes; review the paths and gates before tasks enter the line.',
    board: 'See every task move.',
    boardBody: 'The Board shows active work, reviews and human waits together. Each task runs in its own worktree; delivery and gate state stay visible as work progresses.',
    gates: 'Quality gates are part of the workflow.',
    gatesBody: 'Self-check, review, design review and rerun steps make evidence visible before the merge gate. Human approval is explicit—not implied by a green status.',
    line: 'The dev workflow', lineTitle: 'The pipeline this repository ships with',
    lineSub: 'Every step below is defined in the workflow file. Gates pause the task for a check or a person.',
    alphaLabel: 'Public alpha', alpha: 'Still experimental',
    alphaBody: 'AR-assisted workflow design, MCP calls for Pi planning agents, and the currently supported outlet kinds are documented in the repository. This is an early public alpha; inspect the code and workflow files before relying on it.',
    source: 'Review the source',
  },
  'zh-CN': {
    eyebrow: '产品功能', title: '为必须交付的工作而设计的执行引擎。',
    lede: '一套真实工作台，把 AI Agent 团队派到真实代码仓库中；工作流、检查点和人工签字都清晰可见。',
    canvas: '流程画布', boardLabel: '任务看板',
    flow: '先设计流程，再开始执行。',
    flowBody: 'Flow Canvas 编辑的就是仓库中的工作流文件。连接 Agent、脚本和人工节点；任务进入管线前，可以先检查路径和质量闸。',
    board: '看见每项任务如何推进。',
    boardBody: 'Board 将施工、评审和等待人工决策的任务放在一起。每个任务在独立 worktree 中运行；交付和闸门状态随进度呈现。',
    gates: '质量闸是工作流的一部分。',
    gatesBody: '自检、评审、设计评审和复验会在合并闸前显式呈现依据。人工审批必须由人明确签字，而不是用绿色状态暗示。',
    line: '开发工作流', lineTitle: '仓库中随产品交付的管线',
    lineSub: '下面的每一步都定义在工作流文件里。遇到检查或人工决策时，闸门会暂停任务。',
    alphaLabel: '公开 Alpha', alpha: '仍处于实验阶段',
    alphaBody: 'AR 辅助设计工作流、面向 Pi 规划 Agent 的 MCP 调用，以及当前支持的出口类型，均以仓库说明为准。这是早期公开 Alpha；依赖前请先检查代码和工作流文件。',
    source: '查看源代码',
  },
} as const;

export default function Features({ locale = 'en' }: { locale?: Locale }) {
  const c = COPY[locale];
  return (
    <Page landing current={locale === 'zh-CN' ? '/zh-cn/features/' : '/features/'} locale={locale}>
      <section data-od-id="features-hero" className="landing-hero landing-container">
        <div className="landing-kicker">{c.eyebrow}</div>
        <h1>{c.title}</h1>
        <p className="landing-description">{c.lede}</p>
      </section>

      <section data-od-id="features-flow" className="landing-night landing-feature-stage">
        <div className="landing-container">
          <div className="landing-feature-grid">
            <div>
              <div className="landing-kicker">{c.canvas}</div>
              <h2 className="landing-title">{c.flow}</h2>
            </div>
            <p className="landing-description">{c.flowBody}</p>
          </div>
          <ProductShot shot="canvas" locale={locale} />
        </div>
      </section>

      <section data-od-id="features-board" className="landing-section landing-container">
        <div className="landing-board-grid">
          <div>
            <div className="landing-kicker">{c.boardLabel}</div>
            <h2 className="landing-title">{c.board}</h2>
            <p className="landing-description">{c.boardBody}</p>
          </div>
          <ProductShot shot="board" locale={locale} />
        </div>
        <div className="landing-details" data-od-id="features-gates">
          <h2>{c.gates}</h2>
          <p className="text-[17px] leading-relaxed">{c.gatesBody}</p>
        </div>
        <div className="landing-line" data-od-id="features-line">
          <SectionHead eyebrow={c.line} title={c.lineTitle} sub={c.lineSub} />
          <StationBoard locale={locale} />
        </div>
        <div className="landing-alpha" data-od-id="features-alpha">
          <div className="max-w-[760px]">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-dim">{c.alphaLabel}</div>
            <h2 className="mb-3 text-[26px] font-semibold tracking-[-0.03em]">{c.alpha}</h2>
            <p className="mb-5 text-[16px] leading-relaxed text-dim">{c.alphaBody}</p>
            <a className="inline-flex min-h-8 items-center font-semibold text-ink underline underline-offset-4" href={GITHUB.repo}>
              {c.source} →
            </a>
          </div>
        </div>
      </section>
    </Page>
  );
}
