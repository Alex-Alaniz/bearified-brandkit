# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Find the primary design file under `bearifiedco-design-system/project/` and read it top to bottom.** Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `bearifiedco-design-system/README.md` — this file
- `bearifiedco-design-system/index.html` — landing entry point (added by implementation pass)
- `bearifiedco-design-system/serve.sh` — local-server wrapper for `python -m http.server`
- `bearifiedco-design-system/project/` — the `BearifiedCo Design System` project files (HTML prototypes, assets, components)
- `bearifiedco-design-system/project/org/` — `/org` Bloomberg-terminal dashboard (built from the documented gap)

---

## Run locally (for humans)

This bundle is pure static HTML/CSS/JS. No build step, no node_modules.

```bash
./serve.sh                # default port 8765
PORT=3000 ./serve.sh      # custom port
# or, equivalently:
python3 -m http.server 8765
```

Then open one of:

| URL                                             | What                                          |
| ----------------------------------------------- | --------------------------------------------- |
| `/`                                             | **The Brand Kit** — single-page design system (the actual designed page from `claude.ai/design`) |
| `/project/Brand%20Kit.html`                     | Same page, original location (back-compat)    |
| `/project/ui_kits/bearified-interface/`         | Clickable bearified.co recreation (SplitFlap) |
| `/project/org/`                                 | `/org` Bloomberg-terminal dashboard (gap-filler) |
| `/project/preview/`                             | Browse all 22 token / component cards         |
| `/project/preview/<card>.html`                  | Any individual card direct                    |
