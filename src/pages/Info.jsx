import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data.js";

const Sample = ({ items }) => items.some((x) => x.verified !== true) ? <span className="tag sample">SAMPLE or unverified entries. Check before relying on them.</span> : null;
const match = (o, q) => Object.values(o).join(" ").toLowerCase().includes(q.toLowerCase());
const Search = ({ q, set, label }) => <input type="search" aria-label={label} placeholder={label} value={q} onChange={(e) => set(e.target.value)} />;
const EventList = ({ items }) => (
  <div className="grid">{items.map((e) => <div className="card" key={e.id}><span className="tag">{e.date}</span><h3>{e.title}</h3><p>{e.desc}</p><p className="mute">{e.place}</p></div>)}</div>
);
const events = [...data.events].sort((a, b) => b.date.localeCompare(a.date));

export function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find your way indoors</h1>
        <p>Scan the Campus Connect QR code near you to see where you are and find any room or office.</p>
        <div className="row"><Link className="btn" to="/map">Open the map</Link><Link className="btn" to="/offices">Who do I contact?</Link></div>
      </section>
      <h2>Latest notices</h2><Sample items={events} /><EventList items={events.slice(0, 3)} />
    </>
  );
}

export function Offices() {
  const [q, set] = useState("");
  const list = data.offices.filter((o) => match(o, q));
  return (
    <>
      <h2>Offices and student help</h2><Search q={q} set={set} label="Search offices or issues" /><Sample items={data.offices} />
      <div className="grid">{list.map((o) => <div className="card" key={o.id}><h3>{o.name}</h3><p>{o.purpose}</p>
        <p className="mute">Report here for: {o.issue}<br />Location: {o.location}<br />Contact: {o.contact}</p></div>)}</div>
      {!list.length && <p className="mute">No matching offices.</p>}
    </>
  );
}

export function Resources() {
  const [q, set] = useState("");
  const [cat, setCat] = useState("");
  const list = data.resources.filter((r) => (!cat || r.category === cat) && match(r, q));
  return (
    <>
      <h2>Educational resources</h2><Search q={q} set={set} label="Search resources" />
      <select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}>
        <option value="">All categories</option>
        {[...new Set(data.resources.map((r) => r.category))].map((c) => <option key={c}>{c}</option>)}
      </select>
      <div className="grid">{list.map((r) => <div className="card" key={r.id}><h3>{r.title}</h3><p className="mute">{r.desc}</p><a className="btn" href={r.url} target="_blank" rel="noreferrer">Open</a></div>)}</div>
      {!list.length && <p className="mute">Nothing found.</p>}
    </>
  );
}

export function Events() {
  return <><h2>Events and announcements</h2><Sample items={events} /><EventList items={events} /></>;
}

export function Directory() {
  const [q, set] = useState("");
  const [dep, setDep] = useState("");
  const list = data.staff.filter((p) => (!dep || p.department === dep) && match(p, q));
  const deps = [...new Set(data.staff.map((p) => p.department).filter(Boolean))];
  return (
    <>
      <h2>Faculty, HODs and staff</h2><Search q={q} set={set} label="Search by name, role or department" /><Sample items={data.staff} />
      {deps.length > 0 && <select aria-label="Department" value={dep} onChange={(e) => setDep(e.target.value)}><option value="">All departments</option>{deps.map((d) => <option key={d}>{d}</option>)}</select>}
      <div className="grid">{list.map((p) => <div className="card" key={p.id}><h3>{p.name}</h3><p>{p.role}{p.department ? `, ${p.department}` : ""}</p><p className="mute">{p.location && `Location: ${p.location}`}{p.location && p.contact && <br />}{p.contact && `Contact: ${p.contact}`}</p></div>)}</div>
      {!list.length && <p className="mute">{data.staff.length ? "No matching entries." : "No entries yet. An administrator can add them from the Admin page."}</p>}
    </>
  );
}
