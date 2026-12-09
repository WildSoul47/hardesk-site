import type { ReactNode } from 'react';

// 航海日志打印条：纸底+墨等宽字（全站无深色——2026-11-16 用户指令）
export default function CodeBlock({ bar, children }: { bar: string; children: ReactNode }) {
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-line">
      <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-2 font-mono text-[12px] leading-normal text-faint">
        <span className="h-[7px] w-[7px] rounded-full bg-ok" aria-hidden="true" />
        {bar}
      </div>
      <pre className="overflow-x-auto bg-panel px-4 py-4 font-mono leading-[1.7] text-paneltext">{children}</pre>
    </div>
  );
}

export const C = ({ children }: { children: ReactNode }) => <span className="text-faint">{children}</span>;
export const P = ({ children }: { children: ReactNode }) => <span className="text-accent-soft font-semibold">{children}</span>;
export const S = ({ children }: { children: ReactNode }) => <span className="text-ok">{children}</span>;
export const K = ({ children }: { children: ReactNode }) => <span className="text-warn">{children}</span>;
