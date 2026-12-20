# Progress
Fully tested (browser smoke test, demo mode): stage 1 pages, new theme, floor switcher, QR scan page.
Database LIVE on Supabase (schema, RLS, grants, 53 sample locations applied; anon access and non-admin write blocking verified with SQL). Frontend-to-database connection and admin login still NOT tested in a browser: schema/RLS (syntax-checked only), data loading, QR lookup, feedback form, admin login, QR create/edit/deactivate/regenerate, feedback inbox.
Placeholder: floors 1-4 (no maps), no walking routes (no connections recorded).
Not implemented: file uploads, combined search across rooms+offices+staff, walking-route connections, floor 1-4 maps. Content editing is implemented (Admin > Content) but not browser-tested.
Needed from owner: floor count and plans, verified rooms/offices/contacts, rooms 6, 9, 10, 28-31, decision on final web address.
