import { shapeOf } from "./plans.js";

const kind = (r) => r.type.toLowerCase().replace(/[^a-z]/g, "");
const text = (r, k) => (k === "lift" ? "L" : k === "stairs" ? "" : k === "study" ? "Study Room" : k === "washroom" ? (/girl/i.test(r.name) ? "♀ Girls" : "♂ Boys") : r.name.replace(/^Room /, ""));
const box = (o) => ({ x: o.x, y: o.y, width: o.w, height: o.h });
const order = { openarea: 0, water: 0 };
const base = (k) => k === "openarea" || k === "water";

function Room({ r, me, dest, onPick }) {
  const s = shapeOf(r), k = kind(r), t = text(r, k);
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  const fs = base(k) ? 2.6 : Math.max(0.9, Math.min(1.9, s.w / (Math.max(t.length, 1) * 0.65), s.h * 0.55));
  const cls = `g-room g-${k}${s.src === "sketch" ? "" : s.src === "partial" ? " g-part" : " g-db"}${r.id === me ? " cur" : ""}${r.id === dest ? " dst" : ""}`;
  const outer = r.name === "Main Entrance" ? "Main Entrance" : r.id === "ganesh" ? "Ganesh idol" : null;
  return (
    <g className={cls} tabIndex="0" role="button" aria-label={r.name} onClick={() => onPick(r.id)} onKeyDown={(e) => e.key === "Enter" && onPick(r.id)}>
      {k === "water" ? <ellipse cx={cx} cy={cy} rx={s.w / 2} ry={s.h / 2} /> : <rect x={s.x} y={s.y} width={s.w} height={s.h} />}
      {k === "stairs" && <rect className="g-steps" x={s.x} y={s.y} width={s.w} height={s.h} fill="url(#p-stairs)" />}
      {t && !outer && <text className="glbl" x={cx} y={cy + fs * 0.35} fontSize={fs}>{t}</text>}
      {k === "openarea" && <text className="glbl sub" x={cx} y={cy + 4} fontSize="1.3">Open to sky. Four corner openings.</text>}
      {outer && <text className="glbl" x={cx} y={s.y + s.h + 1.8} fontSize={r.id === "ganesh" ? 1.3 : 1.8}>{outer}</text>}
    </g>
  );
}

export default function FloorPlan({ plan, rooms, me, dest, onPick }) {
  const up = !!plan.upper;
  const sorted = [...rooms].sort((a, b) => (order[kind(a)] ?? 1) - (order[kind(b)] ?? 1));
  const props = { me, dest, onPick };
  const T = plan.terrace;
  return (
    <g>
      <defs>
        <pattern id="p-stairs" width="0.9" height="0.9" patternUnits="userSpaceOnUse"><path d="M.45 0V.9" /></pattern>
        <pattern id="p-shaft" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><path d="M0 0L1.6 1.6M1.6 0L0 1.6" /></pattern>
        <pattern id="p-terrace" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 2.4L2.4 0" /></pattern>
      </defs>
      {plan.quad && <g className="g-quadup"><rect {...box(plan.quad)} /><text className="glbl sub" x={plan.quad.x + plan.quad.w / 2} y={plan.quad.y + plan.quad.h / 2} fontSize="2.4">Quadrangle</text></g>}
      {sorted.filter((r) => base(kind(r))).map((r) => <Room key={r.id} r={r} {...props} />)}
      {plan.corridors.map((c, i) => <rect key={i} className="g-corr" {...box(c)} />)}
      {T && (
        <g className="g-terrace" role="img" aria-label={T.label}>
          <polygon points={T.pts.map((p) => p.join(",")).join(" ")} />
          <polygon points={T.pts.map((p) => p.join(",")).join(" ")} fill="url(#p-terrace)" />
          <text className="glbl" x={(Math.min(...T.pts.map((p) => p[0])) + Math.max(...T.pts.map((p) => p[0]))) / 2} y={(Math.min(...T.pts.map((p) => p[1])) + Math.max(...T.pts.map((p) => p[1]))) / 2} fontSize="3">{T.label}</text>
        </g>
      )}
      {plan.shafts.map((s, i) => up
        ? <g key={i} className="g-void"><rect {...box(s)} /><rect {...box(s)} fill="url(#p-shaft)" /></g>
        : <rect key={i} className="g-shaft" {...box(s)} fill="url(#p-shaft)" />)}
      {sorted.filter((r) => !base(kind(r))).map((r) => <Room key={r.id} r={r} {...props} />)}
      {plan.unknown.map((s, i) => <g key={i} className="g-unknown"><rect {...box(s)} /><text className="glbl" x={s.x + s.w / 2} y={s.y + s.h / 2 + 0.6} fontSize="1.6">?</text></g>)}
      {(plan.walls || []).map((w, i) => <line key={i} className={`g-wall ${w.t}`} {...w} />)}
      {(plan.openings || []).map((o, i) => <rect key={i} className="g-open" {...box(o)} />)}
    </g>
  );
}
