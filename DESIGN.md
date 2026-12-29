# Design System: LAMMA (لمة) — Sculpted Kiln Ceramic Studio

**Project:** LAMMA (`لمة`) — Bilingual Party Trivia & Family Feud Showdown  
**Version:** 1.0  
**Aesthetic Direction:** Sculpted Kiln Ceramic Studio (`ستوديو السيراميك`) — Editorial Tactile Tableware meets Modern Game-Show Craft

---

## 1. Visual Theme & Atmosphere

LAMMA (`لمة`, meaning *gathering*) rejects generic dark-mode neon esports dashboards and cartoonish thick-outlined "AI neubrutalist" templates. Its visual world is modeled after **hand-glazed studio ceramics, warm architectural limestone, and tactile heirloom tabletop objects** (inspired by Nintendo Switch studio polish, NYT Games clarity, and Wavelength's physical warmth).

- **Surface Philosophy:** Warm, unglazed matte limestone canvas (`#F4EFE6`) layered with subtle organic paper/clay micro-grain (`3.2%` SVG fractal noise) beneath **glazed porcelain cards (`#FFFEFA`)**. Instead of harsh flat black outlines or heavy solid drop-shadows, depth is communicated through whisper-crisp hairline ceramic seams (`1.25px`), top specular rim highlights (`inset 0 1px 0 rgba(255,255,255,0.9)`), and warm stone-tinted multi-layer ambient shadows.
- **Atmosphere & Mood:** Calm, welcoming, luminous, and unmistakably bespoke. The Home Screen is intentionally **pure and uncluttered**—just the sculpted architectural **LAMMA · لمة** centerpiece over a gently breathing ceramic orbital compass watermark, a crisp bilingual tagline, and two tactile primary actions (`Play · العب` and `Quick Match · جولة سريعة`). Team customization lives cleanly inside the Category Draft flow rather than crowding the front door.
- **Bilingual Identity (English + عربي):** English leads for trivia clarity and question readability, paired harmoniously with warm Arabic (`dir="rtl"`) companion labels on brand marks, buttons, headers, lifelines, bonuses, and celebration ribbons.
- **Multi-Palette Flexibility:** Players can switch live between **4 curated ceramic studio palettes** (`Kiln Ceramic`, `Sunlit Terracotta`, `Analog Mist`, `Evening Astrolabe`) with one click, updating every surface, modal, and Orbital Core wheel in real time while preserving WCAG AA contrast.

---

## 2. Color Palette & Roles

All colors are calibrated kiln-fired glazes (<80% raw saturation, zero neon glare, zero pure `#000000` black).

### 2.1 Primary Theme: Kiln Ceramic (`data-theme="ceramic"` — Default)
| Semantic Role | Descriptive Name | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | Warm Limestone Plaster | `#F4EFE6` | Global viewport canvas |
| `--bg-well` | Recessed Travertine Well | `#EAE3D5` | Segmented control tracks, empty draft slots, inset trays |
| `--surface` | Glazed Porcelain | `#FFFEFA` | Primary cards, modals, header bars, open orbital tiles |
| `--surface-elevated` | High-Fire Ivory | `#FFFFFF` | Active cards, focused inputs, lifted pills |
| `--ink` | Deep Kiln Espresso | `#1E1B18` | Primary headlines, body copy, active icons (≥14:1 contrast on porcelain) |
| `--ink-muted` | Weathered Stone | `#635B52` | Subtitles, secondary Arabic hints, metadata (≥5.4:1 contrast) |
| `--border` | Fine Grout Seam | `rgba(30, 27, 24, 0.11)` | Default hairline card & button borders |
| `--border-strong` | Kiln Edge | `rgba(30, 27, 24, 0.22)` | Focused inputs, hovered tiles, active dividers |
| `--accent` | Majorelle Cobalt Glaze | `#2648C8` | Primary CTAs (`Play · العب`), focus rings, Gaming category tag |
| `--accent-deep` | Deep Cobalt Lip | `#1A3499` | Primary CTA tactile bottom bevel & hover depth |
| `--warm` | Kiln Terracotta | `#D94B2B` | Signature `لمة` porcelain seal, strikes, alerts, Pop Culture accent |
| `--gold` | Ochre Honey Glaze | `#D89416` | Core Blitz medallion, Sector Lock halo, Arc Surge ribbons, Voltage streaks |
| `--sage` | Sage Oxide Glaze | `#168362` | Positive confirmations, World & Knowledge accent, Call-a-Friend active state |

### 2.2 Live Switchable Studio Palettes
1. **Kiln Ceramic (`ceramic`):** Warm Limestone (`#F4EFE6`), Glazed Porcelain (`#FFFEFA`), Majorelle Cobalt (`#2648C8`), Kiln Terracotta (`#D94B2B`).
2. **Sunlit Terracotta (`sunlit`):** Warm Buttercream Sand (`#F8EFE0`), Cream Porcelain (`#FFFDF7`), Burnt Clay (`#C64624`), Olive Sage (`#247356`), Saffron Honey (`#CE860D`).
3. **Analog Mist (`studio`):** Cool Matte Ceramic Mist (`#ECEFF3`), Crisp Alabaster (`#FFFFFF`), Signal Persimmon (`#DC481E`), Studio Cobalt (`#2152CE`), Slate Charcoal (`#192029`).
4. **Evening Astrolabe (`astrolabe`):** Deep Nocturne Indigo (`#131926`), Elevated Slate Porcelain (`#1C2436`), Warm Pearl Ivory (`#F4EFE6`), Burnished Brass (`#E5AF46`), Persian Teal (`#2BA88E`).

### 2.3 Team Glaze Swatches (8 High-Contrast Presets)
1. **Cobalt (`أزرق`)**: `#2648C8` (ink `#FFFEFA`)
2. **Terracotta (`فخاري`)**: `#D94B2B` (ink `#FFFEFA`)
3. **Sage (`زمردي`)**: `#168362` (ink `#FFFEFA`)
4. **Ochre (`ذهبي`)**: `#D89416` (ink `#1E1B18`)
5. **Mulberry (`توتي`)**: `#A62B66` (ink `#FFFEFA`)
6. **Iris (`بنفسجي`)**: `#6D40C9` (ink `#FFFEFA`)
7. **Aegean (`فيروزي`)**: `#0E7E8C` (ink `#FFFEFA`)
8. **Crimson (`قرمزي`)**: `#C22538` (ink `#FFFEFA`)

### 2.4 Category Group Color Coding
- **Gaming (18 packs):** Majorelle Cobalt (`#2648C8`) top accent bar & soft cobalt pill.
- **Pop Culture (14 packs):** Kiln Terracotta (`#D94B2B`) top accent bar & soft terracotta pill.
- **World & Knowledge (16 packs):** Sage Oxide (`#168362`) top accent bar & soft sage pill.

---

## 3. Typography Rules

Designed to remain **100% self-contained and crisp offline** with zero external font network dependencies:

- **Hero Wordmark (`LAMMA` + `لمة`):** Custom inline vector `<svg>` letterforms with sculpted architectural proportions, subtle ceramic highlight bevels, and a custom calligraphic `لمة` terracotta glaze seal.
- **Display & Headings (`--font-display`):** `'SF Pro Display', 'Avenir Next', 'Segoe UI', 'Plus Jakarta Sans', 'DejaVu Sans', system-ui, sans-serif` — weights `700–800`, tight editorial tracking (`-0.025em` to `-0.03em`).
- **UI Body (`--font-sans`):** `'SF Pro Text', 'Segoe UI', 'Tahoma', 'DejaVu Sans', system-ui, sans-serif` — weights `500–700`, line-height `1.45`.
- **Arabic Companion Spans (`.ar`):** Explicit `dir="rtl"`, weight `700`, comfortable `line-height: 1.5`, slightly softer visual weight (`0.84em–0.92em` relative to paired Latin display caps) so bilingual pills read effortlessly without crowding.
- **Numeric Scores, Timers & Point Badges (`--font-mono` / `.tabular`):** `'SF Pro Rounded', 'DIN Alternate', 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif` with `font-variant-numeric: tabular-nums` so countdown clocks and rolling scores never jitter horizontally.

---

## 4. Component Stylings

- **Tactile Porcelain Buttons (`.btn`):**
  - Rounded pill or soft-architectural radius (`14px` standard, `999px` for primary hero CTAs).
  - Subtle bottom glaze bevel (`box-shadow: 0 3px 0 var(--btn-lip), 0 8px 18px -6px rgba(30,27,24,0.16)`) plus top porcelain sheen (`inset 0 1px 0 rgba(255,255,255,0.28)`).
  - Hover: lifts `translateY(-2px)` with expanded ambient glow. Active/Click: compresses smoothly `translateY(1.5px) scale(0.975)`.
- **Category Photo Cards (`.cat-card`):**
  - Glazed porcelain shell (`border-radius: 18px`, `1.25px solid var(--border)`), `16:9` real-photo frame with subtle bottom scrim and `3px` color-coded group glaze bar.
  - Smooth image scale (`scale(1.045)`) on hover; crisp team-colored halo + floating owner stamp on selection.
- **Inlaid Ceramic Orbital Core Board (`#orbital-svg`):**
  - Generous `viewBox="-165 -48 1090 858"` preventing any outer label clipping.
  - Concentric porcelain platter (`r=328`) with soft radial shadow, recessed travertine grout channels between 18 annular wedges (`200` Outer Porcelain, `400` Warm Sand, `600` Sunlit Ochre), smooth hover brighten/lift, rich team-glaze fills on claim, golden Sector Lock rim halos, and dashed Ochre/Ivory Arc Surge ribbons.
  - Center **Core Blitz Medallion**: progress ring showing `0/6 → 6/6`, transforming into a luminous Ochre Honey ceramic medallion once unlocked (with pulsing aura rendered on a non-interactive sibling element so click hitboxes never jitter).
- **Modals (Question Stage, Call-a-Friend, Core Blitz, Settings, How to Play):**
  - Frosted warm backdrop (`backdrop-filter: blur(10px)`), glazed porcelain card (`border-radius: 26px`), smooth spring scale-in (`0.95 → 1`), full keyboard shortcuts (`Space`, `T`, `1`, `2`, `0`, `Esc`), and strict CSS-variable contrast across all 4 themes.

---

## 5. Layout Principles

- **Home Screen (Pure & Calm):** Single centered vertical stage occupying `100dvh` cleanly without scrolling on desktop. Slim floating top bar (brand mark left; Palette Switcher, SFX toggle, Settings, How to Play right), sculptural **LAMMA · لمة** centerpiece, concise bilingual subtitle, and two balanced CTA buttons. Zero cluttered forms.
- **Category Draft & Team Setup:** Clean compact **Teams Strip** directly beneath the draft header (editable Team 1 & Team 2 names + 8 tactile ceramic color dots each), followed by the sticky 6-slot Draft Tray with `Launch Arena · ابدأ اللعب`, bilingual category filter tabs + live search (matching pack names, taglines, and IDs like `f1`, `cod`, `lol`, `gta`), and responsive 4-column photo card grid.
- **Orbital Arena:** Balanced 3-column scoreboard HUD at top (Team 1 card with rolling score + floating `+pts` burst + streak badge + lifeline chips; Center Turn Indicator & host controls; Team 2 card), full-height centered Orbital Core SVG stage, and sleek single-line legend/ticker strip at bottom.
- **Responsive Breakpoints:** Desktop (`≥1100px`), Tablet (`768px–1099px`), Mobile (`≤767px`, tested at `390×844` with `0px` horizontal overflow and `≥44px` tap targets).

---

## 6. Motion & Audio Choreography

### Motion Tokens
- `--ease-spring`: `cubic-bezier(0.22, 1, 0.36, 1)` (primary screen/modal/hover curve)
- `--ease-pop`: `cubic-bezier(0.34, 1.56, 0.64, 1)` (tile claim, swatch pick, badge pop, score burst)
- **Choreographed Moments:** Screen fade-glide entrance, staggered draft card reveal, hover porcelain sheen sweep, animated score counter roll-up + floating `+PTS` popup, Core Blitz 3D vertical flip + Strike shake, Call-a-Friend oscillating studio soundbars, Victory ceramic tile confetti.
- **Accessibility:** All non-essential motion disables cleanly under `@media (prefers-reduced-motion: reduce)`.

### Ceramic Studio Sound Engine (`js/audio.js`)
Zero external audio assets—100% Web Audio API routed through a warm studio low-pass filter (`3600 Hz`) so every sound feels woody, glazed, and musical rather than harsh:
- **Micro-Interactions:** Whisper-soft throttled `hover()` woodblock tick, crisp `click()` porcelain tap, two-step `toggle()` switch for filters/settings/swatches, 3-note pentatonic `themeSwitch()` chime, airy `modalOpen()` / `modalClose()` sweeps, and `screenTransition()` harmonic chord.
- **Gameplay Events:** Warm marimba `draftPick()` / `draftRemove()`, ascending glass-ceramic `openNode()`, wooden metronome `tick()` / low gong `timeUp()`, harp-like `reveal()`, joyful major-9th `correct()`, muted soft `wrong()`, charged `doubleDown()`, crystalline `secondShot()`, studio intercom `callRing()`, celebratory `bonusFanfare()`, classic studio bell `feudFlip()`, punchy `feudStrike()`, rewind `undo()`, directional `nudge()`, and triumphant `victory()` fanfare.

---

## 7. Anti-Patterns (Strict Prohibitions)
- **No AI-template thick black comic outlines (`3px+ solid #000`) or flat slab drop-shadows.**
- **No generic geometric clip-art blocks next to the logo.**
- **No neon glows, pure `#000000` black backgrounds, or cluttered form grids on the Home Screen.**
- **No raw Unicode emojis as UI chrome icons** (inline geometric SVGs only).
- **No external CDN dependencies** (fonts, icons, images, or audio) that break offline play.
- **No hardcoded inline text colors** that fail contrast when switching between Light and Evening Astrolabe palettes.
