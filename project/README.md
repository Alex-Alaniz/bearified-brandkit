# ₿earified Design System

The canonical design system for **BearifiedCo** and all downstream
Bearo properties (Bearo iOS / Cash, OpenClaws, BearCrawl, the
`/org` dashboard, et al.). Verified, battle-tested, dark, technical,
editorial. Built for one human running an AI corporation.

> **Voice:** *Verified. Battle-tested. Concise. Confident.*
> No fluff, no SaaS smile. Talk like an engineer who shipped it.

---

## 01 · What this is

A folder of design primitives — colors, typography, spacing,
components, and brand assets — extracted from the canonical
**`Alex-Alaniz/bearified-interface`** Next.js codebase and packaged
so Claude (or any designer) can build new Bearified surfaces with
pixel-level fidelity to the live site.

It is **not** a component library you `npm install`. It is a
read-once-and-go reference, plus a UI kit of HTML/JSX recreations
that you copy from.

## 02 · Sources used to build this

| Source | Role | URL |
| --- | --- | --- |
| `Alex-Alaniz/bearified-interface` | **Canonical** — source of truth, every token + component below comes from here | <https://github.com/Alex-Alaniz/bearified-interface> |
| `Alex-Alaniz/PAYCDesignSystem` | Historical reference (PAYC / Web3 era). **Do not** inherit its CRA stack, Inter font, yellow tint, or rounded corners. | <https://github.com/Alex-Alaniz/PAYCDesignSystem> |
| `bearified.co` | Live deployment of bearified-interface | <https://www.bearified.co> |
| `bearified.co/org` | Live `/org` Bloomberg-terminal dashboard | <https://www.bearified.co/org> |

If you have access to the canonical repo, **read it directly** — this
design system is a faithful but partial extract, and the source repo
has all 39 component files including the SplitFlap, ScrambleText,
DrawText, OrgChart, OrgPipeline, etc. that are not fully recreated
here.

## 03 · Index of files

```
.
├── README.md                  ← you are here
├── SKILL.md                   ← agent-skill entry point
├── colors_and_type.css        ← CSS variables (tokens + element styles)
├── fonts/                     ← font-loading notes (Google Fonts CDN)
├── assets/                    ← logos, blueprint PNGs, agent avatars
│   ├── bearified-icon.svg     ← the ₿ glyph in mono
│   ├── apple-icon.png
│   ├── icon-{light,dark}-32.png
│   ├── bearo-logo.png
│   ├── blueprint-*.png        ← strategic-blueprint backgrounds
│   └── avatars/               ← AI-agent portrait PNGs
├── preview/                   ← design-system cards (Type/Colors/Spacing/Components/Brand)
└── ui_kits/
    └── bearified-interface/   ← hi-fi clickable recreation of bearified.co
        ├── README.md
        ├── index.html
        └── *.jsx
```

---

## 04 · Content fundamentals

### Voice & tone

Bearified copy is **engineer-editorial**: written like a build log
mixed with a print broadsheet. Confident, factual, no marketing
sweat, no excitement marks.

- **First person:** plural "we" for the company.
  ("We build verified, battle-tested software that performs.")
- **Second person:** sparingly, only in CTAs.
  ("Ready to replace your org chart with agents?")
- **No emoji.** The Unicode glyph **`₿`** (U+20BF) replaces every
  capital "B" in the Bearified brand. That is the only decorative
  character allowed.
- **No exclamation points.** Periods. Em-dashes for clauses.
- **Numbers are leading.** "39 agents. $38,141 profit." beats
  "We have many agents and good profit."
- **Casing:**
  - **DISPLAY** — `BEBAS NEUE` headlines are ALL CAPS at display sizes.
  - **MONO LABELS** — UPPERCASE with `0.3em` tracking. Always.
  - **Sentence case** for body paragraphs.
  - "₿earified" (mixed case) in formal/legal copy.
  - "₿EARIFIED" (all caps) in branded callouts and vertical rails.

### Canonical phrases

| Phrase | Use |
| --- | --- |
| `Verified builds. Battle-tested code.` | tagline / footer |
| `One human. 39 agents.` | hero variant |
| `Software Development Agency` | sub-headline under ₿EARIFIED |
| `₿earified Interface / 2026` | floating-tag corner stamp |
| `[ START BUILDING ]` | primary CTA, brackets included |

### Section numbering

Every long-form page divides itself into numbered sections, mono-labeled:

```
01 / Updates        02 / Projects      03 / Process
04 / Contact        05 / Numbers       06 / Org
```

The number is always `MM / Title` — zero-padded if single-digit. Used
verbatim in the eyebrow above each section heading.

### Voice DO / DON'T

| ✅ Do | ❌ Don't |
| --- | --- |
| "We engineer systems that perform." | "We're passionate about crafting solutions!" |
| "44.7x ROI on AI" | "Massive AI efficiency gains" |
| "Bearo. Crypto payments, gas-free." | "Welcome to Bearo, your new favorite wallet 🚀" |
| "Available. 2026." | "Get in touch today!!" |

---

## 05 · Visual foundations

### Color
- **OKLCH color space** for every value. We do not use HSL or sRGB hex
  internally — OKLCH is perceptually uniform, which keeps the mono ramp
  visually linear at every step.
- **Monochrome editorial:** the entire surface palette is `oklch(L 0 0)`
  — zero chroma. Surfaces step `0.08 → 0.10 → 0.12 → 0.15 → 0.18 → 0.25`
  from page → card → input → border.
- **One accent only — Bearified orange**, `oklch(0.70 0.20 45)` ≈ `#f97316`.
  Used for: active nav state, link hover, eyebrow labels, hero focus
  underline, highlight-text bar, `::selection`. **Never** as a background
  fill on large surfaces. Never together with another saturated color
  (gradient pairs are forbidden).
- **Bloomberg-terminal accents** (only inside `/org` dashboards):
  `#00ff88` for revenue/profit/up,
  `#ff3b3b` for expenses/down,
  `#eab308` for `$BEARCO` callouts,
  `#8d99ae` for terminal labels.
- **No gradients on UI chrome.** The only gradients allowed are inside
  Bloomberg progress bars (`#00ff8840 → #00ff88`) and the noise overlay's
  feTurbulence.

### Typography
- **Bebas Neue** for display — 4rem → 14rem, line-height `0.95`–`1.05`,
  `tracking-tight`. This font does all the editorial heavy-lifting.
- **IBM Plex Sans** for body — 400 default, 500–700 for emphasis.
- **IBM Plex Mono** for everything labeling — eyebrows, timestamps,
  status pills, navigation labels, fine print. Mono is the
  *connective tissue* of Bearified UI.
- **The mono-label idiom** appears verbatim across the whole system:
  `font-mono · text-[9px or 10px] · uppercase · tracking-[0.3em] · text-muted-foreground`.
  Internalize it.
- **Tabular nums** are mandatory for any numeric column or counter.

### Geometry
- **Zero corner radius.** `--radius: 0rem`. Squares only. The only
  rounded thing in the entire system is the 1.5×1.5px nav-dot indicator.
- **Hairlines.** All borders are exactly 1px, in `var(--border)` at full
  opacity or `/30` for "soft" subdivisions. No 2px borders. No double
  borders. No dashed/dotted lines.

### Layout
- **Fixed left side-nav** at `w-16` mobile / `w-20` desktop. Border-right
  hairline, backdrop-blur. Contains 5 dot indicators with hidden labels
  that slide in on hover.
- **Vertical rail label.** On the hero, an *"-rotate-90 origin-left"*
  span shouts `₿EARIFIED` in mono caps along the left edge.
- **Asymmetric grids.** Cards are deliberately off-balance:
  signal cards use `md:border-t md:border-l md:border-r-0 md:border-b-0`
  — only the **top and left** edges have a stroke, with a torn-paper
  gradient slice above and a corner-fold triangle bottom-right. This
  off-axis framing is intentional and recurring.
- **Editorial gutters:** every content block uses `pl-6 md:pl-28
  pr-6 md:pr-12` — wide left gutter under the fixed nav, narrow right.
- **Full-viewport hero.** `min-h-screen` with `flex items-center`.

### Backgrounds
- **Animated noise overlay** on every page — a `<canvas>` that paints
  random grayscale pixels every 2 frames, `opacity: 0.03`,
  `mix-blend-mode: overlay`, `position: fixed`, full viewport.
- **Subtle grid backdrop** — 60×60px hairline grid on `oklch(0.20 0 0)`,
  at `opacity: 0.30`, fixed behind the noise.
- **Blueprint backgrounds** — page sections cross-fade through Figma-
  exported "operating-system blueprint" PNGs at `opacity: 0.15` with
  `blur(1.5px)`. This is the brand's most distinctive backdrop:
  hand-drawn flowchart pages of the actual business, ghosted behind
  the content.
- **No decorative orbs, no gradient blobs, no illustration.**

### Animation
- **Engine:** GSAP + ScrollTrigger + Lenis smooth-scroll.
  Framer Motion only for the SplitFlap.
- **Entrance:** content fades + slides in on scroll with
  `ease: "power3.out"`, `duration: 0.8–1.0`, `stagger: 0.1–0.2`.
  Direction follows alignment — left-aligned blocks come from `x: -60`,
  right-aligned from `x: 80`.
- **Scrub:** the hero parallax-fades on scroll with `scrub: 1`.
- **Hover:** colors transition `200ms`, layout `300–500ms`.
- **SplitFlap:** mechanical flap text with optional audio "clack" via
  WebAudio square-wave + bandpass — used only for the hero `₿EARIFIED`.
- **Scramble-on-hover:** any uppercase mono label/button can scramble
  through `!@#$%^&*()_+-=<>?/\[]{}Xx` glyphs over `0.4s`.
- **Highlight-text:** scaleX-0 → 1 orange bar sweeps under inline text
  with `parallaxSpeed`, then text color flips to black.

### Interaction states
- **Hover:**
  - Mono labels: `text-muted-foreground → text-foreground`
  - Primary buttons: `border-foreground/20 → border-accent text-accent`
  - Signal cards: `-translate-y-2` + 1px-offset orange shadow layer
  - Section dividers: `w-12 → w-full` accent line sweep
  - Bitmap chevron: `rotate-45` on hover, `400ms ease-in-out`
- **Active nav:** dot scales `1.25`, fills with accent; label flips to accent.
- **Press:** no shrink, no shadow-press. Hairline-border buttons just
  flash to accent and stay.
- **Focus:** `outline-ring/50` — a 50%-opacity orange ring.

### Borders, shadows, depth
- Cards have **no drop shadow**. "Depth" is faked by a 1-px-offset
  duplicate of the card filled in `bg-accent/5` that fades in on hover.
- Section dividers: `h-px bg-border/20`, never thicker.
- **No protection gradients, no capsules.** Tap targets are bordered
  rectangles or plain text links.

### Imagery
- **Black-and-white photography**, agent avatars rendered in mono with
  slight grain, no color tinting.
- **Blueprint sketches** — strategic flowcharts ghosted at 15% opacity.
- **Iconography:** *Lucide React*, 4×4 default size, stroke-currentColor.
  No filled glyphs unless toggling (Volume / VolumeX). No SVG illustration.

### Transparency & blur
- The fixed side-nav uses `bg-background/80 backdrop-blur-sm`.
- The blueprint backdrop uses `blur(1.5px)` at `opacity: 0.15`.
- Everything else is opaque. No frosted-glass card stacks.

### Card anatomy
- **No rounded corners.**
- **Asymmetric borders:** typical signal card has top+left only.
- **Editorial top row:** `No. 01 | 2026.03.05` in mono micro-caps.
- **Bebas Neue heading** at `text-4xl`, optionally `group-hover:text-accent`.
- **Sweeping divider:** `w-12 h-px bg-accent/60 → group-hover:w-full`.
- **Mono body copy** in `text-xs leading-relaxed text-muted-foreground`.
- **Corner-fold triangle** in `bg-background` at bottom-right.

---

## 06 · Iconography

| Use case | Source | Notes |
| --- | --- | --- |
| **General UI icons** | [Lucide React](https://lucide.dev) v0.454.x | Default in the codebase — `Volume2`, `VolumeX`, `Mail`, `ChevronRight`, etc. Stroke-only, `size-4` default. |
| **Brand mark** | `assets/bearified-icon.svg` | The ₿ glyph — duotone (auto-inverts in dark mode via CSS media query inside the SVG). Use this for favicons, app-icons, anywhere the brand mark stands alone. |
| **Bitmap chevron** | custom 27×27 SVG (`components/bitmap-chevron.tsx` in source) | Pixel-art directional arrow used on every CTA. Rotates 45° on hover. |
| **₿ Unicode glyph** | `U+20BF` | Replaces capital "B" in all branded copy — `₿EARIFIED`, `₿earified`, `$BEARCO`. Not an icon, but operates as one. |
| **No emoji.** | — | Never use 🐻 or any emoji in Bearified UI. The one stray purple-bear emoji in `BearifiedLogo.tsx` is a placeholder relic and should be ignored. |

**CDN-loaded fallback:** Lucide ships as an ES module and a CDN bundle.
For HTML prototypes in this design system we use the inline SVG from
[unpkg.com/lucide-static](https://unpkg.com/lucide-static) — see
`ui_kits/bearified-interface/Icons.jsx`.

**Substitutions flagged:**
- No icon-set substitution was needed. Lucide ships free, open-source,
  and is the canonical choice in the repo.
- The `BearifiedLogo.tsx` purple-gradient bear emoji in the source repo
  is a stale shadcn placeholder — **do not use it.** Use
  `assets/bearified-icon.svg` instead.

---

## 07 · UI kits

- **`ui_kits/bearified-interface/`** — high-fidelity recreation of
  `bearified.co`. Hero, Signals (with horizontal scroll), Process /
  Principles, Colophon footer, fixed SideNav. Click "Sound On" on the
  hero to hear the SplitFlap clacks.

The `/org` Bloomberg-dashboard page is documented in
`assets/blueprint-*.png` and `colors_and_type.css` (`--signal-*` tokens)
but not yet recreated as a separate UI kit — open a follow-up if
needed.

---

## 08 · Caveats & known gaps

- **Slide deck:** none was provided by the user, and none was generated.
- **Bearo iOS app, OpenClaws dashboard, BearCrawl marketing site:**
  mentioned in the brand but their codebases were not attached, so no
  UI kits exist for them. Inherits from `bearified-interface` cleanly.
- **PAYCDesignSystem** was browsed but explicitly **not** mirrored — its
  yellow tint, rounded cards, and CRA conventions are off-brand for
  Bearified 2026.
- **GSAP / Lenis / Framer Motion**: HTML previews use plain CSS
  transitions where possible. Full GSAP scroll-trigger choreography is
  documented but not re-implemented end-to-end.

---

## 09 · Read further

Open these on GitHub for full fidelity:
- `Alex-Alaniz/bearified-interface/components/hero-section.tsx`
- `Alex-Alaniz/bearified-interface/components/split-flap-text.tsx`
- `Alex-Alaniz/bearified-interface/components/org/org-numbers.tsx`
- `Alex-Alaniz/bearified-interface/app/globals.css`
- `Alex-Alaniz/bearified-interface/CLAUDE.md`

---

<sub>© 2026 ₿earified. One human, infinite leverage.</sub>
