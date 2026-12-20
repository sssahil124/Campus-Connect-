import { useState } from "react";
import { supabase } from "../supabase.js";

export default function Feedback() {
  const [f, setF] = useState({ category: "General", message: "", contact: "" });
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = async () => {
    setState("sending");
    const { error } = await supabase.from("feedback").insert({ category: f.category, message: f.message.trim(), contact: f.contact.trim() || null });
    setState(error ? "error" : "done");
  };
  if (!supabase) return <><h2>Complaints and feedback</h2><div className="banner">Not connected to the database yet, so feedback cannot be sent. See the README (Supabase setup).</div></>;
  if (state === "done") return <><h2>Thank you</h2><p>Your feedback was sent.</p><button onClick={() => { setF({ category: "General", message: "", contact: "" }); setState("idle"); }}>Send another</button></>;
  return (
    <>
      <h2>Complaints and feedback</h2>
      <label>Type<select value={f.category} onChange={set("category")}>{["General", "Complaint", "Suggestion", "Map or QR problem"].map((c) => <option key={c}>{c}</option>)}</select></label>
      <label>Message<textarea rows="5" maxLength="1000" value={f.message} onChange={set("message")} /></label>
      <label>Contact (optional)<input maxLength="200" value={f.contact} onChange={set("contact")} /></label>
      {state === "error" && <div className="banner">Could not send. Check your connection and try again.</div>}
      <button disabled={f.message.trim().length < 5 || state === "sending"} onClick={send}>{state === "sending" ? "Sending…" : "Send feedback"}</button>
    </>
  );
}
