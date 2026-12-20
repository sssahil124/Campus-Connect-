# Campus Connect
QR-based indoor campus guide (React + Vite).

## Run
1. Install Node.js LTS (nodejs.org).
2. Open this folder in VS Code, then in the terminal: `npm install`, `npm run dev`.
3. Open the address shown (usually http://localhost:5173). `npm run build` checks the production build.

## Folders
- `src/pages` screens; `src/data.js` content; `src/route.js` path finding; `src/index.css` styles
- `legacy/index.html` your original Artifact, kept for reference

## Supabase setup (already done for project xrdnnirdgqelhwkiwmpz: steps 1, 2 and 4; do step 3 and deploy)
(needed for feedback, admin and real QR codes)
1. Create a free project at supabase.com.
2. SQL Editor: run `supabase/schema.sql`, then `supabase/seed.sql` (sample content, marked unverified).
3. Authentication > Users > Add user (your email + password). Copy that user's ID, then run in the SQL Editor:
   `insert into profiles (id, is_admin) values ('<user-id>', true);`
4. Project Settings > API: copy the Project URL and the anon public key into a new `.env.local` (see `.env.example`). Never use the service-role key.
5. Restart `npm run dev`. Open /admin, sign in, create QR codes.
Without these steps the site still runs in demo mode with sample data.

## GitHub
Create an empty repository on github.com, then:
    git init
    git add .
    git commit -m "Stage 1: standalone React project"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

## Vercel
Import the GitHub repository at vercel.com, add the two `VITE_SUPABASE_...` variables under Settings > Environment Variables (before deploying); keep the detected Vite settings and deploy. `vercel.json` makes `/q/...` links work.

## Test checklist
- [ ] All six pages open
- [ ] Search, zoom, drag and room click work on desktop and phone
- [ ] /q/office shows "You are here" at the Office
- [ ] /q/abc shows "not found"
- [ ] Floor buttons switch floors; floors 1-4 say the map is missing
- [ ] Feedback sent appears in Admin inbox
- [ ] Create, deactivate, regenerate a QR code; the old one shows 'not found'
- [ ] A non-admin account cannot see the admin panel
