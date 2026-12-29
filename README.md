# Trinity Bible Reading Plan 2027

Mobile-first PWA tracker for **Trinity Cambridge Church’s** 2027 Bible Reading Plan (`December 28, 2026 – December 24, 2027`).

**Live App:** https://billbaggs.github.io/trinity-bible-reading-plan-2027/

## Features
- **Swipeable weekly checklists** (touch, trackpad/mouse drag, arrow keys, and Week 1–52 picker) with automatic **current week** and **TODAY** highlighting that stays fresh across midnight and app resumes.
- **Granular completion tracking:** daily checkboxes auto-highlight all passages for the day; each passage section (`Gen 1–3`, `Matt 1`, `Ps 104`) and individual chapter can be toggled independently.
- **ESV Scripture links** for every day, passage, individual chapter, and book (`esv.org`).
- **Overview progress dashboard:** whole-Bible progress ring, OT/NT breakdown, milestones, current/best streaks (weekends never break a streak), shareable `1080×1080` PNG progress card, and interactive 66-book chapter tracker.
- **Catch-up queue**, **search & quick jump** (books, passages like `Ps 119`, weeks, church seasons), **weekly & daily notes + memory verse**, and **bulk mark/clear week** with undo.
- **Display preferences:** Light / Dark / Auto theme and Standard / Large text size.
- **Calendar reminders (`.ics`) export**, **printable original PDF**, and **JSON export/import backup (`v2`)** — compatible with `v1` backups.
- **Fully offline-ready PWA** with self-hosted `Montserrat` and `Source Serif 4` fonts, PNG app icons, and Open Graph link preview (`og-image.png`).

## Local Development
```bash
npm install
npm run dev
# Or expose on your Wi-Fi for phone testing:
npm run dev -- --host 0.0.0.0 --port 5173
```

## Production Build
```bash
npm run build
npm run preview
```
Output is written to `dist/`.

## Deploying (Free HTTPS for PWA Install)
HTTPS is required for offline caching and home-screen install.

- **Cloudflare Pages:** Connect the repo (or upload `dist/`). Build command: `npm run build`, output directory: `dist`. (`public/_redirects` is already included.)
- **Netlify:** Drop `dist/` onto Netlify Drop or connect the repo with build command `npm run build` and publish directory `dist`. (`public/_redirects` is already included.)
- **Vercel:** Import the repo (`vercel.json` is already configured with SPA rewrites and cache headers).

> **Tip for social previews:** After deploying to your final domain (e.g., `https://reading.yourchurch.org`), update `og:image` and `twitter:image` in `index.html` to absolute URLs so every messenger app displays the Trinity preview card reliably.

## Data Storage
All progress, notes, streaks, and display preferences are stored locally in the browser (`localStorage` key `trinity-bible-plan-2027:v2`) with zero backend required. Members can export/import JSON backups from the **Plan Info** tab.
