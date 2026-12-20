# Progress
Fully tested (browser smoke test, demo mode): stage 1 pages, new theme, floor switcher, QR scan page.
Database LIVE on Supabase (schema, RLS, grants, 53 sample locations applied; anon access and non-admin write blocking verified with SQL). Frontend-to-database connection and admin login still NOT tested in a browser: schema/RLS (syntax-checked only), data loading, QR lookup, feedback form, admin login, QR create/edit/deactivate/regenerate, feedback inbox.
Placeholder: floors 1-4 (no maps), no walking routes (no connections recorded).
Not implemented: file uploads, combined search across rooms+offices+staff, walking-route connections, floor 1-4 maps. Content editing is implemented (Admin > Content) but not browser-tested.
Needed from owner: floor count and plans, verified rooms/offices/contacts, rooms 6, 9, 10, 28-31, decision on final web address.

Ground-floor redesign (branch ground-floor-map-redesign): implemented. Tested in a browser: map, room select, zoom, pan, floors, QR link, no phone overflow (demo mode); QR lookup for the live Room 3 code and the Admin editor with a SIMULATED Supabase (not the live service). Live DB checked by SQL only: Room 3 code (76c8a62bacbe, active) resolves to r3 for the anon role. No database changes were made.
Uncertain: corridor outlines, door positions, which shaft sides have low walls, Rooms 34-41 (cut off in sketch, dashed), Room 41 extent, two unlabelled spaces (above Room 26, beside Ganesh idol), stairs strip beside the stage (not drawn). Admin x/y/w/h edits no longer change the ground floor (geometry is in src/map/ground.js).

Five-floor maps (branch five-floor-maps): implemented from the PDF. Tested in a browser (simulated Supabase): six floors render, cross-floor search, room click, zoom, pan, reset, QR for the existing Room 3 code, unknown QR error, admin editor, admin QR list excludes upper-floor rooms. NOT tested: live Supabase in a browser, real admin login, real devices.
Upper-floor rooms are not in the database, so QR codes cannot be created for them until supabase/seed_upper_floors.sql is reviewed and run. No database change was made.
Uncertain: see UNCERTAIN list in CAMPUS_CONNECT_CONTEXT.md.
