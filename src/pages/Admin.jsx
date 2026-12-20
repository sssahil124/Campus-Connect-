import { useState, useEffect, useCallback } from "react";
import QRCode from "qrcode";
import data from "../data.js";
import { supabase } from "../supabase.js";
import { onTracedPlan } from "../map/plans.js";

const NUM = ["x", "y", "w", "h"];
const TABLES = {
  offices: { label: "Offices", title: "name", fields: ["name", "purpose", "location", "contact", "issue"] },
  staff: { label: "Faculty & HODs", title: "name", fields: ["name", "role", "department", "location", "contact"] },
  events: { label: "Events & notices", title: "title", fields: ["title", "date", "place", "description"] },
  resources: { label: "Resources", title: "title", fields: ["title", "category", "description", "url"] },
  locations: { label: "Rooms & places", title: "name", fields: ["name", "type", "floor_id", "x", "y", "w", "h", "info"] },
};
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);

function Editor() {
  const [t, setT] = useState("offices"), [rows, setRows] = useState([]), [edit, setEdit] = useState(null), [del, setDel] = useState(null), [msg, setMsg] = useState("");
  const cfg = TABLES[t];
  // Ground-floor rooms on the traced plan get their shape from src/map/ground.js, so x, y, w, h would do nothing.
  const traced = (row) => t === "locations" && onTracedPlan(row.id, row.floor_id);
  const fieldsOf = (row) => (traced(row) ? cfg.fields.filter((k) => !NUM.includes(k)) : cfg.fields);
  const load = useCallback(async () => {
    const { data: d, error } = await supabase.from(t).select("*").order(TABLES[t].title);
    setRows(d || []); setMsg(error ? error.message : "");
  }, [t]);
  useEffect(() => { load(); setEdit(null); setDel(null); }, [load]);
  const blank = () => setEdit({ _new: true, verified: false, ...(t === "locations" ? { floor_id: "f0", type: "Room" } : {}) });
  const save = async () => {
    const row = {};
    fieldsOf(edit).forEach((k) => { const v = edit[k]; row[k] = NUM.includes(k) ? (v === "" || v == null ? null : Number(v)) : v ?? null; });
    row.verified = !!edit.verified;
    const q = edit._new
      ? supabase.from(t).insert(t === "staff" ? row : { ...row, id: `${slug(row[cfg.title] || "item")}-${Math.random().toString(36).slice(2, 6)}` })
      : supabase.from(t).update(row).eq("id", edit.id);
    const { error } = await q;
    setMsg(error ? error.message : "Saved. Reload the public pages to see the change."); if (!error) { setEdit(null); load(); }
  };
  const remove = async (id) => { const { error } = await supabase.from(t).delete().eq("id", id); setDel(null); setMsg(error ? error.message : "Deleted."); load(); };
  return (
    <>
      <h3>Edit content</h3>
      <select aria-label="Content type" value={t} onChange={(e) => setT(e.target.value)}>{Object.entries(TABLES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
      {msg && <div className="banner">{msg}</div>}
      {edit ? (
        <div className="card">
          {t === "locations" && (traced(edit)
            ? <div className="banner">This room’s shape and position come from the traced plan in <code>src/map/ground.js</code>, so coordinates are not editable here. To move it, edit that file, commit and redeploy.</div>
            : <p className="mute">x, y, w, h place this room on the map. It is drawn as an approximate position until it is added to the traced plan.</p>)}
          {fieldsOf(edit).map((k) => <label key={k}>{k}<input type={NUM.includes(k) ? "number" : "text"} step="any" value={edit[k] ?? ""} onChange={(e) => setEdit({ ...edit, [k]: e.target.value })} /></label>)}
          <label><input type="checkbox" checked={!!edit.verified} onChange={(e) => setEdit({ ...edit, verified: e.target.checked })} /> Verified (checked and correct)</label>
          <div className="row"><button onClick={save} disabled={!edit[cfg.title]}>Save</button><button className="sec" onClick={() => setEdit(null)}>Cancel</button></div>
        </div>
      ) : <button onClick={blank}>Add new</button>}
      <div className="grid">{rows.map((r) => (
        <div className="card" key={r.id}><b>{r[cfg.title]}</b> <span className="tag">{r.verified ? "Verified" : "Unverified"}</span>{t === "locations" && <span className="tag">{traced(r) ? "Shape: traced plan" : "Position: approximate"}</span>}
          <div className="row"><button className="sec" onClick={() => setEdit(r)}>Edit</button>
            {del === r.id ? <button onClick={() => remove(r.id)}>Confirm delete</button> : <button className="sec" onClick={() => setDel(r.id)}>Delete</button>}</div></div>))}</div>
      {!rows.length && <p className="mute">Nothing here yet.</p>}
    </>
  );
}

function Qr({ url, name }) {
  const [img, setImg] = useState("");
  useEffect(() => { QRCode.toDataURL(url, { width: 800 }).then(setImg); }, [url]);
  return img ? <a href={img} download={`qr-${name}.png`}><img src={img} width="110" alt={`QR code for ${name}`} /><br />Download</a> : null;
}

function Panel() {
  const [view, setView] = useState("content");
  const [codes, setCodes] = useState([]), [notes, setNotes] = useState([]), [loc, setLoc] = useState(data.rooms[0]?.id), [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const [c, n] = await Promise.all([supabase.from("qr_codes").select("*").order("created_at", { ascending: false }), supabase.from("feedback").select("*").order("created_at", { ascending: false })]);
    setCodes(c.data || []); setNotes(n.data || []);
    if (c.error || n.error) setMsg((c.error || n.error).message);
  }, []);
  useEffect(() => { load(); }, [load]);
  const run = async (q) => { const { error } = await q; setMsg(error ? error.message : ""); load(); };
  const name = (id) => data.rooms.find((r) => r.id === id)?.name || id;
  const base = window.location.origin;
  return (
    <>
      <div className="row">{[["content", "Content"], ["qr", "QR codes"], ["feedback", "Feedback"]].map(([k, l]) => <button key={k} className={view === k ? "" : "sec"} onClick={() => setView(k)}>{l}</button>)}</div>
      {view === "content" && <Editor />}
      {view === "qr" && <>
      <h3>Location QR codes</h3>
      <div className="banner">Do not print until the site has its final web address (now {base}).</div>
      {msg && <div className="banner">{msg}</div>}
      <div className="row">
        <select aria-label="Location" value={loc} onChange={(e) => setLoc(e.target.value)}>{data.rooms.filter((r) => !r._plan).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
        <button onClick={() => run(supabase.from("qr_codes").insert({ location_id: loc }))}>Create QR code</button>
      </div>
      <div className="grid">{codes.map((c) => (
        <div className="card" key={c.code}>
          <b>{name(c.location_id)}</b> <span className="tag">{c.active ? "Active" : "Deactivated"}</span>
          <Qr url={`${base}/q/${c.code}`} name={c.code} />
          <select aria-label="Change location" value={c.location_id} onChange={(e) => run(supabase.from("qr_codes").update({ location_id: e.target.value }).eq("code", c.code))}>{data.rooms.filter((r) => !r._plan).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
          <div className="row">
            <button className="sec" onClick={() => run(supabase.from("qr_codes").update({ active: !c.active }).eq("code", c.code))}>{c.active ? "Deactivate" : "Activate"}</button>
            <button className="sec" onClick={async () => { await supabase.from("qr_codes").update({ active: false }).eq("code", c.code); run(supabase.from("qr_codes").insert({ location_id: c.location_id })); }}>Regenerate</button>
          </div>
        </div>))}</div>
      {!codes.length && <p className="mute">No QR codes yet.</p>}
      </>}
      {view === "feedback" && <>
      <h3>Feedback inbox</h3>
      {notes.map((n) => (
        <div className="card" key={n.id}><span className="tag">{n.category}</span><p>{n.message}</p><p className="mute">{n.contact || "No contact given"}</p>
          <select aria-label="Status" value={n.status} onChange={(e) => run(supabase.from("feedback").update({ status: e.target.value }).eq("id", n.id))}>{["new", "seen", "resolved"].map((s) => <option key={s}>{s}</option>)}</select></div>))}
      {!notes.length && <p className="mute">No feedback yet.</p>}
      </>}
    </>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null), [admin, setAdmin] = useState(null), [f, setF] = useState({ email: "", password: "" }), [err, setErr] = useState("");
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: d }) => setSession(d.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) return setAdmin(null);
    supabase.from("profiles").select("is_admin").eq("id", session.user.id).maybeSingle().then(({ data: d }) => setAdmin(!!d?.is_admin));
  }, [session]);
  if (!supabase) return <><h2>Admin</h2><div className="banner">Not connected to a database. See the README (Supabase setup).</div></>;
  if (!session) return (
    <>
      <h2>Admin sign in</h2>
      <label>Email<input type="email" autoComplete="username" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <label>Password<input type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
      {err && <div className="banner">{err}</div>}
      <button onClick={async () => { const { error } = await supabase.auth.signInWithPassword(f); setErr(error ? "Sign in failed. Check your email and password." : ""); }}>Sign in</button>
    </>
  );
  return (
    <>
      <h2>Admin</h2><button className="sec" onClick={() => supabase.auth.signOut()}>Sign out</button>
      {admin === null ? <p>Checking access…</p> : admin ? <Panel /> : <div className="banner">This account is not an administrator.</div>}
    </>
  );
}
