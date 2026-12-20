# Deploy checklist
1. GitHub: create an empty repo, then `git init`, `git add .`, `git commit -m "Campus Connect"`, `git branch -M main`, `git remote add origin <url>`, `git push -u origin main`. (`.env.local` is ignored and stays private.)
2. Vercel: Add New > Project > import the repo. Framework: Vite (auto). Before deploying, add Environment Variables: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (same values as .env.local). Deploy.
3. Open the live site: check /map, /feedback, /admin sign-in.
4. Only now create the real QR codes in Admin (they use the live address), download, print and test by scanning with a phone.
5. Supabase: if available on your plan, enable leaked-password protection (Authentication > Providers/Password settings). Use a strong admin password.
