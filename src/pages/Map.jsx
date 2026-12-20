import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import data from "../data.js";
import FloorPlan from "../map/FloorPlan.jsx";
import { plans, shapeOf, floorView } from "../map/plans.js";
import { resolveQr } from "../supabase.js";
import { room, centre, findPath } from "../route.js";

const SRC = {
  sketch: "Position traced from the sketch.",
  partial: "Only partly visible in the sketch (cut off at the right edge). Position is approximate.",
  database: "Approximate position inherited from older database coordinates. Not traced from the sketch.",
};
const UPPER = "Traced from the hand-drawn sketch. Outer edges of the side wings are cut off in the photo, so widths there are approximate.";
const HATCH = "repeating-linear-gradient(45deg,#8a9a9e 0 2px,#fff 2px 5px)";
const bg = (c, x = {}) => ({ background: c, ...x });
function legend(fid) {
  if (fid === "f0") return [[bg("#f1ece0"), "Corridor (approx.)"], [bg("#dcebd8"), "Open quadrangle"], [bg("#10232a", { height: 4 }), "Full-height wall"], [{ borderTop: "2px dashed #10232a", height: 0 }, "Low wall, about 5 ft"],
    [bg(HATCH), "Ventilation shaft, open to sky"], [bg("#e4e4e4", { borderStyle: "dashed" }), "Unlabelled space"], [bg("#fff8e6", { borderStyle: "dashed", borderColor: "#b7791f" }), "Partly visible in sketch"], [bg("#f0f0f0", { borderStyle: "dashed", borderColor: "#777" }), "Approximate (old database position)"]];
  const l = [[bg("#f1ece0"), "Corridor (approx.)"], [bg("#e9f2e6"), "Quadrangle"], [bg(HATCH, { backgroundColor: "#cdd4d5" }), "Ventilation void: open to sky, not walkable"], [bg("#ffe1b8"), "Lift / stairs"], [bg("#e6e1f2"), "Washroom"], [bg("#e4e4e4", { borderStyle: "dashed" }), "Unlabelled space"]];
  if (fid === "f4") l.push([bg("#dcebf9"), "Study room"]);
  if (fid === "f5") l.push([bg("repeating-linear-gradient(45deg,#d9544b 0 2px,#fde8e6 2px 5px)", { borderColor: "#b42318" }), "Restricted terrace: no student access"]);
  return l;
}

const floorFor = (fid) => ({ ...(data.floors.find((f) => f.id === fid) || data.floors[0]), ...floorView(fid) });
const clampFor = (fl) => (v) => {
  const s = Math.max(1, Math.min(6, v.s));
  return { s, x: Math.max(fl.x0, Math.min(v.x, fl.x0 + fl.w - fl.w / s)), y: Math.max(fl.y0, Math.min(v.y, fl.y0 + fl.h - fl.h / s)) };
};
const resetFor = (fl) => ({ s: 1, x: fl.x0, y: fl.y0 });

export default function Map() {
  const { id } = useParams(); // set when a QR code is scanned
  const [me, setMe] = useState("");
  const [dest, setDest] = useState("");
  const [query, setQuery] = useState("");
  const [fid, setFid] = useState(data.floors[0].id);
  const [bad, setBad] = useState(false);
  const floor = floorFor(fid), clamp = clampFor(floor), plan = plans[fid];
  const [view, setView] = useState(() => resetFor(floor));
  const svg = useRef(null), drag = useRef(null), moved = useRef(0);
  const showFloor = (f) => { setFid(f); setView(resetFor(floorFor(f))); };

  useEffect(() => {
    let off = false;
    setMe(""); setDest(""); setBad(false);
    resolveQr(id).then((loc) => {
      if (off) return;
      const r = loc && room(loc);
      if (r) { setMe(loc); showFloor(r.floorId); } else setBad(!!id);
    });
    return () => { off = true; };
  }, [id]);
  useEffect(() => {
    const el = svg.current;
    const wheel = (e) => { e.preventDefault(); setView((v) => clamp({ ...v, s: v.s * (e.deltaY < 0 ? 1.15 : 0.87) })); };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [fid]);

  const here = room(me), there = room(dest);
  const sameFloor = here && there && here.floorId === there.floorId;
  const path = sameFloor ? findPath(me, dest) : null;
  const floorRooms = data.rooms.filter((r) => r.floorId === fid);
  const draft = floorRooms.some((r) => r._s || r._plan || r.verified === false);
  const fname = (f) => data.floors.find((x) => x.id === f)?.name;
  const hits = query ? data.rooms.filter((r) => `${r.name} ${r.type}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8) : [];
  const zoom = (k) => setView((v) => clamp({ ...v, s: v.s * k }));

  // Select a location, switch to its floor and zoom to it.
  const goTo = (rid) => {
    const rr = room(rid);
    if (!rr) return;
    const fl = floorFor(rr.floorId), sh = shapeOf(rr), z = 2;
    setDest(rid); setFid(rr.floorId);
    setView(clampFor(fl)({ s: z, x: sh.x + sh.w / 2 - fl.w / (2 * z), y: sh.y + sh.h / 2 - fl.h / (2 * z) }));
  };
  const pick = (rid) => { if (moved.current < 6) goTo(rid); };
  const move = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    const k = floor.w / view.s / svg.current.getBoundingClientRect().width;
    moved.current += Math.abs(dx) + Math.abs(dy);
    drag.current = { x: e.clientX, y: e.clientY };
    setView((v) => clamp({ ...v, x: v.x - dx * k, y: v.y - dy * k }));
  };
  const marker = (r, label, colour) => r && (
    <g pointerEvents="none">
      <circle cx={centre(r)[0]} cy={centre(r)[1]} r="1.5" fill={colour} stroke="#fff" strokeWidth=".4" />
      <text className="lbl" x={centre(r)[0]} y={centre(r)[1] - 3.4}>{label}</text>
    </g>
  );
  const note = there && (fid === there.floorId || true) && (there.floorId === "f0" ? SRC[shapeOf(there).src] : plans[there.floorId]?.uncertain[there.id] ? `Uncertain: ${plans[there.floorId].uncertain[there.id]}` : UPPER);

  return (
    <>
      <h2>Indoor map: {floor.name}</h2>
      {bad && <div className="banner">This QR code’s location was not found. Please tell an administrator.</div>}
      {draft && <span className="tag sample">DRAFT, traced from hand-drawn sketches. Verify on site.</span>}
      <label>My location
        <select value={me} onChange={(e) => { setMe(e.target.value); const r = room(e.target.value); if (r) showFloor(r.floorId); }}>
          <option value="">Scan a QR code or choose…</option>
          {data.floors.map((f) => <optgroup key={f.id} label={f.name}>
            {data.rooms.filter((r) => r.floorId === f.id && !["Water", "Open area"].includes(r.type)).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </optgroup>)}
        </select>
      </label>
      <input type="search" aria-label="Search destination" placeholder="Search a room on any floor…" value={query} onChange={(e) => setQuery(e.target.value)} />
      {hits.map((r) => <button key={r.id} className="hit" onClick={() => { goTo(r.id); setQuery(""); }}>{r.name} ({fname(r.floorId)})</button>)}
      <div className="row">
        <button className="sec" aria-label="Zoom in" onClick={() => zoom(1.4)}>＋</button>
        <button className="sec" aria-label="Zoom out" onClick={() => zoom(0.7)}>－</button>
        <button className="sec" onClick={() => setView(resetFor(floor))}>Full floor view</button>
      </div>
      <div className="lift" role="group" aria-label="Choose floor">
        {data.floors.map((f, i) => <button key={f.id} className={f.id === fid ? "on" : ""} aria-label={f.name} onClick={() => showFloor(f.id)}>{i === 0 ? "G" : i}</button>)}
      </div>
      {!plan && <div className="banner">The map for {floor.name} has not been added yet.</div>}
      <svg ref={svg} className="plan" style={{ aspectRatio: `${floor.w} / ${floor.h}`, height: "auto" }} role="img" aria-label={`Floor plan: ${floor.name}`}
        viewBox={`${view.x} ${view.y} ${floor.w / view.s} ${floor.h / view.s}`}
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; moved.current = 0; }}
        onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
        {plan && <FloorPlan plan={plan} rooms={floorRooms} me={me} dest={dest} onPick={pick} />}
        {path && <polyline className="route" points={path.map((p) => centre(room(p)).join(",")).join(" ")} />}
        {here?.floorId === fid && marker(here, "You are here", "#e11d48")}
        {there?.floorId === fid && marker(there, "Destination", "#7c3aed")}
      </svg>
      {plan?.note && <p className="mute">{plan.note}</p>}
      {plan && <ul className="legend" aria-label="Map key">{legend(fid).map(([st, t]) => <li key={t}><i style={st} />{t}</li>)}</ul>}
      {there && <div className="card"><h3>{there.name}</h3><p className="mute">{fname(there.floorId)}</p><p>{there.info}</p>
        {note && <p className="mute">{note}</p>}
        {here && there && !sameFloor && <p className="mute">This is on {fname(there.floorId)}. Use the stairs or lift.</p>}
        {sameFloor && !path && <p className="mute">No walking route is recorded yet, so only the destination is shown.</p>}</div>}
    </>
  );
}
