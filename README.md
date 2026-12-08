# SIdekick – Micro-Agency Marketplace (Next.js mobile web app)
UI/UX prototype with sample data only (no backend, auth or payments).
## Run on Replit
1. Create Repl → Import from upload (or push to GitHub → Import from GitHub).
2. Open the Shell: `npm install`, then press Run (`npm run dev`, port 3000).
3. Deploy: `npm run build` then `npm run start`.
Logo: `public/logo.png`. Styles: `app/globals.css`. All screens: `app/page.js`.

## Prototype backend (Next.js route handlers)
- `GET /api/state` returns the whole demo state. `POST /api/action` runs server-side rules: `login`, `apply`, `invite` (validates roles, amounts and the ₱4,500 budget, computes the 10% commission), `respond` (accept/decline; the workspace is created automatically when everyone accepts), `chat`, `upload`, `submit`, `revise`, `approve` (status checks, then releases payments with fees), `review`, `reset`.
- Data lives in memory and is saved to `data/db.json` (created on first write). No real auth, database or payments. Use Me → Reset demo data to start over. Deployed Repls may reset the file system on redeploy.
