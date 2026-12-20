# Changelog
## 0.1.0
- Ported the Artifact to React + Vite; added /q/<id> links and QR page.

## 0.2.0
- New theme (signage look, Atkinson Hyperlegible, floor buttons).
- Floor switcher; floors 1-4 are placeholders.
- Supabase: schema.sql with RLS, seed.sql, feedback form, admin login, QR management. QR URLs are now /q/<random code>.
- Demo QR page moved to /qr-demo.
- Applied schema and seed to the Supabase project; added table grants; .env.local created (publishable key only).

## 0.3.0
- Faculty/HOD directory (staff table), verified flags, Admin content editor (offices, staff, events, resources, rooms).
- Public pages now treat the database as the only source once it has data.

## 0.4.0
- Security hardening (private admin check, split admin policies). Added DEPLOY.md.

## 0.5.0 (branch ground-floor-map-redesign)
- Ground floor redrawn from the sketch: src/map/ground.js (geometry) + src/map/FloorPlan.jsx (renderer). Names, info and QR codes still come from the database; no database changes.
- Layers: corridors (approx.), quadrangle with full-height vs low (~5 ft) walls and four corner openings, ventilation shafts, lifts, stairs, washrooms, stage, entrance hall, Ganesh idol, pond. Unlabelled spaces shown grey "?".
- Tap a room: zooms to it and opens its info. "Full floor view" button. Map key added.

## 0.5.1 (branch ground-floor-map-redesign)
- Admin: coordinates (x, y, w, h) are hidden for rooms on the traced ground-floor plan, with a notice that their shape lives in src/map/ground.js; saving no longer sends coordinates for them. Rooms without traced shapes keep working coordinate fields. Location rows show "Shape: traced plan" or "Position: approximate".
- Right wing: Room 41 redrawn as partly visible (amber dashed). Rooms 34-40 use the traced column edge with vertical positions inherited from old database coordinates (grey dashed). Info card states where each position comes from.

## 0.6.0 (branch five-floor-maps, from ground-floor-map-redesign @ 75be2a0, tag checkpoint-before-five-floors)
- Floors 1-5 traced from the PDF: src/map/first.js ... fifth.js, built with src/map/util.js. Registry and shape lookup: src/map/plans.js. Renderer: src/map/FloorPlan.jsx (now takes any plan). Ground floor geometry unchanged.
- Map page: six floors, search across all floors (jumps to the room's floor), QR opens the right floor, per-floor map key and notes.
- Floors 1-5 rooms exist only in the app for now (merged in the browser). supabase/seed_upper_floors.sql is generated but NOT applied.
