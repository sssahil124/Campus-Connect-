// Registry of floor plans + the shape lookup used by the map. Floor id -> plan.
import data from "../data.js";
import { ground } from "./ground.js";
import { u } from "./util.js";
import first from "./first.js";
import second from "./second.js";
import third from "./third.js";
import fourth from "./fourth.js";
import fifth from "./fifth.js";

export const plans = { f0: ground, f1: first, f2: second, f3: third, f4: fourth, f5: fifth };
const SY = ground.h / 108; // old database coordinates used a 100 x 108 space
const WING_X = u(1750);

export const floorView = (fid) => (fid === "f0" ? { x0: 0, y0: 0, w: ground.w, h: ground.h } : plans[fid]?.view || { x0: 0, y0: 0, w: 100, h: 108 });
export const onTracedPlan = (id, floorId) => !!plans[floorId]?.rooms[id];

// Outline of a location. src: sketch (traced), partial (only part visible), database (approximate, old coordinates).
export function shapeOf(r) {
  const pl = plans[r.floorId], g = pl && pl.rooms[r.id];
  if (g) return { ...g, src: pl.partial?.includes(r.id) ? "partial" : "sketch" };
  const s = { x: Number(r.x) || 0, y: (Number(r.y) || 0) * SY, w: Number(r.w) || 3, h: (Number(r.h) || 3) * SY, src: "database" };
  if (r.floorId === "f0" && ground.rightWing.includes(r.id)) { s.x = WING_X; s.w = +(100 - WING_X).toFixed(2); }
  return s;
}

// Upper-floor rooms are not in the database yet: add them (and floor 5) in the browser only. Database rows win when they exist.
export function mergePlans() {
  for (const n of [1, 2, 3, 4, 5]) {
    const id = "f" + n;
    if (!data.floors.some((f) => f.id === id)) data.floors.push({ id, name: "Floor " + n, w: 100, h: 108, bg: [] });
    plans[id].meta.forEach((m) => {
      if (!data.rooms.some((r) => r.id === m.id)) data.rooms.push({ ...m, info: "Traced from a hand-drawn floor-plan sketch. Not yet in the database.", verified: false, _plan: true });
    });
  }
  data.floors.sort((a, b) => a.id.localeCompare(b.id));
}
