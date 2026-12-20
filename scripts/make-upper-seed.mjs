// Writes supabase/seed_upper_floors.sql: floor 5 + the traced rooms of floors 1-5 as unverified locations.
// NOT applied automatically. Review it, then run it in the Supabase SQL Editor when you decide to release.
import { plans } from "../src/map/plans.js";
import fs from "fs";
const q = (rows, t, cols) => `insert into ${t} (${cols}) select ${cols} from json_populate_recordset(null::${t}, '${JSON.stringify(rows).replace(/'/g, "''")}') on conflict do nothing;\n`;
const floors = [1, 2, 3, 4, 5].map((n) => ({ id: "f" + n, name: "Floor " + n, w: 100, h: 108, bg: [], sort: n }));
const locs = [];
for (const n of [1, 2, 3, 4, 5]) { const p = plans["f" + n]; p.meta.forEach((m) => { const r = p.rooms[m.id]; locs.push({ id: m.id, floor_id: m.floorId, name: m.name, type: m.type, x: r.x, y: r.y, w: r.w, h: r.h, verified: false,
  info: "Traced from a hand-drawn floor-plan sketch. Verify on site." + (p.uncertain[m.id] ? " Uncertain: " + p.uncertain[m.id] : "") }); }); }
fs.writeFileSync(new URL("../supabase/seed_upper_floors.sql", import.meta.url),
  "-- Floors 1-5 rooms traced from the PDF sketches. Review before running. Safe to re-run (on conflict do nothing).\n" + q(floors, "floors", "id,name,w,h,bg,sort") + q(locs, "locations", "id,floor_id,name,type,x,y,w,h,info,verified"));
console.log(locs.length, "locations");
