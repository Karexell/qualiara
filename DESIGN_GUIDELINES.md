# QUALIARA — DESIGN GUIDELINES

**The permanent contract for developers, UI designers, and content editors working on Qualiara.**

Qualiara is an online-only research institution covering Artificial Intelligence, Philosophy of Mind, Cognitive Neuroscience, and Synthetic Qualia. The platform is built with **Astro 5** (static output) and **Tailwind CSS v4**. The aesthetic is *Modern Editorial / Academic Minimalist (Brutalist Geometry)*: it should feel like a prestigious academic journal that happens to load in 300 milliseconds.

This document is authoritative. Where anything in the codebase appears to conflict with it, this document wins and the code is wrong.

---

## 1. Non-Negotiable Styling Rules

These three rules have no exceptions, no "just this once", and no deprecation path. They are enforced in `src/styles/global.css` but must also be respected by any hand-written markup or future dependency.

### 1.1 Zero border-radius — always

```css
* ,
*::before,
*::after {
  border-radius: 0 !important;
  box-shadow: none !important;
}
```

**Every** UI element — buttons, image containers, cards, input fields, modals, badges, code blocks, focus rings, scrollbars where styleable — must have 100% sharp 90-degree corners. This applies to past, present, and future elements, including any third-party component that is ever imported into the project. If a dependency cannot be made sharp, the dependency is not used.

### 1.2 Zero drop-shadows

`box-shadow` is **strictly prohibited**. Structural division is achieved exclusively with **1px solid borders**:

| Token | Value | Use |
| --- | --- | --- |
| `--color-line` | `#E2E8F0` | All borders on the paper background |
| `--color-accent` | `#0F172A` | Emphasis borders, solid fills, CTA backgrounds |

Do not reintroduce shadows for "depth". Depth comes from typographic scale, border placement, and negative space.

### 1.3 Typography hierarchy

Three families, each with a fixed role. Never substitute.

| Role | Font | Token | Applied to |
| --- | --- | --- | --- |
| Logo & main titles | **Libre Baskerville** (700) | `--font-serif` | `QUALIARA` wordmark, page `<h1>`s, card titles, section headings |
| Body & reading | **Source Serif 4** (400/600) | `--font-reading` | All long-form prose, essays, paper text, descriptions |
| UI labels | **Inter** (400–700) | `--font-sans` | Nav links, buttons, list metadata, small interface text |
| Metadata & citation | **JetBrains Mono** (400/500) | `--font-mono` | DOIs, dates, `QUAL-2026-001` identifiers, TOC, citation blocks, tags |

Fonts are loaded from Google Fonts with `preconnect` in `src/layouts/Base.astro`. Do not add weight the platform does not use.

### 1.4 Colour palette (light theme only)

Qualiara is permanently light-themed. There is no dark mode and none is planned — the warm-paper aesthetic is part of the institutional identity.

| Token | Value | Notes |
| --- | --- | --- |
| `--color-paper` | `#FBFBF9` | Warm paper / off-white background |
| `--color-ink` | `#1A1A1A` | Primary text |
| `--color-accent` | `#0F172A` | Deep dark slate — solid CTA fill, inverted headers |
| `--color-muted` | `#334155` | Secondary text. Contrast vs. paper is ≈ 10:1 — **AAA** even at small sizes |
| `--color-line` | `#E2E8F0` | All 1px borders |

**Accessibility:** body text on paper is ≈ 17:1 and metadata text ≈ 10:1 — both exceed WCAG AAA (7:1). Do not lighten `--color-muted` without recalculating contrast.

### 1.5 Motion

No animation libraries. Hover effects are instant colour inversions (see §4.1). The only keyframe animation in the platform is the topic ticker marquee, which is paused on hover/focus and disabled entirely under `prefers-reduced-motion`. Do not add fade-ins, parallax, or transitions on layout properties.

### 1.6 Roman numerals for all counting & enumeration

All counting, ordinal, and enumeration numbers displayed in the interface and editorial structure must use **uppercase Roman numerals** (`I`, `II`, `III`, `IV`, `V`, `VI`, `VII`, …).

- **Use Roman numerals for:**
  - Archive and essay totals (e.g. `I entry`, `III essays`) via `toRoman()` in `src/utils/format.ts`
  - Reading-time minute counts (e.g. `II min read`) via `toRoman()`
  - Manifesto principles and indexed structural lists (`I`, `II`, `III`, not `01`, `02`, `03`)
  - Numbered section headings inside papers and essays (`## I.`, `## II.`, `## III.`, …)
  - Ordered lists (`<ol>` uses `list-style: upper-roman;` in `src/styles/global.css`)
  - Footnote reference superscripts and marginalia index labels (handled automatically by `src/plugins/rehype-marginalia.js`)
- **Keep Arabic numerals for:**
  - Dates, calendar years, and timestamps (e.g. `December 23, 2026`, `1949`)
  - Canonical identifiers, DOIs, URLs, and licence versions (`QUAL-2026-001`, `QUAL-ESSAY-001`, `QUAL-MANIFESTO-001`, `CC BY 4.0`, `EIM-1`)
  - Empirical measurements, statistics, and technical quantities cited inside prose or tables (e.g. `15,000 messages`, `638,976 parameters`, `40%`)

---

## 2. Layout & Structural Blueprints

### 2.1 Reading layout — Distill.pub style (paper detail pages)

Used by `src/layouts/Archive.astro` on `/research/[id]`.

```
┌──────────────────────────────────────────────────────┐
│  QUAL-ID · [Curated Paper] · [Source]                │
│  Paper title (Libre Baskerville, up to 5xl)          │
├──────────┬───────────────────────────────────────────┤
│ Metadata Grid (AUTHORS · AFFILIATIONS · DATE · DOI)  │
├──────────┼───────────────────────────────────────────┤
│ STICKY   │                                           │
│ TOC      │  Qualiara's Take (inverted header box)    │
│ (left,   │                                           │
│  15rem)  │  ## Abstract                              │
│          │  ## I. Background                         │
│ mono,    │  ## II. Methodology                       │
│ scroll-  │  …                                        │
│ spy)     │                                           │
│          │  [ Read Full Paper at Source / DOI → ]    │
└──────────┴───────────────────────────────────────────┘
```

- Grid: `lg:grid-cols-[15rem_minmax(0,1fr)]` with `gap-x-14`.
- The TOC column is `sticky top-8` and hidden below `lg`.
- The TOC is built from `headings` returned by Astro's `render()` (see `src/components/Toc.astro`); section highlighting is a vanilla `IntersectionObserver` — **no framework islands, no client-side routing**.
- `min-w-0` on the reading column prevents overflow from long URLs or code blocks.

**Do not** restructure this into a single column on desktop, and do not move the TOC to the right — the left sticky index is the signature of the archive.

### 2.2 Long-form layout — essays with marginalia

Used by `src/layouts/Longform.astro` on `/essays/[id]`.

- The `<article>` element is itself a CSS grid: `.longform-grid` with columns `minmax(0,1fr) 15rem` above `1024px` and `grid-auto-flow: dense`.
- Every direct child of the article lands in column 1 **except** `.marginalia` asides, which are pulled into column 2 (the reading gutter).
- Footnotes are converted to marginalia automatically — see §3.3.
- Below `1024px` the grid collapses to one column and asides render inline, below their referencing paragraph, with a left border.

### 2.3 Responsive collapse rules

1. Two-column reading grids collapse to single column below `lg` (1024px). The TOC hides entirely; the marginalia gutter inlines.
2. The metadata grid is `grid-cols-2` on mobile, `md:grid-cols-4` on desktop. Never fewer than 2 columns on mobile — a single stacked metadata list breaks the scan-reading pattern.
3. The asymmetric home hero is a 12-column grid: `lg:col-span-7` for the headline, `lg:col-span-4 lg:col-start-9` for the description. On mobile it stacks with the headline first.
4. Card grids: `grid-cols-1` → `md:grid-cols-2`. Featured cards span `lg:col-span-2`.
5. Horizontal padding is `px-6` everywhere; max content width `max-w-6xl` (72rem) for listing pages, `max-w-3xl` for document-style pages (manifesto, about, contact).

---

## 3. Content & Editorial Standards

### 3.1 Swapping the hero image

The landing hero is a single modular component driven by **one value** in `src/consts.ts`:

```ts
export const SITE = {
  heroImage: '/hero/landing-page-image.webp', // primary (WebP)
  heroImageAlt: '',                            // decorative — see note below
};
```

The current hero ships as a `<picture>` with a **WebP primary** (`public/hero/landing-page-image.webp`, re-encoded from the source JPEG: **1.97 MB → 89 KB**) and a **JPEG fallback** (`public/hero/landing-page-image.jpg`). Both live in `public/hero/`. To replace the hero:

1. Drop the new image into `public/hero/` (any raster format).
2. Re-encode it to WebP at ≤1920px wide, quality ~82 — see the recipe below.
3. Update `heroImage` in `src/consts.ts` to the new `.webp` path, and set `fallback` in `HeroVisual.astro` to the JPEG fallback.
4. Rebuild.

The component also accepts per-instance props for one-off heroes:

```astro
<HeroVisual src="/hero/special.webp" fallback="/hero/special.jpg" alt="" />
```

**Re-encode recipe (works where `sharp` cannot).** Astro's built-in `astro:assets` optimisation depends on `sharp`, which has **no android-arm64 build** and fails locally on this device — every local `npm run build` would break. Until builds move to x64/CI, re-encode with the pure-Wasm `@jsquash` codecs instead:

```bash
# one-time setup in a scratch directory
npm install --no-audit --no-fund @jsquash/jpeg @jsquash/resize @jsquash/webp
```

```js
// encode.mjs — shim fetch() for file:// wasm loading, then decode → resize → encode
import { readFileSync, writeFileSync } from 'node:fs';
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  const resolved = typeof url === 'string' ? url : (url?.url ?? url?.href ?? String(url ?? ''));
  if (resolved.startsWith('file://')) {
    return new Response(readFileSync(decodeURIComponent(resolved.replace('file://', ''))),
      { headers: { 'content-type': 'application/wasm' } });
  }
  return originalFetch(url, opts);
};
const { default: decodeJpeg } = await import('@jsquash/jpeg/decode.js');
const { default: encodeWebp } = await import('@jsquash/webp/encode.js');
const { default: resize } = await import('@jsquash/resize');

const rgba = await decodeJpeg(readFileSync('source.jpg'));
const scaled = await resize(rgba, { width: 1920, height: Math.round(rgba.height / rgba.width * 1920) });
const webp = await encodeWebp(scaled, { quality: 82 });
writeFileSync('out.webp', Buffer.from(webp.buffer ?? webp));
```

If a future build machine is x64 (CI, Vercel, Netlify), `astro:assets` + `<Image>` can be adopted instead and this recipe retired.

**Alt text — intentional empty value.** The hero is purely atmospheric, so `heroImageAlt` is an empty string. This is the correct WCAG treatment for a decorative image: the empty `alt=""` tells assistive technology to skip it. If the hero ever becomes informative (e.g. it illustrates a specific concept), replace `''` with a real description — never remove the `alt` attribute itself.

Recommended source art: monochrome architectural or abstract photography, at least 2400px wide, displayed with `object-cover` at 44–56vh.

### 3.2 Replacing placeholder copy

All seeded content is deliberately marked. Search for these markers to find every item that still needs real copy:

- `[Lead Author]`, `[Co-Author]`, `[Corresponding Author]`, `[Primary Affiliation]` — author/affiliation metadata
- `10.0000/placeholder.*` — placeholder DOIs
- `https://arxiv.org/abs/0000.00000` — placeholder source URLs
- Sentences beginning **"Placeholder"** — body copy awaiting the editorial pass

Replace them in the Markdown files under `src/content/`. Never edit built HTML in `dist/` — `dist/` is generated and disposable.

### 3.3 Adding an external curated paper

Create `src/content/papers/QUAL-2026-004.md` using this template:

```md
---
title: "Exact Paper Title as Published"
authors: ["Author One", "Author Two"]
affiliations: ["University of Example", "Institute of Placeholder"]
publishedDate: 2026-09-01          # ISO date
source: "arXiv"                     # or "Stanford HAI", "Nature", etc.
doi: "10.1234/example.2026.004"     # optional if no DOI exists
sourceUrl: "https://arxiv.org/abs/2610.00004"
qualId: "QUAL-2026-004"             # MANDATORY format: QUAL-YYYY-NNN
tags: ["Philosophy of Mind", "Neuro-AI"]
abstract: "One-paragraph abstract, verbatim or lightly summarised."
qualiarasTake: "Qualiara's editorial framing — why this matters for consciousness research."
featured: false                     # set true for exactly ONE paper at a time
---

## Abstract

Placeholder or reproduced abstract body.

## I. Section Title
...
```

Rules:

- **QUAL-ID format is `QUAL-YYYY-NNN`**, zero-padded, sequential within the calendar year. The schema in `src/content/config.ts` enforces this with a regex — the build fails on a malformed ID.
- `##` and `###` headings become the sticky TOC automatically. Use `##` for major sections.
- The *Qualiara's Take* box, the metadata grid, and the "Read Full Paper at Source" button are rendered by `Archive.astro` from frontmatter — do not hand-write them in the Markdown.
- Link only to **open-access** sources. This is an editorial rule, not a technical one, and it is non-negotiable.
- Exactly one paper should carry `featured: true` (the home page falls back to the most recent if none is flagged).

### 3.4 Adding an internal essay

Create `src/content/essays/essay-004.md`:

```md
---
title: "Essay Title"
category: "Editorial"               # one of: Editorial | Thought Experiment | Topic Primer
publishedDate: 2026-09-01
qualId: "QUAL-ESSAY-004"            # MANDATORY format: QUAL-ESSAY-NNN
excerpt: "One-sentence summary used on cards and in the RSS feed."
featured: false
---

Body in Markdown. Footnotes become marginalia automatically:[^1]

[^1]: This renders in the right reading gutter on desktop.
```

Rules:

- **QUAL-ID format is `QUAL-ESSAY-NNN`**, zero-padded, sequential.
- `category` must be one of the three enum values — the schema rejects anything else.
- Reading time and word count are computed automatically from `entry.body`; never hard-code them.
- Side marginalia: write standard GFM footnotes (`[^1]` / `[^1]: …`). The `rehype-marginalia` plugin relocates them into the gutter. **Do not** hand-write `<aside class="marginalia">` blocks — they will not be positioned correctly unless they are top-level children of the article grid.
- Keep one footnote per paragraph where possible; multiple notes in one paragraph stack in order after it.
- All essays are released under **CC BY 4.0**; the layout states this automatically.

### 3.5 PDF export

The `[ Download PDF ]` button on essays calls `window.print()` against a dedicated print stylesheet in `global.css` (`@media print`): navigation, footer, marginalia, and buttons are hidden, typography switches to 11pt, and measure constraints are removed. This is the v1 approach — no server-side rendering, no heavy dependencies.

If true generated PDFs are later required, add a headless-browser pipeline (e.g. Playwright printing the live essay URL) at build time and swap the button's `data-print` handler. The print stylesheet should remain either way, since it costs nothing.

### 3.6 Citation block

The "How to cite" component (`src/components/CitationBlock.astro`) renders APA and BibTeX side by side with one-click copy. It takes plain string props:

```astro
<CitationBlock
  apa="Qualiara Research Group. (2026). Qualiara: A research institution…"
  bibtex={`@misc{qualiara2026,\n  title = {…},\n  …\n}`}
/>
```

Newlines inside `data-copy-text` attributes are preserved — do not normalise them to spaces.

---

## 4. UI Component Code Examples

Copy-paste ready. These are the only sanctioned patterns.

### 4.1 Sharp buttons (solid + outline)

```html
<!-- Solid CTA: inverts on hover -->
<a href="/research" class="btn-sharp">Explore Research</a>

<!-- Outline CTA: fills on hover -->
<a href="/manifesto" class="btn-sharp-outline">Read Manifesto</a>
```

```css
.btn-sharp {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-accent);
  color: var(--color-paper);
  border: 1px solid var(--color-accent);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  padding: 0.8rem 1.35rem;
  transition: background-color 0.05s linear, color 0.05s linear;
}
.btn-sharp:hover {
  background-color: var(--color-paper);
  color: var(--color-accent);
}
```

`.btn-sharp-outline` is identical with transparent background and inverted hover (fills with accent). **Hover is always an instant colour inversion — never a shadow, never a scale transform.**

### 4.2 Research tags

```html
<span class="tag-mono">Neuro-AI</span>
<span class="tag-mono">QUAL-2026-001</span>
```

```css
.tag-mono {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-muted);
  border: 1px solid var(--color-line);
  padding: 0.4rem 0.55rem;
}
```

### 4.3 Metadata label

```html
<div class="meta-label">Published</div>
```

```css
.meta-label {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-muted);
}
```

### 4.4 Sharp input field

Used in any future form (the contact page is intentionally form-free in v1):

```html
<label class="meta-label" for="name">Name</label>
<input
  id="name"
  type="text"
  class="w-full border border-line bg-paper px-4 py-3 font-reading text-base text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
  placeholder="Your name"
/>
```

The global `!important` ruleset guarantees sharp corners and no shadow regardless of browser defaults. Never add `rounded-*` or `shadow-*` utilities — they are overridden anyway, and their presence is a bug.

### 4.5 Citation block

See §3.6. Copy buttons read from `data-copy-text` and fall back to `document.execCommand('copy')` on non-secure (HTTP) contexts.

### 4.6 Card

```html
<a href="/research/qual-2026-001" class="flex flex-col border border-line p-6 hover:bg-[#f5f5f1]">
  <span class="font-mono text-[11px] tracking-widest text-muted">QUAL-2026-001</span>
  <h3 class="mt-4 font-serif text-xl font-bold">Paper title</h3>
  <p class="mt-3 font-reading text-sm text-muted">Summary…</p>
</a>
```

Cards are **borders only** — never shadows, never hover-lift.

### 4.7 Favicon and app icons

The institutional icon is a single, untouched PNG shipped verbatim from the source artwork:

- `public/icon.png` — declared in the `<head>` of `src/layouts/Base.astro` as `rel="icon"` (with `sizes="any"`, letting the browser scale to its needs) and as `rel="apple-touch-icon"`. It is also exposed as `og:image` for link previews.

**The icon is intentionally not re-encoded, resized, or optimised.** The source artwork ships byte-for-byte: image quality is never degraded by the build. The tradeoff is weight — a large source file ships at full size to every visitor.

To replace the icon, drop the new artwork in and overwrite `public/icon.png`:

```bash
cp "source artwork.png" public/icon.png   # copy, never recompress
```

If a lighter payload is later wanted, the alternative is a generated size set (`favicon.ico` 16/32/48, `favicon-32.png`, `apple-touch-icon.png` 180, `icon-192/512.png`) using the `@jsquash` recipe in §3.1 — `sharp` cannot run on this device. That is a deliberate trade of exact-fidelity for bytes, and it should be an explicit decision, not a silent one.

---

## 5. Architecture Notes for Developers

```
qualiara/
├── astro.config.mjs        # site URL, Tailwind v4 (Vite plugin), rehype plugins, sitemap
├── src/
│   ├── consts.ts           # SITE config: email, socials, hero image — single source of truth
│   ├── styles/global.css   # tokens, brutalist overrides, prose, marginalia grid, print, ticker
│   ├── plugins/
│   │   └── rehype-marginalia.js   # GFM footnotes → right-gutter asides
│   ├── content/
│   │   ├── config.ts       # collection schemas (QUAL-ID regex enforced here)
│   │   ├── papers/*.md     # curated external papers
│   │   └── essays/*.md     # original internal essays
│   ├── layouts/
│   │   ├── Base.astro      # <html>, fonts, SEO, RSS link, navbar, footer
│   │   ├── Archive.astro   # Distill.pub paper reading view
│   │   └── Longform.astro  # essay view + marginalia grid + PDF button
│   ├── components/         # Navbar, Footer, HeroVisual, TopicTicker, PaperCard,
│   │                       # EssayCard, MetadataGrid, QualiarasTake, Toc, CitationBlock
│   └── pages/              # index, research/, essays/, manifesto, about, contact, rss.xml
└── public/favicon.svg
```

Key facts:

- **Astro content collections** (not ad-hoc Markdown) back both archives. Schemas in `src/content/config.ts` enforce the QUAL-ID formats, the essay category enum, and URL validity at build time.
- **JavaScript budget: effectively zero.** The only client-side script is the TOC scroll-spy (~40 lines) and the citation/print click handlers, all inlined by Astro. Do not add a UI framework, client-side routing, or an animation library.
- `astro.config.mjs` → `site` must be updated to the production domain before deploy; it drives the RSS feed and sitemap.
- Commands: `npm run dev` · `npm run build` (runs `astro check` first) · `npm run preview`.

---

## 6. Editorial Checklist (pre-publication)

Before any entry goes live, confirm:

- [ ] QUAL-ID matches its format (`QUAL-YYYY-NNN` / `QUAL-ESSAY-NNN`) and is unique
- [ ] All `[Placeholder …]` markers and "Placeholder" sentences replaced
- [ ] DOI/source URL resolves to an open-access version
- [ ] *Qualiara's Take* present on every curated paper
- [ ] Evidential tier of every phenomenal claim is defensible (functional / structural / phenomenal)
- [ ] Footnotes, if any, are real GFM footnotes (not hand-written asides)
- [ ] All counting, section, list, principle, reading-time, and footnote numbers use uppercase Roman numerals (`I`, `II`, `III`, …)
- [ ] `npm run build` passes with zero errors and warnings

---

## 7. Prohibited — quick reference

| Prohibited | Use instead |
| --- | --- |
| `border-radius` of any value | Sharp corners (automatic via `!important`) |
| `box-shadow` in any form | 1px solid `--color-line` / `--color-accent` borders |
| Non-system fonts beyond the four specified | Libre Baskerville / Source Serif 4 / Inter / JetBrains Mono |
| Dark theme | Warm paper background, always |
| Client-side frameworks, animation libraries, heavy JS | Static HTML + vanilla inline scripts |
| Hand-written `<aside class="marginalia">` | GFM footnotes |
| Editing files in `dist/` | Edit `src/`, rebuild |
| Closed-access source links | Open-access only |
| Arabic numerals for counting/enumeration (`01`, `## 1.`, decimal `<ol>`) | Uppercase Roman numerals (`I`, `II`, `III`, …) via `toRoman()` and `upper-roman` |
