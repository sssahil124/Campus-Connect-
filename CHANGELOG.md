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
