# Context
- Goal: improve the existing Campus Connect (do not rebuild). Stack: React, Vite, Supabase, Vercel.
- Stages: 1 standalone port, 2 redesign, 3 five-floor maps + QR, 4 Supabase + RLS, 5 directory/events/feedback, 6 admin/auth/uploads/QR management, 7 testing + deploy. Get approval between stages.
- Content lives in src/data.js until stage 4. QR URL: /q/<room id>; stage 4 changes this to database codes (deactivate/regenerate).
- Never invent campus data. No service-role key in frontend.
- Style: short, token-efficient replies.
- Data: src/data.js is the demo fallback; src/supabase.js hydrate() overwrites it from the database when .env is set. QR codes: table qr_codes (code -> location), resolved in resolveQr().
- Admin = row in profiles with is_admin; set manually in SQL. Frontend uses anon key only.
- Floors 1-4 are placeholders until plans arrive.
- Ground-floor shape lives in src/map/ground.js (sketch pixels -> units), keyed by location id; database supplies names/info/QR.
