# Keerthirajan & Jothiga — Wedding E-Invitation

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide. Static site, no backend, free-tier Vercel ready.

## Edit content
- Names, dates, venues, map links, messages, image: `src/config/wedding.ts`
- Colours / fonts: `src/config/theme.ts` (CSS variables at the top of `src/styles/index.css` mirror these)
- Couple illustration: `public/images/couple-illustration.png` (already included)
- WhatsApp preview image: `public/images/og-image.png` (1200×630)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Push to GitHub
```bash
git init && git add . && git commit -m "Wedding invitation"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Deploy on Vercel (free)
1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Vite** (auto-detected; `vercel.json` already sets build `npm run build`, output `dist`).
3. Click **Deploy**.

## WhatsApp preview (important)
Open `index.html` and replace both `YOUR-DOMAIN.vercel.app` values with your real Vercel domain, commit and redeploy. WhatsApp needs absolute URLs and caches previews — if it shows an old one, test with a fresh link (e.g. add `?v=2`).

## Notes
- Countdown target: `2026-12-14T04:30:00+05:30` (Asia/Kolkata).
- Reduced-motion users skip the envelope animation automatically.
