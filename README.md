# Raef Hany: cinematic portfolio

Vite + React 19 + TypeScript + Tailwind 3. A fixed full-screen canvas plays a 240-frame plane-interior
sequence as you scroll, with eased scrubbing and a small mouse parallax; the content sits over it in
black-and-white "liquid glass" cards (Instrument Serif + Inter).

## Layout

- `src/App.tsx`: `BackgroundScene`, then Nav, Hero, About, Metrics, Skills, Projects, Contact, Footer.
- `src/components/BackgroundScene.tsx` and `src/lib/frames*`: frame loading and scroll scrubbing
  (small 960x540 set on phones, full 2560x1440 set on desktop, static frame under reduced motion).
- `content/profile.ts`, `content/projects.ts`: all copy, metrics and projects (alias `@content`).
- `public/frames/plane` (desktop) and `public/frames/plane-sm` (phones); `public/images/resume.pdf`.
- `e2e/`: Playwright tests (`npm run test:e2e`); `src/**/*.test.ts`: unit tests (`npm test`).
- `animations/`: source art and videos (not served). `_legacy-next/`: old Next.js version, reference only.
- `SKILL.md` (Bento design system) and `ui-ux-promax-webdesign-skill.md` (liquid-glass brief): design guidance.
- `understanding-12-5.md`: full architecture write-up.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests
npm run test:e2e   # browser tests (set CHROMIUM_PATH to use an installed Chrome)
npm run build      # tsc -b && vite build -> dist/
```

Deploy on Vercel with the settings in `vercel.json` (framework vite, output `dist`). Production is
https://raef-portfolio-alpha.vercel.app, deployed from the `master` branch.
