# ThoughtFlows — Courses Landing Page (QR destination)

A frontend-only **React + Vite** site. Scan the QR code → opens this landing page with
course cards → tap a card → opens that course's detail page. No backend required.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (e.g. http://localhost:5173).

## Build for hosting

```bash
npm run build
```

The ready-to-host site is created in the `dist/` folder. Upload the **contents of `dist/`**
to any static host (Netlify, Vercel, GitHub Pages, cPanel, a subfolder on thoughtflows.in, etc.),
then point your **QR code at that URL**.

Routing uses `HashRouter` and `base: './'`, so it works from any folder or host with no
server configuration and no broken links on refresh.

## Edit the courses

All course content lives in one file: **`src/data/courses.js`**.
Add, remove or edit a course there and both the cards and the detail pages update automatically.
Contact details (phone, WhatsApp, email) are at the top of the same file.

## Replace the logo

Swap `src/assets/logo.png` with a new file of the same name.
