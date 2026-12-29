# Project: JAM3A (جمعه) Visual Redesign & Rebranding

## Architecture
- **Stack**: Zero-dependency vanilla HTML5 / CSS3 / ES6+ JavaScript party trivia & feud game (`index.html`, `css/styles.css`, `js/game.js`, `js/audio.js`, `js/data/*.js`, 48 real `.jpg` category photos in `assets/categories/`).
- **Build Pipeline**: `node build-standalone.js` inlines `css/styles.css`, all 6 JS files, and all 48 base64-encoded JPEGs into a single self-contained offline HTML file (`dist/jam3a-standalone.html`), which is also published as the user-facing artifact `jam3a.html`.
- **Visual Direction ("Majlis Risograph" Tabletop Club)**: Bold, tactile, daylight-vibrant hangout board-game aesthetic inspired by the print craft of `/tmp/zoor_ref.png` — NOT dark/esporty neon and NOT a pink/blue clone of Zoor:
  - **Split Landing Canvas**: Spiced Terracotta (`#E34A27` with halftone dot texture) × Oasis Emerald (`#0D7A5F` with diagonal print stripes), divided by an original geometric **Sadu stepped-diamond espresso-ink & saffron seam** (rotates to top/bottom split on mobile `<=768px`).
  - **Gameplay Tabletop**: Warm Sunlit Linen (`#F6EFE2`) with subtle dot-grid texture across Draft, Orbital Arena, and Victory screens.
  - **Cardstock & Ink System**: Warm Ivory Cardstock (`#FFF8EC`), Recessed Kraft (`#F5E9D3`), Burned Sand (`#E5D4B7`), Espresso Ink (`#1B1612`) 3–4px borders & 0px-blur hard offset shadows, Saffron Gold (`#F7C948`) highlights.
  - **Custom Offline-Safe Display Wordmark**: Bespoke inline SVG `<path>` letterforms for **JAM3A** (chunky tilted retro-editorial cuts with Saffron-highlighted Arabizi `3` and Sadu diamond counters) + tilted cream sticker badge with bespoke inline SVG `<path>` calligraphy for **`جمعه`** — zero dependency on remote fonts for the wordmark. Progressive Google Fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `Space Grotesk`) with strong geometric fallbacks (zero `Courier New`, zero `Arial Black`).
- **Verification Tooling**: Python Playwright (`playwright.sync_api`) + `/usr/bin/google-chrome` (Chrome 158) headless browser verification across desktop (`1440×900`) and mobile (`390×844`) viewports, both online and offline.

## Code Layout
- `/home/antigravity/voltstage/index.html` — Single-page markup (4 screens, 4 modals, 2 overlays, bespoke SVG `JAM3A` + `جمعه` wordmark)
- `/home/antigravity/voltstage/css/styles.css` — Complete JAM3A "Majlis Risograph" design system & responsive layouts
- `/home/antigravity/voltstage/js/game.js` — Game engine, daylight `COLOR_PRESETS` (with `ink` contrast), theme-aware `renderOrbitalSVG()`, brand/copy updates
- `/home/antigravity/voltstage/js/audio.js` — Web Audio API synth engine (preserved intact)
- `/home/antigravity/voltstage/js/data/categories_gaming.js` — 18 gaming categories, 108 questions (preserved intact)
- `/home/antigravity/voltstage/js/data/categories_pop.js` — 14 pop-culture categories, 84 questions (preserved intact)
- `/home/antigravity/voltstage/js/data/categories_knowledge.js` — 16 knowledge categories, 96 questions (preserved intact)
- `/home/antigravity/voltstage/js/data/core_blitz.js` — 12 Family Feud Top-5 surveys, 1,000 pts each (preserved intact)
- `/home/antigravity/voltstage/assets/categories/*.jpg` — 48 verified real category photos (preserved intact)
- `/home/antigravity/voltstage/build-standalone.js` — Standalone bundler outputting `dist/jam3a-standalone.html`
- `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/efa42c55-0a09-46bb-9a5f-9b351407438f/jam3a.html` — Final published standalone HTML artifact

## Feature Inventory
Every Survey feature is assigned to M1 (none unassigned):

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Custom JAM3A + جمعه Wordmark | Bespoke offline-safe inline SVG `<path>` display lettering for `JAM3A` (with Saffron `3`) + tilted cream `جمعه` Arabic calligraphy sticker badge; zero `RING RUSH`/`VOLTSTAGE` user-facing copy | M1 | survey_1, survey_2, survey_3 |
| 2 | Clean Uncluttered Landing Screen | Full-bleed Terracotta × Emerald split with Sadu diamond seam, floating circular `? HOW TO PLAY` and Settings stickers, tilted Players Card (2 team names + 6 daylight color swatches), prominent circular Start Game CTA + Quick Match pill, fits 100dvh cleanly | M1 | survey_2, survey_3 |
| 3 | How To Play & Settings Modals | Warm Ivory cardstock modals with high-contrast Espresso Ink text (removing `style="color:#fff"`), 4 numbered colored rule cards, tactile pill toggles for Clock/First Pick/SFX | M1 | survey_1, survey_2, survey_3 |
| 4 | Category Draft (48 Real Photos) | Warm Sunlit Linen tabletop, sticky Draft tray (3 packs/team = 6 total), filter tabs (`all`/`gaming`/`pop`/`knowledge`), live search, Random Fill, Clear, collectible photo cards with dark scrim removed so all 48 real photos shine | M1 | survey_1, survey_2, survey_3 |
| 5 | 6-Sector Orbital Core Board | Tactile inlaid tabletop SVG medallion (`renderOrbitalSVG` updated to warm paper tiers, 3px Espresso Ink strokes, daylight team fills + `team.ink` checkmarks, cardstock sticker category plates, Saffron Sector Lock +400 halo, Arc Surge +300/+500/+700 ribbons, Center Core progress & ready starburst) | M1 | survey_1, survey_2, survey_3 |
| 6 | Party Host Mode & Arena HUD | Team scorecards with active-turn emphasis, Voltage Streaks (`1.0x`/`1.25x HOT`/`1.5x MAX`), lifeline chips, `-100`/`+100` nudges, Swap Turn, 25-step Undo, Help, SFX toggle, End Match, footer bonus legend + ticker + toast | M1 | survey_2, survey_3 |
| 7 | Question Modal, 3 Lifelines & Call-a-Friend | Warm Ivory card with Polaroid category thumb, timer bar (pause/+15s/warn/danger), Call a Friend (60s `#call-overlay`), Second Shot (1st miss -> 15s), Double Down 2x (-50% penalty on fail/steal), Pass for Steal, Reveal Answer drawer (`--emerald-soft`), keyboard shortcuts (`Space`/`T`/`1`/`2`/`0`/`Esc`) | M1 | survey_2, survey_3 |
| 8 | 1,000-pt Family Feud Core Blitz | 12 Top-5 surveys, spoiler-free alias guess matching, manual slot flips, Saffron revealed slots, 3 Strike Boxes + comic-ink `#strike-splash`, Swap Survey, Reveal All, Award Pot, daylight-readable feedback colors | M1 | survey_2, survey_3 |
| 9 | Victory Screen & Confetti | Champion Certificate card (`JAM3A CHAMPIONS`), winner Saffron highlight + sticker stamp, 2 readable stat cards, JAM3A confetti palette, New Draft / Quick Rematch / Title Screen | M1 | survey_2, survey_3 |
| 10 | Standalone Bundle & Artifact | `node build-standalone.js` bundles CSS + 6 JS files + 48 base64 JPEGs into `dist/jam3a-standalone.html`, verified offline/online in headless Chrome, published to artifact `jam3a.html` | M1 | survey_1, survey_2, survey_3 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|--------------|--------|
| 1 | M1: Full JAM3A (جمعه) Visual Redesign, Rebranding, Standalone Build & E2E/Visual Verification | Complete redesign across `index.html`, `css/styles.css`, `js/game.js`, `build-standalone.js`, preserving all mechanics, verifying via Playwright + Chrome screenshots (desktop & mobile, offline & online), and publishing `jam3a.html` artifact | none | DONE (`dist/jam3a-standalone.html`, SHA-256 `b102e3acc531fcf8b1acc25f75eb0bb0596d5e95d7a32112d084bbbe100593d9`, unanimous Iter 2 Gate PASS) |

## Interface Contracts & Coupling Guardrails
1. **DOM & JS Bindings (`explorer_survey_3/handoff.md §1.4`)**:
   - Preserve ALL 103 DOM IDs, 6 query selectors (`.swatch`, `.seg-btn`, `.filter-tab`, `.orbit-node.open`, `.strike-box`, `.nudge-btn`), 7 `data-*` attributes (`data-val`, `data-group`, `data-team`, `data-delta`, `data-sector`, `data-ring`, `data-early-armed`), and JS-toggled classes (`.hidden`, `.show`, `.active`, `.active-turn`, `.filled`, `.picked-0`, `.picked-1`, `.hot`, `.overdrive`, `.used`, `.armed`, `.warn`, `.danger`, `.revealed`, `.masked`, `.hit`, `.winner`, `.open`, `.claimed`, `.burned`, `.locked`, `.ready`, `.core-pulse`, `.orbit-pts-text`).
   - Preserve `window.VOLT_CATEGORIES_*`, `window.VOLT_CORE_BLITZ`, `window.VOLT_CATEGORY_IMAGES`, and `window.VoltAudio` globals so data/audio files require zero breaking changes.
2. **Team Color Contract (`js/game.js` ↔ `css/styles.css`)**:
   - `COLOR_PRESETS` defines `{ name, hex, dark, shadow, ink }` and syncs `--t1`, `--t1-dark`, `--t1-shadow`, `--t1-ink`, `--t2`, `--t2-dark`, `--t2-shadow`, `--t2-ink` on `:root` (fixing the undefined `t.color.glow` bug at `js/game.js:542`).
3. **Standalone Bundler Contract (`build-standalone.js` ↔ `index.html`)**:
   - Keep exact `<link rel="stylesheet" href="css/styles.css" />` and `<!-- Data & Engine Scripts -->` markers in `index.html` so `node build-standalone.js` inlines everything cleanly.
   - Output `dist/jam3a-standalone.html` (and copy/publish to `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/efa42c55-0a09-46bb-9a5f-9b351407438f/jam3a.html`).

## Reference Artifacts
- `/home/antigravity/voltstage/.agents/teamwork/ORIGINAL_REQUEST.md` — verbatim user request
- `/home/antigravity/voltstage/.agents/teamwork/explorer_survey_1/handoff.md` — codebase, DOM, CSS & build inventory
- `/home/antigravity/voltstage/.agents/teamwork/explorer_survey_2/handoff.md` — Zoor analysis & complete JAM3A "Majlis Risograph" design system
- `/home/antigravity/voltstage/.agents/teamwork/explorer_survey_3/handoff.md` — mechanics, hardcoded dark/neon hotspots, coupling guardrails & E2E plan
- `/tmp/zoor_ref.png` — visual craft reference screenshot
