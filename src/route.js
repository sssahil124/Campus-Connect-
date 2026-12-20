import data from "./data.js";
export const room = (id) => data.rooms.find((r) => r.id === id);
import { shapeOf } from "./map/ground.js";
export const centre = (r) => { const s = shapeOf(r); return [s.x + s.w / 2, s.y + s.h / 2]; };

// Shortest path (Dijkstra) over data.links = [{ a: roomId, b: roomId }]
export function findPath(start, end) {
  const dist = { [start]: 0 }, prev = {}, done = new Set();
  for (;;) {
    const u = Object.keys(dist).filter((k) => !done.has(k)).sort((a, b) => dist[a] - dist[b])[0];
    if (!u) return null;
    if (u === end) break;
    done.add(u);
    for (const l of data.links) {
      const n = l.a === u ? l.b : l.b === u ? l.a : null;
      if (!n || !room(n)) continue;
      const [x1, y1] = centre(room(u)), [x2, y2] = centre(room(n));
      const d = dist[u] + Math.hypot(x2 - x1, y2 - y1);
      if (dist[n] === undefined || d < dist[n]) { dist[n] = d; prev[n] = u; }
    }
  }
  const path = [end];
  while (path[0] !== start) path.unshift(prev[path[0]]);
  return path;
}
