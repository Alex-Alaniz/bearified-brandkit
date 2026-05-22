# UI Kit · Bearified Interface

A hi-fi clickable recreation of **bearified.co** — the canonical
landing page of the Bearified design system. It mirrors the live site's
sections, layout, and motion language. Components are deliberately
simple-cosmetic (no Lenis, no full GSAP scroll-trigger choreography);
the goal is pixel-accurate styling, not production replication.

## Files

```
bearified-interface/
├── README.md          ← this file
├── index.html         ← the landing recreation
├── SideNav.jsx        ← fixed left rail with dot indicators + hover labels
├── Hero.jsx           ← ₿EARIFIED display + SplitFlap-styled tiles + CTAs
├── Signals.jsx        ← horizontal-scrolling editorial news cards
├── Work.jsx           ← project grid (Bearo / OpenClaws / BearCrawl + 3 more)
├── Principles.jsx     ← staggered left/right principles with highlight sweep
├── Colophon.jsx       ← 6-column footer · services · stack · contact
├── Backgrounds.jsx    ← noise overlay + grid backdrop
└── Icons.jsx          ← BitmapChevron + Lucide-style stroke icons
```

## Running

`index.html` loads React 18 + Babel from unpkg. Open it directly via the
project's preview pane (no build step). Click any nav dot to jump
between sections; hover the dots for labels; hover the Bearified-logo
hero tiles to re-trigger the SplitFlap.

## Coverage

| Section in source | Recreated here? | Notes |
| --- | --- | --- |
| `hero-section.tsx` | ✅ | SplitFlap simulated with CSS (3 tiles flicker on hover); GSAP scroll-out omitted |
| `signals-section.tsx` | ✅ | Horizontal scroll + asymmetric card border faithful |
| `work-section.tsx` | ✅ | 6-tile project grid, accent-on-hover |
| `principles-section.tsx` | ✅ | Left/right stagger + highlight sweep |
| `colophon-section.tsx` | ✅ | 6 columns, mono labels, copyright row |
| `side-nav.tsx` | ✅ | IntersectionObserver swapped for state |
| `chat-widget.tsx` | ❌ | Heavy widget; deliberately omitted |
| `org/*` (Bloomberg dashboard) | ❌ | Separate `/org` page — open a follow-up if needed |
| `blueprint-background.tsx` | ⚠️ partial | Single static blueprint instead of cross-fading set |

## What is NOT pixel-true

- The SplitFlap is a CSS cosmetic stand-in. No WebAudio clack.
- No Lenis smooth-scroll (browsers use native).
- Noise is a fixed CSS overlay, not an animated `<canvas>`.
- ScrambleTextOnHover is approximated with CSS hover only.
