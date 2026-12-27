# AGENTS.md — Qualiara

## Project location

- **Deliverable path:** `/storage/emulated/0/agent projs/qualiara` (shared Android storage, per convention)
- **Working/build path:** `/data/data/com.termux/files/home/qualiara` (Termux home)

### Why two paths

Android shared storage is FUSE-mounted and **forbids symlinks**, so `npm install` fails there (npm cannot create `node_modules/.bin` links). The project is therefore developed and built in the symlink-capable Termux home, and mirrored to the shared-storage path with:

```bash
rsync -a --delete --exclude node_modules --exclude dist --exclude .astro \
  ~/qualiara/ "/storage/emulated/0/agent projs/qualiara/"
```

Run this after every change so the shared-storage copy stays current.

### Invoking tooling locally

`#!/usr/bin/env node` shebangs do not resolve on Termux (`env` lives at `/data/data/com.termux/files/usr/bin/env`). Use:

```bash
cd ~/qualiara && node ./node_modules/astro/astro.js build
cd ~/qualiara && node ./node_modules/astro/astro.js check
cd ~/qualiara && node ./node_modules/astro/astro.js preview
```

`package.json` scripts stay standard for normal machines — do not "fix" them for Termux.

⚠️ Never `pkill -f "astro preview"` or `pgrep -f "astro.js preview"` — the pattern matches the command's own shell and kills the session. Match only node processes and exclude the search itself:

```bash
pgrep -af "node ./node_modules/astro" | grep -v pgrep   # then kill <pid>
```

## Website convention exception

AGENTS.md convention says to build websites on the ThreeUI repo (`~/threeui`). **This project is an exception** — Qualiara's design system is deliberately incompatible with ThreeUI: zero border-radius, zero box-shadow, and no heavy JavaScript animations are mandated by the spec (see `DESIGN_GUIDELINES.md`). Do not introduce ThreeUI components here.

## Image optimisation: no sharp on this device

`sharp` has **no android-arm64 build** and fails to load here (`Could not load the "sharp" module using the android-arm64 runtime`). Consequences:

- **Do not** adopt `astro:assets` `<Image>` components — they invoke sharp at build time and will break every local `astro build`.
- To optimise the hero or any raster, use the pure-Wasm `@jsquash` recipe documented in `DESIGN_GUIDELINES.md` §3.1 (decode → resize → WebP encode; needs a `file://` fetch shim for the wasm).
- This limitation is local only. On x64 CI/Vercel/Netlify, `astro:assets` works fine and can be adopted if builds move there.

## Favicon / app icon

A single untouched source PNG ships verbatim as `public/icon.png` — no re-encode, no resize, exact bytes preserved by explicit instruction. Declared in `src/layouts/Base.astro` (`rel="icon"` with `sizes="any"`, `rel="apple-touch-icon"`, and `og:image`). To swap: overwrite the file; never recompress. If a generated size set is ever wanted instead (favicon.ico + sized PNGs), use the `@jsquash` recipe in `DESIGN_GUIDELINES.md` §3.1/§4.7 — but that changes fidelity, so it must be an explicit choice.

## Design system

Authoritative contract: **`DESIGN_GUIDELINES.md`** (root). Non-negotiables:

- `border-radius: 0 !important` and `box-shadow: none !important` on everything
- Fonts: Libre Baskerville (titles) / Source Serif 4 (reading) / Inter (UI) / JetBrains Mono (metadata)
- Light theme only; 1px borders are the only structural divider
- No client-side frameworks; only tiny inline vanilla scripts

## Content model

- Papers: `src/content/papers/*.md` — `qualId` must match `R-<ROMAN>` (`R-I`, `R-II`, …)
- Essays: `src/content/essays/*.md` — `qualId` must match `E-<ROMAN>` (`E-I`, `E-II`, …), `category` ∈ {Editorial, Thought Experiment, Topic Primer}
- Both are schema-validated in `src/content/config.ts`; a bad ID or category fails the build.
- Footnotes in essays become right-margin marginalia automatically via `src/plugins/rehype-marginalia.js`. Never hand-write `<aside class="marginalia">`.

## Editorial & anti-AI writing standards

Every text edit, new paper, essay, or UI string must follow **`DESIGN_GUIDELINES.md` §8**:

- Direct, dry academic tone with varied sentence length (high burstiness) and specific facts.
- **Zero em-dashes (`—`)** anywhere in copy, titles, or metadata.
- **Zero negative parallelisms** (`not just X, it is Y`, `not only X but Y`, `not merely`, `neither X nor Y`).
- **Zero kill-list buzzwords** (`delve`, `tapestry`, `pivotal`, `landscape`, `intersection`, `unprecedented`, `bedrock`, `paramount`, `vital`, `robust`, `seamless`, etc.).
- Run the §8.6 regex audit across `src/` after any copy edit to verify zero matches.
- Use uppercase Roman numerals (`I`, `II`, `III`, …) for all counting and enumeration (`DESIGN_GUIDELINES.md` §1.6).

## Verification

Before finishing work: `astro check` must report 0 errors, `astro build` must succeed, and all routes must return 200 from the preview server.
