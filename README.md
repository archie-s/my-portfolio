# Dev Portfolio

Portfolio of Achieng Joyce — Software & AI Engineer and artist. Built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4, GSAP and Lenis.

## Getting started

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

| Path | Purpose |
|---|---|
| `src/data/site.ts` | Bio, socials, **art portfolio link (`artPortfolioUrl`)**, résumé, skill orbit rings, impact, experience, awards |
| `public/Achieng-Joyce-Resume.pdf` | Downloadable résumé (replace the file to update it) |
| `src/data/projects.ts` | Projects with GitHub repo links and language breakdowns (`featured: true` ones appear in the Selected Work carousel) |
| `src/app/globals.css` | Design tokens (colours, fonts, grid, display size) |
| `src/lib/gsap.ts` | GSAP plugin registration + shared easing/duration tokens |
| `src/app/template.tsx` | Page transition (curtain wipe) |
| `src/components/Preloader.tsx` | First-load intro (gear splits into “Welcome”) |
| `src/components/` | Hero (WebGL contour shader, HUD, gear badge), Marquee, Impact (typographic posters), SelectedWork, ProjectIndex, Experience, About (terminal), Art (paint canvas), Recognition, Contact |

## Design system

- **Palette:** near-black, off-white and one accent (`--accent`). Project colours only appear inside project artwork.
- **Type:** Space Grotesk for display, JetBrains Mono for labels. Section titles use `text-title`.
- **Rhythm:** every section uses `section-y` padding and opens with `<SectionHeader index label title />` (a rule, a numbered label, then the title).
- **Grid:** 12 columns via the `grid-12` utility.

All animations respect `prefers-reduced-motion`.
