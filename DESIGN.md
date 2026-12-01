# Design System — Abhinav Vashishtha's Portfolio

## 1. Direction
**Ink & Vermilion** — a printed manga volume, not a screen: cream paper stock, ink rules, halftone
screentone, one vermilion spot colour, and a real 3D book plate in the hero. Two borrowed motifs sit
inside it: manhwa **system windows** (skills, hero readout) and a **record sleeve** (About). Nothing
is glossy, nothing is rounded, nothing glows unless it is ink on paper.

## 2. Palette
Paper (default, `:root`)

- Paper `#f2ece0`, sunken `#e6dcc8`, panel `#fbf7ee`, panel-2 `#efe6d3`
- Ink `#14110e`, soft rule `#c7baa1`, text `#14110e`, muted `#6b6053`
- Vermilion `#d93f26` (primary/active), seal teal `#1f6f63` (status), ochre `#a8761a`, indigo `#2f4a7a`

Night edition (`body.theme-night`)

- Paper `#131110`, sunken `#0c0a09`, panel `#1c1815`, panel-2 `#262019`
- Ink `#060505`, text `#f4ede1`, muted `#a89a87`
- Vermilion `#ff6a4d`, teal `#58c9b4`, ochre `#e0b055`, indigo `#86a9d8`

Legacy token names are aliased so components keep working: `--pink`→vermilion, `--mint`→teal,
`--amber`→ochre, `--violet`→indigo. No violet or lavender appears anywhere in the design.

## 3. Typography
- Display (`--font-display`): **Anton** — hero name, section titles (tight, uppercase, poster scale).
- Head/body (`--font-head` / `--font-body`): **Archivo** — headings, UI, 17px running text.
- Mono (`--font-mono`): **JetBrains Mono** — section indices, tags, meta, stat readouts, ticker.
- Japanese (`--font-jp`): **Noto Serif JP** — vertical section labels only (`data-jp` on `.sec-head`).

## 4. Surfaces, rules, texture
- One panel style: 3px ink border, `8px 8px 0` ink shadow, square corners. Buttons use 2.5px and
  `5px 5px 0`.
- Paper texture: a 5px halftone dot grid on `body` plus a 50% multiply fibre wash; a light gradient
  at the left binding edge.
- `.sys-window` is the manhwa plate: ink plate, paper type, inner hairline, vermilion corner bracket,
  mono header. It inverts in the night edition.
- Accents never fill large areas: vermilion is a seal, a rule end, a number, a 26px stamp.

## 5. Motion
- Easings: `--ease-out` for travel, `--ease-spring` for lifts/pops, `--ease-soft` for colour.
- Hero: pointer position sets `--mx/--my` → spotlight wash, sprite parallax and the scene's parallax;
  the name animates in per letter and each letter lifts on hover.
- Reveals: `.reveal` + `useReveal` (IntersectionObserver plus a scroll sweep); the section rule scales
  in from its left edge.
- Nav: shrinks on scroll, vermilion progress bar, active link underline; the hero clears the trail.
- Ticker: seamless marquee, pauses on hover.
- Carousel: fling momentum from pointer velocity, pointer tilt on the ring, spring dots.
- `prefers-reduced-motion`: everything rests, reveals show final state, the WebGL scene renders once.

## 6. The 3D plate (`src/components/PanelScene.jsx`)
- Lazy-loaded three.js chunk; transparent canvas inside a framed `.hero-stage`, so the paper shows
  through and the CSS halftone sits over the render.
- Six manga sheets floating at different depths, one per project, each painted procedurally on a
  canvas: sun cover, gutter page, balloon page, radial speed page, four-strip page and seal page.
  `MeshBasicMaterial` keeps them unlit, like photographed paper.
- Pointer: parallax scaled by depth; the sheet under the cursor lifts in front of the cover, turns to
  face the camera and stays bright while the others drop to 82% tone. There is no idle loop — the
  renderer sleeps when nothing is moving.
- Each sheet is double-sided: clicking it flips to a printed metric back (`600+ minutes localized`,
  `94% recognition accuracy`), its own canvas texture. The caption under the plate turns into a live
  tag — `03 / 06 · InsightViz · Aug – Nov 2025` plus a **case study** button that opens the shared
  dialog (state owned by `App`, dialog owned by `Projects`).
- DPR capped at 1.75, `low-power` preference, disposed on unmount; reduced motion removes parallax
  and snaps the lift.

## 7. Project volumes
- `perspective: 3400px` stage (`clamp(520px, 40vw, 600px)`), six 400×460 volumes at 60° on a 500px
  radius. Each card carries a printed spine (8px ink + 3px vermilion) and a red seal on the front.
- Drag with fling, ← → keys, arrows, dots, click a side card to focus. Back cards are `inert`.
  Pointer capture is taken only after the 6px drag threshold so clicks reach card buttons.
- Below 900px the ring flattens into a scroll-snap strip and every card is focusable.
- Each card opens the case-study dialog: pitch, Problem/Solution/Impact, bullets, tags, confidentiality
  note, repo link. Escape, overlay click and the close button dismiss it; focus moves in and returns.

## 8. Section set
Hero (3D plate + character-file readout) → OP ribbon ticker → Projects → About (record sleeve with
portrait and numbered liner notes) → Experience → Skills (system windows, `MOD 01`–`MOD 08`) →
Education → Achievements → Contact → footer.

## 8a. Side rails (≥1400px)
Two fixed plates frame the page in the gutters; each is `clamp(96px, 7vw, 138px)` wide and sits
clear of the 1180px content column (the HUD ends 116px before the hero text at 1600px).
- **Left — game HUD** (`HudRail`): a segmented XP gauge filled from scroll progress, a folio counter
  `05 / 08`, a "quest" line naming the section in view (IntersectionObserver), and three key caps
  (`←` `→` `esc`) that press when the keys are used. Decorative duplicate, so `aria-hidden`.
- **Right — lo-fi deck** (`DeckRail`): groove-textured disc that spins only while playing, track meta,
  a 14-bar analyser waveform and a play/pause button (`aria-pressed`). The audio is a 4-bar 76 bpm loop
  rendered offline with Web Audio in `src/lib/lofi.js` — pad, bass, kick, swung hats and vinyl bed;
  no audio files, no autoplay, rendered once and cached.
- Below 1400px both rails are `display: none`; the dialog (portalled) and nav paint above them.

## 9. Pixel art
Sprites stay, recoloured for print: hand-drawn 12×12 character maps in `src/components/sprites.js`,
rendered as crisp SVG rects by `PixelSprite` (ink outline, paper, vermilion or teal accent). They are
used as project icons and page decorations (registration-mark stars).

## 10. Breakpoints
- `< 480px` full-width CTAs, compact theme switch, extra hero bottom room
- `< 768px` nav links hidden, section titles wrap, Japanese labels hidden
- `< 900px` carousel becomes a horizontal snap strip
- `< 960px` single-column hero, plate maxes at 420px
- `< 860px` About and Contact stack
