import { Fragment } from 'react';
import CodeBlock, { C, P } from './CodeBlock';
import type { QuickstartEntry } from '../data/quickstart.generated';

// 终端块：把 Quickstart 条目渲染成航海日志打印条——注释灰、提示符蓝、命令墨
export default function Terminal({ bar, entries }: { bar: string; entries: QuickstartEntry[] }) {
  return (
    <CodeBlock bar={bar}>
      {entries.map((e, i) =>
        e.kind === 'comment' ? (
          <C key={i}>{`# ${e.lines.join(' ')}\n`}</C>
        ) : (
          <Fragment key={i}>
            <P>$ </P>
            {e.lines.map((l, j) => (j === 0 ? l : `    ${l}`))}
            {'\n'}
          </Fragment>
        ),
      )}
    </CodeBlock>
  );
}

// 手写的条目（README 正文里提到、但不在 Quickstart 代码块里的命令）
export const cmd =
  (...lines: string[]): QuickstartEntry =>
  ({ kind: 'cmd', lines });
export const say =
  (text: string): QuickstartEntry =>
  ({ kind: 'comment', lines: [text] });
