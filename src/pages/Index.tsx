import Page, { SectionHead } from '../components/Page';
import ProductShot from '../components/ProductShot';
import StationBoard from '../components/StationBoard';
import Terminal, { say } from '../components/Terminal';
import { QUICKSTART } from '../data/quickstart.generated';
import { GITHUB } from '../consts';
import type { Locale } from '../components/Nav';

const CMDS = QUICKSTART.filter((e) => e.kind === 'cmd');
const terminal = (zh: boolean) => [
  say(zh ? '在 hardesk/ 目录中执行；完整步骤见快速开始' : 'from the hardesk/ directory — the full walkthrough is in the Quickstart'),
  CMDS[0],
  say(zh ? '构建引擎镜像并启动数据库' : 'build the engine image and start the database'),
  CMDS[1], CMDS[2],
  say(zh ? '仅首次运行：准备示例项目并创建管理员' : 'first run only: seed the sample project, then create the administrator'),
  CMDS[3], CMDS[4],
  say(zh ? '启动工作台与引擎，再打开 http://localhost:4319' : 'start the workbench and the engine loop, then open http://localhost:4319'),
  CMDS[5],
];

const COPY = {
  en: {
    alpha: 'Public alpha',
    eyebrow: 'Open-source agent execution engine',
    title: ['Give every issue a legion', 'that actually ships.'],
    lede: 'hardesk runs a team of AI agents on your git repositories. Tasks come in on the board; agents plan, build and review; quality gates and people keep the work on track.',
    quickstart: 'Read the quickstart', github: 'View on GitHub',
    canvas: 'Flow Canvas', board: 'Board',
    boardTitle: 'From issue to delivery, in one place.',
    boardBody: 'See what is moving, what needs a person, and what has shipped. Agents work on real repositories, with gates that make each hand-off visible.',
    pipelines: 'Pipelines you can read, review and version.',
    pipelineBody: 'A workflow is a file in your repository. Build it on the canvas or let an agent draft it, then review the exact nodes and connections before it runs.',
    people: 'People stay in the loop where it matters.',
    peopleBody: 'Human nodes and approval gates stop work for a decision. The rest of the pipeline can keep moving under explicit rules.',
    line: 'The dev line', lineTitle: 'A real workflow, node for node.',
    lineSub: 'This is the development pipeline shipped in the repository. Gates hold for a check or a person.',
    quickstartEyebrow: 'First deployment', quickstartTitle: 'From a clone to a running engine',
    quickstartSub: 'Follow the English Quickstart in the repository. The same commands are shown below.',
    ctaTitle: 'Your backlog is a queue of jobs.',
    ctaBody: 'Give it an engine that reads the ticket, builds the fix, proves it with tests, and waits for your signature.',
    features: 'Explore features', selfhost: 'Self-hosted · AGPL-3.0 · Bring your own model keys',
  },
  'zh-CN': {
    alpha: '公开 Alpha',
    eyebrow: '开源 AI Agent 执行引擎',
    title: ['让一支 AI Agent 团队', '把任务做完。'],
    lede: 'hardesk 在你的 Git 仓库里运行一组 AI Agent。任务进入看板，Agent 负责规划、实现与评审；质量闸和人工审批让工作按规则推进。',
    quickstart: '快速开始（英文）', github: '在 GitHub 查看',
    canvas: '流程画布', board: '任务看板',
    boardTitle: '从 issue 到交付，在一个工作台完成。',
    boardBody: '看板展示正在推进、等待人工决策和已经完成的任务。Agent 操作真实的 Git 仓库，质量闸让每次交接清晰可见。',
    pipelines: '可阅读、可评审、可版本管理的流程。',
    pipelineBody: '工作流就是仓库中的文件。你可以在画布上搭建，也可以让 Agent 起草；运行前，节点和连接都可检查。',
    people: '在关键决策处，由人把关。',
    peopleBody: '人工节点和审批闸会在需要决策时暂停任务；其余流程则按明确规则继续推进。',
    line: '开发工作流', lineTitle: '真实工作流，逐个节点呈现。',
    lineSub: '这是仓库中随产品交付的开发管线。遇到检查或人工审批时，闸门会暂停推进。',
    quickstartEyebrow: '开始部署', quickstartTitle: '从克隆仓库到引擎运行',
    quickstartSub: '目前快速开始文档为英文版。下方命令与仓库中的 README 一致。',
    ctaTitle: '把待办列表变成任务队列。',
    ctaBody: '让引擎读取需求、构建修复、用测试验证，并在需要时等待你的签字。',
    features: '查看功能', selfhost: '自行托管 · AGPL-3.0 · 使用自己的模型密钥',
  },
} as const;

const FACTS = {
  en: [
    ['Open source', 'AGPL-3.0'],
    ['Self-hosted', 'Docker Compose'],
    ['Your keys', 'OpenAI- and Anthropic-compatible endpoints'],
    ['Built with', 'TypeScript · React · Hono · PostgreSQL'],
  ],
  'zh-CN': [
    ['开源协议', 'AGPL-3.0'],
    ['自行托管', 'Docker Compose'],
    ['自带密钥', '兼容 OpenAI 或 Anthropic 的接口'],
    ['技术栈', 'TypeScript · React · Hono · PostgreSQL'],
  ],
};

export default function Index({ locale = 'en' }: { locale?: Locale }) {
  const c = COPY[locale];
  const zh = locale === 'zh-CN';
  return (
    <Page landing locale={locale} current={zh ? '/zh-cn/' : '/'}>
      <section data-od-id="home-hero" className="landing-container landing-hero">
        <div className="landing-kicker"><span>{c.alpha}</span>{c.eyebrow}</div>
        <div className="landing-hero-grid">
          <h1>{c.title[0]} <span>{c.title[1]}</span></h1>
          <div className="landing-intro">
            <p>{c.lede}</p>
            <div className="landing-actions">
              <a href="/docs/" className="landing-button landing-primary">{c.quickstart}</a>
              <a href={GITHUB.repo} className="landing-button">{c.github}</a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="flow-preview" data-od-id="home-canvas" className="landing-night landing-stage">
        <div className="landing-container">
          <h2 id="flow-preview" className="landing-stage-heading">{c.canvas}</h2>
          <ProductShot shot="canvas" locale={locale} />
        </div>
      </section>

      <section data-od-id="home-board" className="landing-container landing-section">
        <div className="landing-board-grid">
          <div>
            <div className="landing-kicker">{c.board}</div>
            <h2 className="landing-title">{c.boardTitle}</h2>
            <p className="landing-description">{c.boardBody}</p>
          </div>
          <ProductShot shot="board" locale={locale} />
        </div>
        <div className="landing-details" data-od-id="home-workflows">
          <article>
            <h2>{c.pipelines}</h2>
            <p>{c.pipelineBody}</p>
          </article>
          <article>
            <h2>{c.people}</h2>
            <p>{c.peopleBody}</p>
          </article>
        </div>
        <div className="landing-line" data-od-id="home-line">
          <SectionHead eyebrow={c.line} title={c.lineTitle} sub={c.lineSub} />
          <StationBoard locale={locale} />
        </div>
      </section>

      <section id="quickstart" data-od-id="home-quickstart" className="landing-night landing-deploy landing-section">
        <div className="landing-container">
          <SectionHead eyebrow={c.quickstartEyebrow} title={c.quickstartTitle} sub={c.quickstartSub} />
          <div className="landing-terminal">
            <Terminal bar={zh ? 'bash — 首次部署' : 'bash — first deployment (README Quickstart)'} entries={terminal(zh)} />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
            {FACTS[locale].map(([head, label]) => (
              <div key={head} className="bg-card px-5 py-5">
                <div className="text-[18px] font-semibold leading-tight text-ink">{head}</div>
                <div className="mt-2 text-[13px] leading-relaxed text-dim">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-od-id="home-cta" className="landing-container landing-cta">
        <h2>{c.ctaTitle}</h2>
        <p>{c.ctaBody}</p>
        <a href={zh ? '/zh-cn/features/' : '/features/'} className="landing-button">{c.features}</a>
        <p className="landing-note">{c.selfhost}</p>
      </section>
    </Page>
  );
}
