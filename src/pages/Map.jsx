import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import data from "../data.js";
import { resolveQr } from "../supabase.js";
import FloorPlan from "../map/FloorPlan.jsx";
import { ground, shapeOf } from "../map/ground.js";
import { room, centre, findPath } from "../route.js";

const SRC = {
  sketch: "Position traced from the sketch.",
  partial: "Only partly visible in the sketch (cut off at the right edge). Position is approximate.",
  database: "Approximate position inherited from older database coordinates. Not traced from the sketch.",
};
const reset = { s: 1, x: 0, y: 0 };
const makeClamp = (floor) => (v) => {
  const s = Math.max(1, Math.min(6, v.s));
  return { s, x: Math.max(0, Math.min(v.x, floor.w - floor.w / s)), y: Math.max(0, Math.min(v.y, floor.h - floor.h / s)) };
};

export default function Map() {
  const { id } = useParams(); // set when a QR code is scanned
  const [me, setMe] = useState("");
  const [dest, setDest] = useState("");
  const [query, setQuery] = useState("");
  const [view, setView] = useState(reset);
  const [fid, setFid] = useState(data.floors[0].id);
  const [bad, setBad] = useState(false);
  const floor0 = data.floors.find((f) => f.id === fid) || data.floors[0];
  const floor = fid === "f0" ? { ...floor0, w: ground.w, h: ground.h } : floor0;
  const clamp = makeClamp(floor);
  const draft = data.rooms.some((r) => r._s || r.verified === false);
  const hasMap = data.rooms.some((r) => r.floorId === fid);
  const svg = useRef(null);
  const drag = useRef(null);
  const moved = useRef(0);

  useEffect(() => {
    let off = false;
    setMe(""); setDest(""); setView(reset); setBad(false);
    resolveQr(id).then((loc) => {
      if (off) return;
      if (loc && room(loc)) { setMe(loc); setFid(room(loc).floorId); } else setBad(!!id);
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
  const hits = query ? data.rooms.filter((r) => `${r.name} ${r.type}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8) : [];
  const zoom = (k) => setView((v) => clamp({ ...v, s: v.s * k }));
  const focus = (rid) => {
    const rr = room(rid);
    if (!rr || rr.floorId !== fid) return;
    const sh = shapeOf(rr);
    setView((v) => { const z = Math.max(v.s, 2); return clamp({ s: z, x: sh.x + sh.w / 2 - floor.w / (2 * z), y: sh.y + sh.h / 2 - floor.h / (2 * z) }); });
  };
  const pick = (rid) => { if (moved.current < 6) { setDest(rid); focus(rid); } };

  const move = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    const k = floor.w / view.s / svg.current.getBoundingClientRect().width;
    moved.current += Math.abs(dx) + Math.abs(dy);
    drag.current = { x: e.clientX, y: e.clientY };
    setView((v) => clamp({ ...v, x: v.x - dx * k, y: v.y - dy * k }));
  };

  const marker = (r, text, colour) => r && (
    <g pointerEvents="none">
      <circle cx={centre(r)[0]} cy={centre(r)[1]} r="1.5" fill={colour} stroke="#fff" strokeWidth=".4" />
      <text className="lbl" x={centre(r)[0]} y={centre(r)[1] - 3.4}>{text}</text>
    </g>
  );

  return (
    <>
      <h2>Indoor map: {floor.name}</h2>
      {bad && <div className="banner">This QR code’s location was not found. Please tell an administrator.</div>}
      {draft && <span className="tag sample">DRAFT from a rough sketch. Verify before use.</span>}
      <label>My location
        <select value={me} onChange={(e) => { setMe(e.target.value); if (room(e.target.value)) setFid(room(e.target.value).floorId); }}>
          <option value="">Scan a QR code or choose…</option>
          {data.rooms.filter((r) => !["Water", "Open area"].includes(r.type)).map((r) => <option key={r.id} value={r.id}>{r.name} ({data.floors.find((f) => f.id === r.floorId)?.name})</option>)}
        </select>
      </label>
      <input type="search" aria-label="Search destination" placeholder="Search a destination…" value={query} onChange={(e) => setQuery(e.target.value)} />
      {hits.map((r) => <button key={r.id} className="hit" onClick={() => { setDest(r.id); setQuery(""); focus(r.id); }}>{r.name}</button>)}
      <div className="row">
        <button className="sec" aria-label="Zoom in" onClick={() => zoom(1.4)}>＋</button>
        <button className="sec" aria-label="Zoom out" onClick={() => zoom(0.7)}>－</button>
        <button className="sec" onClick={() => setView(reset)}>Full floor view</button>
      </div>
      <div className="lift" role="group" aria-label="Choose floor">
        {data.floors.map((f, i) => <button key={f.id} className={f.id === fid ? "on" : ""} aria-label={f.name} onClick={() => { setFid(f.id); setView(reset); }}>{i === 0 ? "G" : i}</button>)}
      </div>
      {!hasMap && <div className="banner">The map for {floor.name} has not been added yet.</div>}
      <svg ref={svg} className="plan" role="img" aria-label="Floor plan"
        viewBox={`${view.x} ${view.y} ${floor.w / view.s} ${floor.h / view.s}`}
        onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; moved.current = 0; }}
        onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
        {fid === "f0" ? <FloorPlan rooms={data.rooms.filter((r) => r.floorId === fid)} me={me} dest={dest} onPick={pick} /> : (<>
        {floor.bg.map((b, i) => <rect key={i} className="bgr" x={b.x} y={b.y} width={b.w} height={b.h} />)}
        {data.rooms.filter((r) => r.floorId === fid).map((r) => (
          <g key={r.id} tabIndex="0" role="button" aria-label={r.name}
            className={`room t-${r.type.toLowerCase().replace(/[^a-z]/g, "")} ${r.id === me ? "cur" : ""} ${r.id === dest ? "dst" : ""}`}
            onClick={() => pick(r.id)} onKeyDown={(e) => e.key === "Enter" && setDest(r.id)}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="1" />
            <text x={centre(r)[0]} y={centre(r)[1] + 0.8}>{r.name}</text>
          </g>
        ))}
        </>)}
        {path && <polyline className="route" points={path.map((p) => centre(room(p)).join(",")).join(" ")} />}
        {here?.floorId === fid && marker(here, "You are here", "#e11d48")}
        {there?.floorId === fid && marker(there, "Destination", "#7c3aed")}
      </svg>
      {fid === "f0" && (
        <ul className="legend" aria-label="Map key">
          <li><i style={{ background: "#f1ece0" }} />Corridor (approx.)</li><li><i style={{ background: "#dcebd8" }} />Open quadrangle</li>
          <li><i style={{ background: "#10232a", height: 4 }} />Full-height wall</li><li><i style={{ borderTop: "2px dashed #10232a", height: 0 }} />Low wall, about 5 ft</li>
          <li><i style={{ background: "repeating-linear-gradient(45deg,#9aa 0 2px,#fff 2px 5px)" }} />Ventilation shaft, open to sky</li><li><i style={{ background: "#e4e4e4", borderStyle: "dashed" }} />Unlabelled space</li>
          <li><i style={{ background: "#fff8e6", borderStyle: "dashed", borderColor: "#b7791f" }} />Partly visible in sketch</li><li><i style={{ background: "#f0f0f0", borderStyle: "dashed", borderColor: "#777" }} />Approximate (old database position)</li>
        </ul>
      )}
      {there && <div className="card"><h3>{there.name}</h3>
        {there.floorId === "f0" && <p className="mute">{SRC[shapeOf(there).src]}</p>}<p>{there.info}</p>
        {here && there && !sameFloor && <p className="mute">This is on {data.floors.find((f) => f.id === there.floorId)?.name}. Use the stairs or lift.</p>}
        {sameFloor && !path && <p className="mute">No walking route is recorded yet, so only the destination is shown.</p>}</div>}
    </>
  );
}
