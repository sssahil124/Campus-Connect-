// Shared helpers for the upper-floor plans.
export const K = 100 / 1810; // ground-floor sketch: 100 map units = 1810 px
export const u = (n) => +(n * K).toFixed(2);

// Each upper-floor sketch is a separate photo. Every page is converted with ONE uniform scale s (so room proportions stay as
// drawn) and anchored so that its quadrangle's top-left corner sits where the ground floor's does. That keeps floors stacked.
export function page(q, s) {
  const pt = (x, y) => [u(318 + (x - q[0]) * s), u(835 + (y - q[1]) * s)];
  const R = (x1, y1, x2, y2) => { const [a, b] = pt(x1, y1), [c, d] = pt(x2, y2); return { x: a, y: b, w: +(c - a).toFixed(2), h: +(d - b).toFixed(2) }; };
  R.pt = pt;
  return R;
}

// c.rooms: [number, x1, y1, x2, y2]   c.fac: [type, key, name, x1, y1, x2, y2]   others: [x1, y1, x2, y2]
export function build(n, q, s, c) {
  const R = page(q, s), rooms = {}, meta = [];
  const add = (id, name, type, a) => { rooms[id] = R(...a); meta.push({ id, floorId: "f" + n, name, type }); };
  (c.rooms || []).forEach(([num, ...a]) => add("r" + num, "Room " + num, "Room", a));
  (c.fac || []).forEach(([type, key, name, ...a]) => add(`f${n}-${key}`, name, type, a));
  const list = (k) => (c[k] || []).map((a) => R(...a));
  const p = { n, upper: true, rooms, meta, uncertain: c.uncertain || {}, note: c.note || "", quad: c.quad && R(...c.quad),
    shafts: list("shafts"), corridors: list("corr"), unknown: list("unk").map((r) => ({ ...r, n: "?" })) };
  if (c.terrace) p.terrace = { pts: c.terrace.map(([x, y]) => R.pt(x, y)), label: "Restricted Terrace — No Student Access" };
  const xs = [], ys = [];
  [...Object.values(rooms), ...p.shafts, ...p.corridors, ...p.unknown, ...(p.quad ? [p.quad] : [])].forEach((r) => { xs.push(r.x, r.x + r.w); ys.push(r.y, r.y + r.h); });
  (p.terrace ? p.terrace.pts : []).forEach(([x, y]) => { xs.push(x); ys.push(y); });
  const x0 = Math.min(...xs) - 2, y0 = Math.min(...ys) - 2;
  p.view = { x0: +x0.toFixed(2), y0: +y0.toFixed(2), w: +(Math.max(...xs) + 2 - x0).toFixed(2), h: +(Math.max(...ys) + 2 - y0).toFixed(2) };
  return p;
}
