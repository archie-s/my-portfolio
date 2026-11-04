# Dev Portfolio

Portfolio of Achieng Joyce — Software & AI Engineer and artist. Built with Next.js 16 (App Router, static export), Tailwind CSS v4, GSAP and Lenis.

## Getting started

```bash
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run lint
```

## Deployment

Hosted on **GitHub Pages**. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds a static export and publishes it.

- The site is served under a sub-path (`/my-portfolio`). The workflow passes it in as `PAGES_BASE_PATH`; locally it's empty, so `npm run dev` still runs at the root.
- Use `next/link` for internal links (it adds the sub-path automatically). Plain `<a>` tags to files in `public/` must prefix `process.env.NEXT_PUBLIC_BASE_PATH`.
- To preview the Pages build locally: `PAGES_BASE_PATH=/my-portfolio npm run build`, then serve `out/` under `/my-portfolio`.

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

## Responsive & performance

- Tested from 320px phones to 1920px desktops with no sideways scrolling; touch screens get 44px tap targets via Tailwind's `pointer-coarse:` variant.
- Below 1024px the nav collapses into a full-screen menu (`Nav.tsx`); `lockScroll()` in `src/lib/scroll.ts` freezes the page behind overlays.
- Looping animations pause while off-screen (`whileVisible()` in `src/lib/visibility.ts`); canvases stop their frame loops when not visible.
- The intro plays in full once per browser session, then a quick wipe; tap/click/key skips it.
- "Contact" links open an email with a pre-filled subject (`site.mailto`); the contact section also offers copy-to-clipboard.

All animations respect `prefers-reduced-motion`.
