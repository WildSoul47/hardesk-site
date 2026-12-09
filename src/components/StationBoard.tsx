// 签名件：工位状态板——workflows/dev.json 的开发线渲染成机舱铭牌+信号灯
// 站位=绿灯实心；闸位=琥珀虚线圈（等人或执行闸）。结构即产品真相，非装饰。
export const DEV_LINE = [
  { label: 'Intake' },
  { label: 'Scout' },
  { label: 'PM' },
  { label: 'Decompose', gate: true },
  { label: 'Plan' },
  { label: 'TDD build' },
  { label: 'Self-check', gate: true },
  { label: 'Review' },
  { label: 'Design review' },
  { label: 'Rerun', gate: true },
  { label: 'Merge', gate: true },
  { label: 'Done' },
];

// 十二项一行放不下（字体一换宽度就变），固定断成两排：前排建设，后排校验与合并
const SPLIT_AT = DEV_LINE.findIndex((s) => s.label === 'Self-check');

export default function StationBoard() {
  return (
    <div
      className="station-board"
      role="img"
      aria-label="The dev pipeline as shipped: intake, scout, PM, decompose gate, plan, TDD build, self-check gate, review, design review, rerun gate, merge gate, done"
    >
      {DEV_LINE.map((s, i) => (
        <span key={s.label} className="contents">
          {i === SPLIT_AT && <span className="sb-break" aria-hidden="true" />}
          {i > 0 && i !== SPLIT_AT && (
            <span className="sb-arrow" aria-hidden="true">
              ▸
            </span>
          )}
          <span className={`sb-item ${s.gate ? 'gate' : ''}`}>
            <span className="sb-dot" aria-hidden="true" />
            {s.label}
          </span>
        </span>
      ))}
    </div>
  );
}
