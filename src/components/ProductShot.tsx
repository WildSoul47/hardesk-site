import type { Locale } from './Nav';

const SHOTS = {
  canvas: { src: '/shots/flow-canvas.png', height: 700 },
  board: { src: '/shots/board.png', height: 590 },
} as const;

type Shot = keyof typeof SHOTS;

const COPY = {
  en: {
    fullSize: 'View full size',
    canvas: {
      label: 'Flow Canvas',
      alt: 'Flow Canvas showing six connected nodes, from intake through human approval to completion.',
      caption: 'Hardesk Flow Canvas in English. Demo workflow.',
    },
    board: {
      label: 'Board',
      alt: 'Board showing task statuses, approval gates and sample project statistics.',
      caption: 'Hardesk Board in English. Demo tasks and figures.',
    },
  },
  'zh-CN': {
    fullSize: '查看原图',
    canvas: {
      label: '流程画布',
      alt: '流程画布显示从进件、规划到人工签字与完成的六个连线节点。',
      caption: 'Hardesk 英文流程画布，工作流为演示数据。',
    },
    board: {
      label: '任务看板',
      alt: '任务看板显示示例任务、审批状态和项目统计。',
      caption: 'Hardesk 英文看板，任务与数字为演示数据。',
    },
  },
} as const;

export default function ProductShot({ shot, locale }: { shot: Shot; locale: Locale }) {
  const { src, height } = SHOTS[shot];
  const { label, alt, caption } = COPY[locale][shot];
  const { fullSize } = COPY[locale];
  const board = shot === 'board';
  return (
    <figure className="landing-figure">
      <div className={board ? 'landing-matte landing-matte--board' : 'landing-matte'}>
        <img src={src} width={1440} height={height} alt={alt} loading={board ? 'lazy' : undefined} fetchPriority={board ? undefined : 'high'} />
      </div>
      <figcaption className="landing-figcaption">
        <span>{caption}</span>
        <a className="landing-text-link" href={src} aria-label={`${fullSize} · ${label}`}>
          {fullSize} <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}
