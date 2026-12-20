import { useState, useEffect } from "react";
import QRCode from "qrcode";
import data from "../data.js";

export default function QrCodes() {
  const [id, setId] = useState(data.rooms[0].id);
  const [base, setBase] = useState(window.location.origin);
  const [img, setImg] = useState("");
  const url = `${base.replace(/\/$/, "")}/q/${id}`;
  useEffect(() => { QRCode.toDataURL(url, { width: 800 }).then(setImg).catch(() => setImg("")); }, [url]);
  return (
    <>
      <h2>Location QR codes</h2>
      <div className="banner">Test only. Do not print until the site has its final web address.</div>
      <label>Website address<input value={base} onChange={(e) => setBase(e.target.value)} /></label>
      <label>Location<select value={id} onChange={(e) => setId(e.target.value)}>{data.rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
      {img && <><div className="qrbox"><img src={img} width="220" alt={`QR code for ${url}`} /></div><p className="mute">{url}</p><a className="btn" href={img} download={`qr-${id}.png`}>Download PNG</a></>}
    </>
  );
}
