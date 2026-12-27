# Qualiara

**A Research Institution on Synthetic Intelligence & Human Consciousness.**

An online-only, digital-first academic research hub at the intersection of Artificial Intelligence, Philosophy of Mind, Cognitive Neuroscience, and Synthetic Qualia. Built as a static site for maximum performance: near-zero client-side JavaScript, warm-paper brutalist-editorial design system, and content collections for the research archive and essays.

## Stack

- **Astro 5** — static output, content collections
- **Tailwind CSS v4** — via `@tailwindcss/vite`, CSS-first token configuration
- **Markdown** — papers and essays as content collections with schema-validated frontmatter
- Vanilla JS only (scroll-spy TOC, copy buttons, print) — no UI framework

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server
npm run build    # astro check + production build → dist/
npm run preview  # preview the built site
```

## Project structure

```
src/
├── consts.ts                # SITE config: email, socials, hero image
├── styles/global.css        # design tokens, brutalist overrides, prose, print, ticker
├── plugins/rehype-marginalia.js   # GFM footnotes → right-margin asides
├── content/
│   ├── config.ts            # collection schemas (R-I / E-I ID formats enforced)
│   ├── papers/*.md          # curated external papers (R-I, R-II, …)
│   └── essays/*.md          # original essays (E-I, E-II, …)
├── layouts/                 # Base, Archive (Distill.pub paper view), Longform (essays)
├── components/              # Navbar, Footer, HeroVisual, TopicTicker, cards,
│                            # MetadataGrid, QualiarasTake, Toc, CitationBlock
└── pages/                   # index, research/, essays/, manifesto, about, contact, rss.xml
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing: hero visual, asymmetric hero text, topic ticker, featured grid |
| `/research` | Archive of curated open-access papers |
| `/research/[id]` | Distill.pub-style reading view: metadata grid, sticky TOC, Qualiara's Take, source CTA |
| `/essays` | Original essays grouped by category |
| `/essays/[id]` | Long-form reading view with side marginalia |
| `/manifesto` | Foundational tenets, research pillars, epistemological goals |
| `/about` | Open science commitment + APA/BibTeX citation block |
| `/contact` | Submission guidelines, editorial email, social channels |
| `/rss.xml` | Feed of papers and essays |

## Deployment

Static output — deployable to GitHub Pages, Netlify, or Vercel. Configs are included for all three. **Update `site` in `astro.config.mjs` to the production domain before deploying** (it drives the RSS feed and sitemap).

## Documentation

**[`DESIGN_GUIDELINES.md`](./DESIGN_GUIDELINES.md)** is the authoritative design and editorial contract — read it before making any visual or content change. It specifies the non-negotiable rules (zero border-radius, zero box-shadow, the fixed typography hierarchy), layout blueprints, content templates for adding papers and essays, and copy-paste component examples.

## Content status

The platform ships with structured **placeholder content** (3 curated papers, 3 essays) so every page, layout, and component is fully exercised. All placeholder text and metadata is marked — see "Replacing placeholder copy" in `DESIGN_GUIDELINES.md`.
