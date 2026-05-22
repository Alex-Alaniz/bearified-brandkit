---
name: bearified-design
description: Use this skill to generate well-branded interfaces and assets for ₿earified (BearifiedCo and downstream Bearo properties), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Important entry points:

- `colors_and_type.css` — drop into the `<head>` of any HTML artifact via `<link rel="stylesheet">` to get the full token surface (CSS variables for surfaces, foreground, accent, signal colors, type families, spacing, radii).
- `fonts/README.md` — the Google Fonts `<link>` snippet to paste alongside.
- `assets/` — `bearified-icon.svg` (the ₿ glyph), `bearo-logo.png`, blueprint backdrops, and agent-avatar PNGs.
- `preview/` — small cards that document every token visually; useful as snippets to copy from.
- `ui_kits/bearified-interface/` — complete HTML+JSX recreation of bearified.co with SideNav, Hero (SplitFlap), Signals, Work, Principles, Colophon. Components export to `window` so they compose without ES modules.

If working on production code, you can copy assets and read the rules in `README.md` to become an expert in designing with this brand. The README's **Visual Foundations**, **Content Fundamentals**, and **Iconography** sections are the canonical voice + visual rulebook. Hard rules to internalize:

- **Dark monochrome editorial.** OKLCH mono surface ramp. One accent: Bearified orange.
- **Zero corner radius.** Squares only.
- **Hairline 1px borders**, often top+left only on cards.
- **Three fonts.** Bebas Neue display · IBM Plex Sans body · IBM Plex Mono labels.
- **The mono-label idiom** appears everywhere: `text-[10px] uppercase tracking-[0.3em] text-muted-foreground`.
- **₿ (U+20BF)** replaces every capital "B" in branded copy. No emoji.
- **No drop shadows, no gradients on chrome.** Faked depth via 1-px-offset accent-tinted duplicates.
- **Animated noise overlay + 60px hairline grid** are the universal backdrop.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
