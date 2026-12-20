import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Map from "./pages/Map.jsx";
import { Home, Offices, Resources, Events, Directory } from "./pages/Info.jsx";
import QrCodes from "./pages/QrCodes.jsx";
import Feedback from "./pages/Feedback.jsx";
import Admin from "./pages/Admin.jsx";
import { hydrate } from "./supabase.js";
import { mergePlans } from "./map/plans.js";
import "./index.css";
import "./theme.css";

const links = [["/", "Home"], ["/map", "Map"], ["/offices", "Offices & Help"], ["/directory", "Directory"], ["/resources", "Resources"], ["/events", "Events"], ["/feedback", "Feedback"], ["/admin", "Admin"]];

hydrate().catch(() => {}).finally(() => {
  mergePlans();
  createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <header>
        <span className="logo">📍 Campus Connect</span>
        <nav>{links.map(([to, t]) => <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "on" : "")}>{t}</NavLink>)}</nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<Map />} />
          <Route path="/q/:id" element={<Map />} />
          <Route path="/offices" element={<Offices />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/events" element={<Events />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/qr-demo" element={<QrCodes />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
});
