# WebTechSolution – complete project (React + Vite, frontend only)

This is a full project: it has its own `package.json`, so you can run it from a new folder.

## Run it
```
cd webtechsolution-full
npm install
copy .env.example .env.local      (Windows)   |   cp .env.example .env.local
npm run dev
```
Keep your old `serviceData`-style content in `src/data/serviceData.js` (already included, same content as yours).
Build check: `npm run build` then `npm run preview`.

## Forms: Google Sheets → email → WhatsApp
The browser posts to one Google Apps Script URL; all secrets stay inside Google (Script Properties).
1. Create a Google Sheet → **Extensions → Apps Script** → paste `apps-script/Code.gs`.
   Project Settings → tick "Show appsscript.json" → paste `apps-script/appsscript.json`.
2. Project Settings → **Script Properties**: add `ADMIN_EMAIL` (and `SHEET_ID` only if the script is not opened from the sheet).
3. Run `setup()` once, accept permissions, then run `testSubmission()` – you should see a new sheet row and an email.
4. **Deploy → New deployment → Web app** (Execute as: Me, Access: Anyone). Copy the `/exec` URL.
5. Put it in `.env.local` as `VITE_LEAD_ENDPOINT=...` and also in Vercel → Settings → Environment Variables. Redeploy.
6. After editing Code.gs later: Deploy → Manage deployments → New version.

WhatsApp (official Cloud API): add `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_RECIPIENT_NUMBER` as Script Properties. To alert yourself outside WhatsApp's 24-hour window you need an approved template with 4 variables; set `WHATSAPP_TEMPLATE_NAME`. Missing keys = channel skipped, lead still saved and emailed.
Gmail limit via Apps Script: about 100 emails/day (Workspace about 1,500).

## Deploy on Vercel
Import the repo → Framework: Vite → add the env vars from `.env.example` → Deploy.

## Before you go live
- Domain: replace `https://webtechsolution.in` in `index.html` and `public/sitemap.xml` if different.
- Real phone/WhatsApp: set `VITE_CONTACT_PHONE` and `VITE_WHATSAPP_NUMBER` (placeholder is 98765 43210), then add `telephone` to the JSON-LD in `index.html`.
- Make your numbers consistent (hero says 150+ projects / 4.5 rating / 20+ colleges, stats section says 500+ / 4.9 / 150+).
- Search Console: add the site, submit `/sitemap.xml`. Create a Google Business Profile (Mohali). List the agency on Clutch / GoodFirms / Sortlist / Justdial.

## Test checklist
Forms: valid · empty · bad email · bad phone · long message · double-click · offline (values must stay).
Layout widths: 320, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920 – no sideways scroll; Tab through menu and forms; Esc closes mobile menu.
