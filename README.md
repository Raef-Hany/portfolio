# Raef Hany Cinematic Portfolio

Quick, premium, static-friendly portfolio for Raef Hany Samuel Abd El Masih. Built for Vercel's free tier with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Three.js, and React Three Fiber.

## What Is Included

- Full-bleed cinematic hero with a lightweight 3D data scene.
- Prominent portrait area with a temporary local placeholder.
- Impact metrics strip.
- Sticky cinematic chapters for Job Applier and Lead-Generation.
- Supporting systems gallery for RaabetXtrct, CustomerSegmentation, Demand-Planning, OSS, Symphonia, and Creative Lab.
- Skills constellation.
- Contact scene with email, LinkedIn, GitHub, and resume links.
- SEO metadata, Open Graph image placeholder, and JSON-LD Person schema.
- Reduced-motion fallback and accessible focus states.

## Important Asset Notes

The implementation currently includes local placeholder visuals so the site builds and previews without paid services.

Before publishing as final:

1. Replace `public/images/raef-portrait.jpg` with Raef's real portrait.
2. Replace the placeholder videos with exported AI-generated loops:
   - `public/media/hero-loop.webm`
   - `public/media/hero-loop.mp4`
   - `public/media/recommendation-graph.webm`
   - `public/media/ai-product.webm`
   - `public/media/music-code.webm`
   - `public/media/data-constellation.webm`
3. Keep each video compressed, muted, loopable, and ideally under 3-5 MB.
4. Replace `public/images/og-raef-portfolio.jpg` with a polished Open Graph image when ready.

## Design Process Notes

- Design system: Energetic tokens from `SKILL.md` — primary `#EA580B`, secondary `#F59E0B`, surface `#FDBA74`, background tone `#FFEDD5` used as accent on dark base.
- Typography: Limelight (display) + JetBrains Mono (body). 4px ember borders are the structural signature.
- Motion: spring-based Framer Motion variants only — no slow ease-in-out blobs.

## Local Development

```bash
npm install
npm run dev
npm run build
```

Open `http://localhost:3000` during development.

## Vercel Free Deployment

### CLI

```bash
npm install
npm run build
vercel deploy
```

### Dashboard

1. Push the `portifolio website` project to GitHub.
2. Import it into Vercel.
3. Framework: Next.js.
4. Build command: `npm run build`.
5. Output: default Next.js.
6. Deploy on the free Hobby plan.

## Quality Checklist

- Run `npm run build` before deploying.
- Check desktop, tablet, and mobile layouts: 1440x900, 1024x768, and 390x844.
- Confirm text does not overlap or clip.
- Confirm the 3D canvas appears in the hero.
- Confirm placeholders or videos render gracefully.
- Confirm reduced-motion mode keeps the site usable.
- Confirm links open correctly and external links use safe attributes.
- Confirm no secrets, phone number, or private credentials are included.
