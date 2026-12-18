---
name: "Thẻ lâm sàng theo bệnh"
description: "Calm medical teal-red-white clinical checklist workbench for offline Vietnamese primary care guideline lookup, patient-filtered rules, and dosing."
colors:
  clinic-shell: "#0a6c8f"
  medical-blue: "#0a6c8f"
  medical-blue-deep: "#08566f"
  ice-blue-tint: "#e9f6fa"
  ice-blue-border: "#b5dceb"
  alert-red: "#c81e1e"
  alert-red-ink: "#991b1b"
  alert-red-tint: "#fef2f2"
  alert-red-border: "#f3b4b4"
  caution-amber: "#925103"
  caution-amber-ink: "#7c4302"
  caution-amber-tint: "#fffbeb"
  caution-amber-band: "#fef3c7"
  caution-amber-border: "#f0cd83"
  verified-emerald: "#156b4e"
  verified-emerald-tint: "#ecfdf5"
  verified-emerald-border: "#a4dec7"
  clinic-paper: "#f5f8fa"
  pure-card: "#ffffff"
  cool-wash: "#edf3f6"
  slate-ink: "#102a36"
  muted-slate: "#4a6170"
  hairline-mist: "#d7e3ea"
  border-slate: "#b4c8d3"
  shell-mist: "#cfe3f7"
  night-bg: "#0e1a22"
  night-surface: "#13222c"
  night-shell: "#13222c"
  night-ink: "#e8f1f5"
typography:
  metric-display:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
    fontFeature: "tnum"
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.03rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  label:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    letterSpacing: "0.05em"
  caption:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.45
  citation-mono:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "99px"
spacing:
  2xs: "4px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  2xl: "20px"
  3xl: "28px"
  4xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.medical-blue}"
    textColor: "{colors.pure-card}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.medical-blue-deep}"
    textColor: "{colors.pure-card}"
  button-secondary:
    backgroundColor: "{colors.pure-card}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "42px"
  button-secondary-hover:
    backgroundColor: "{colors.ice-blue-tint}"
    textColor: "{colors.slate-ink}"
  button-reset:
    backgroundColor: "{colors.pure-card}"
    textColor: "{colors.alert-red-ink}"
    rounded: "{rounded.sm}"
    padding: "5px 11px"
    height: "36px"
  button-reset-hover:
    backgroundColor: "{colors.alert-red-tint}"
    textColor: "{colors.alert-red-ink}"
  input-field:
    backgroundColor: "{colors.pure-card}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
    height: "42px"
  shell-header:
    backgroundColor: "{colors.clinic-shell}"
    textColor: "{colors.pure-card}"
    padding: "12px 16px 14px"
  patient-ribbon:
    backgroundColor: "{colors.ice-blue-tint}"
    textColor: "{colors.slate-ink}"
    padding: "8px 0"
    height: "48px"
  unvalidated-pill:
    backgroundColor: "{colors.caution-amber-band}"
    textColor: "{colors.caution-amber-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  clinical-card:
    backgroundColor: "{colors.pure-card}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.lg}"
    padding: "11px 15px"
  clinical-card-inferred:
    backgroundColor: "{colors.caution-amber-tint}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.lg}"
    padding: "11px 15px"
  rule-band-then:
    backgroundColor: "{colors.ice-blue-tint}"
    textColor: "{colors.slate-ink}"
    padding: "11px 15px"
  page-chip:
    backgroundColor: "{colors.ice-blue-tint}"
    textColor: "{colors.medical-blue}"
    typography: "{typography.citation-mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  tri-state-yes:
    backgroundColor: "{colors.alert-red}"
    textColor: "{colors.pure-card}"
    padding: "5px 11px"
    height: "38px"
  tri-state-no:
    backgroundColor: "{colors.medical-blue}"
    textColor: "{colors.pure-card}"
    padding: "5px 11px"
    height: "38px"
  banner-warn:
    backgroundColor: "{colors.alert-red-tint}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.md}"
    padding: "12px 15px"
  banner-note:
    backgroundColor: "{colors.ice-blue-tint}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.md}"
    padding: "12px 15px"
  disease-card:
    backgroundColor: "{colors.pure-card}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.lg}"
    padding: "15px 16px 12px"
---

# Design System: Thẻ lâm sàng theo bệnh

## Overview
**Creative North Star: "The Calm Clinic Checklist"**

This interface treats clinical guidelines like a structured, well-lit bedside checklist rather than a crowded hospital ERP or a harsh black-and-white timetable. Soft cool-white clinic paper separates crisp white decision cards so a primary care physician on a phone or clinic monitor can enter patient parameters once, collapse the parameter drawer into a single summary ribbon, and scan `NẾU` (condition) and `THÌ` (action) rule bands with right-aligned guideline page citations in under a second.

Visual restraint is a clinical safety feature. Every chromatic signal carries one unambiguous meaning: calm medical blue organizes navigation and action bands, clinical red is withheld exclusively for severe alerts, out-of-range locks, positive red-flag findings, and session reset, and warm amber marks inferred `[Suy ra]` guidance and unvalidated study status so safety disclaimers can never blend into routine chrome. Both light clinic-paper mode and a low-glare dark night-shift mode run from one static HTML file with CSS `light-dark()` tokens and zero external runtime dependencies beyond optional Google Fonts.

**Key Characteristics:**
- Calm medical blue, clinical red, and cool-white clinic paper with automatic and manual night-shift dark mode (`Theo máy → Sáng → Tối`).
- Two-band `NẾU` / `THÌ` clinical rule cards with tabular monospace card IDs (`IBM Plex Mono`) and right-aligned source-page chips.
- Single-line collapsible patient context ribbon that keeps live age, weight, height, sex, and audience pills visible without stealing card viewport space.
- Explicit three-state clinical sign controls (`Có` / `Không` / `Chưa khai thác`) and full-perimeter safety banners that never soften unvalidated or `[Suy ra]` provenance.
- Single-file offline resilience with crisp inline SVGs, system-font fallback stacks, and mobile-first responsive sheets and stacked tables.

## Colors
A calm, high-legibility medical palette anchored in deep clinic navy and cool white paper, reserving red for clinical danger and amber strictly for inference and unvalidated safety gates. All `:root` tokens adapt between light and dark night-shift themes via CSS `light-dark()` (shipped values refined slightly from the initial direction brief for stronger contrast and tonal cohesion, such as `#0a6c8f` shell, `#0a6c8f` primary blue, `#f5f8fa` paper, `#925103` amber, and `#0e1a22` dark canvas).

### Primary
- **Clinic Shell** (`#0a6c8f`, dark `#13222c`, `--shell`): Top medical header bar housing disease switcher pills, page title, safety pill, and theme toggle.
- **Medical Blue** (`#0a6c8f`, dark `#60a5fa` for links/text and `#2563eb` for filled buttons, `--blue` / `--blue-btn`): Primary CTAs, pressed filter chips, active step rail buttons, links, card codes, calculated dose readouts, and keyboard focus rings.
- **Medical Blue Deep** (`#08566f`, dark `#93c5fd` hover text / `#1d4ed8` hover fill, `--blue-hover` / `--blue-btn-hover`): Hover state for primary buttons and links.
- **Ice-Blue Tint** (`#e9f6fa`, dark `#152840`, `--blue-soft`): Collapsible patient context ribbon background, flush `THÌ` action bands inside clinical cards, active tab pills, informational `.note` banners, highlighted table rows (`.dchon`), and quick tool buttons.
- **Ice-Blue Border** (`#b5dceb`, dark `#28496e`, `--blue-line`): Perimeter and divider borders for the patient ribbon, `THÌ` bands, `.page-chip`, `.note`, `.kres`, and `.tool-btn`.

### Secondary
- **Alert Red** (`#c81e1e`, dark `#f87171` accents / `#dc2626` button fills, `--red` / `--red-btn`): Positive clinical findings (`Có` in `.tri`), rejection decisions (`Cần sửa` / `Bỏ` in review), jump-highlighted card borders (`.card.hit`), and invalid simulation choices.
- **Alert Red Ink** (`#991b1b`, dark `#fecaca`, `--red-ink`): High-contrast warning headings inside `.warn`, severe clinical verdicts (`.kres.sev`), `#reset` (`Ca mới`) button text, and `.tag.r` red flags.
- **Alert Red Tint** (`#fef2f2`, dark `#2a1418`, `--red-soft`): Full-surface tint for `.warn` safety banners, severe assessment verdicts (`.kres.sev`, `.kbar.sev`), negative feedback boxes, and `#reset` hover states.
- **Alert Red Border** (`#f3b4b4`, dark `#7f252c`, `--red-line`): Full-perimeter border for `.warn`, `.kres.sev`, `#reset`, `.tag.r`, and the 3px highlight halo on `.card.hit`.

### Tertiary
- **Caution Amber** (`#925103`, dark `#fbbf24`, `--amber`) & **Caution Amber Ink** (`#7c4302`, dark `#fde68a`, `--amber-ink`): Text, card codes, and `THÌ` labels on inferred `[Suy ra]` cards, unvalidated status lines (`.dcard-st`), and the header `.unval-pill`.
- **Caution Amber Tint** (`#fffbeb`, dark `#261e10`, `--amber-soft`) & **Caution Amber Band** (`#fef3c7`, dark `#332712`): Surface tint for inferred `.card.inf` / `.qcard.inf` cards, `.tag.f` `[Suy ra]` pills, the `.unval-pill` badge, and the flush `THÌ` band inside inferred cards.
- **Caution Amber Border** (`#f0cd83`, dark `#785218`, `--amber-line`): Perimeter and band divider borders on inferred cards and `[Suy ra]` tags.
- **Verified Emerald** (`#156b4e`, dark `#34d399` accents / `#047857` button fills, `--ok` / `--ok-btn`), **Verified Emerald Tint** (`#ecfdf5`, dark `#10261f`, `--ok-soft`), & **Verified Emerald Border** (`#a4dec7`, dark `#1f5a46`, `--ok-line`): Strictly reserved for physician-approved states (`.unval-pill.ok`), saved review items (`.dv.ok`, `Đồng ý` pressed), and correct quiz/simulation answers (`.simopt.ok`, `.simfb`).

### Neutral
- **Clinic Paper** (`#f5f8fa`, `--bg`) & **Night Background** (`#0e1a22`, `--bg` dark): Primary page canvas and subtle card/disease-card footer wells (`.src`, `.dcard-foot`, `.dgr`, `.tri`).
- **Pure Card** (`#ffffff`, `--surface` / `--on` / `--shell-ink`) & **Night Surface** (`#13222c`, `--surface` dark): Elevated card containers, inputs, sticky nav bar, assessment sidebars, and crisp white text on solid dark/primary fills.
- **Cool Wash** (`#edf3f6`, dark `#19283d`, `--soft`): Table headers (`th`), modebar track, neutral tags (`.tag`), progress bar tracks (`.qbar`), and subtle hover fills.
- **Slate Ink** (`#102a36`, `--ink`) & **Night Ink** (`#e8f1f5`, `--ink` dark): Primary body copy, headings, and table values.
- **Muted Slate** (`#4a6170`, dark `#9cb1ca`, `--mut`): Secondary metadata, labels, source footers, inactive tabs, and placeholder copy.
- **Hairline Mist** (`#d7e3ea`, dark `#23354d`, `--line`) & **Border Slate** (`#b4c8d3`, dark `#354e6e`, `--line-strong`): Card perimeters and internal dividers (`--line`), and interactive control borders, dashed empty states, and scrollbar thumbs (`--line-strong`).
- **Shell Mist** (`#cfe3f7`, `--shell-mut`) & **Night Shell** (`#13222c`, `--shell` dark): Secondary header metadata text and night-shift header chrome; translucent header chips use `rgba(255,255,255,.12)` resting and `.22` hover in light mode (`.08` / `.16` in dark mode).

### Named Rules
**The Clinical Traffic-Light Separation Rule.** Calm medical blue (`#0a6c8f` shell, `#0a6c8f` primary actions, `#e9f6fa` action bands) carries all navigation, interactive chrome, and `THÌ` guidance; unmistakable clinical red (`#c81e1e`, `#fef2f2`) is reserved strictly for severe alerts, out-of-range locks, positive red-flag findings (`Có`), rejection actions, and destructive session reset (`Ca mới`); warm amber (`#925103` / `#7c4302`, `#fffbeb` / `#fef3c7`) is reserved exclusively for `[Suy ra]` inferred cards and unvalidated status indicators; emerald (`#156b4e`, `#ecfdf5`) signals verified or approved states only. Audit test: no decorative badge, section accent, or routine CTA may borrow clinical red or safety amber.

**The Night-Shift Parity Rule.** Every surface, border, ink, and semantic tint is declared through CSS `light-dark()` so clinic paper (`#f5f8fa` / `#ffffff`) transitions cleanly to low-glare night-shift slate (`#0e1a22` / `#13222c`) without losing semantic hue separation or legibility.

## Typography
**Display & Body Font:** `Be Vietnam Pro` (`'Be Vietnam Pro', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`, loaded at weights 400, 500, 600, 700), chosen for clear Vietnamese diacritic stacking at compact mobile sizes and crisp clinical neutrality with graceful offline fallback.

**Label-Mono & Data Font:** `IBM Plex Mono` (`'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace`, loaded at weights 500 and 600), paired with `font-variant-numeric: tabular-nums` for clinical card codes, source-page chips, patient parameter pills, calculated doses, and tabular figures.

### Hierarchy
- **Metric Display** (`IBM Plex Mono`, 600, `1.75rem`, line-height `1.15`, `tabular-nums`): Primary calculated dose figures (`.big`) and spaced-repetition stat counters (`.otst b`, line-height `1.1`). Compact lookup/verdict readouts step down to `1.35rem` (`.big-sm` and `.kres .big`, the latter switching to `Be Vietnam Pro` 700 for prose verdicts).
- **Headline** (`Be Vietnam Pro`, 700, `1.45rem`, line-height `1.2`, tracking `-0.02em`): Top shell page title (`h1`), compacting to `1.15rem` at `<=600px`.
- **Section Title** (`Be Vietnam Pro`, 700, `1.25rem`, line-height `1.28`, tracking `-0.015em`): View and step headings (`h2`), compacting to `1.12rem` at `<=600px`.
- **Title** (`Be Vietnam Pro`, 700, `1.03rem`, line-height `1.35`): Subsection headings (`h3`, separated by a `1px` hairline top border and `14px` top padding), with `16px` (`1rem`) bold titles on `.dcard-top b` and `.mod b`, and `0.95rem` on `h4`.
- **Body** (`Be Vietnam Pro`, 400, `15.5px`, line-height `1.6`, max measure `74ch` for standalone paragraphs): Primary clinical `NẾU` / `THÌ` prose (line-height `1.58` inside `.c-rule`), descriptions, and quiz prompts (`17px` in `.qq`).
- **Code** (`IBM Plex Mono`, 600, `15px`, tracking `-0.01em`, `tabular-nums`): Clinical card identifiers (`.code`, e.g., `NG-01`) and inline cross-reference links (`.lk`, `0.94em`).
- **Label** (`Be Vietnam Pro`, 700, `11.5px`, tracking `0.05em`, uppercase): Functional `NẾU` and `THÌ` row tags inside the `48px` rule-band column (`.k`, `.k.t`), plus the inline `12.5px` (`0.04em`) `BỆNH NHÂN` ribbon prefix (`.pt-sum-lbl`).
- **Caption** (`Be Vietnam Pro`, 500–600, `12.5px`, line-height `1.45`): Form labels (`label`, 600), card source footers (`.src`), header subtitle (`.sub`, `13.5px`), and muted helper text (`.mut`, `13.5px`).
- **Citation Mono** (`IBM Plex Mono`, 600, `12px`, `tabular-nums`): Right-aligned source-page chips (`.page-chip`), disease card count badges (`.dcard-cnt`), and `12.5px` patient summary pills (`.pt-pill`).

### Named Rules
**The Tabular Numerals Rule.** All card IDs (`.code`), page citations (`.page-chip`), calculated doses (`.big`), spaced-repetition counters (`.otst b`), and data table cells (`td`, `th`) enforce `font-variant-numeric: tabular-nums` and set numeric identifiers and doses in `IBM Plex Mono` so columns and decimal doses align cleanly during rapid scanning.

## Layout
A responsive single-column-to-adaptive-grid workbench centered in a `1180px` max-width container (`.wrap`) inside fluid horizontal bands (`.band`, `padding-inline: max(3.5vw, 16px)`). Vertical flow follows a fixed top-to-bottom clinical hierarchy: medical shell header (`header.shell`), collapsible patient context ribbon (`.pt-ribbon`), sticky unified mode-and-tab navigation bar (`.nav-shell`, `position: sticky; top: 0; z-index: 20`), and main workspace (`main`, `padding-top: 16px`, `padding-bottom: 32px`, `scroll-padding-top: 116px`).

**Grid & Container Patterns:**
- **Clinical card grid (`.cards`):** `repeat(auto-fill, minmax(min(100%, 460px), 1fr))` with `14px` gap (2 columns on wide desktop, 1 column on narrow screens).
- **Home quick launcher (`.home-quick`):** `minmax(0, 1.4fr) minmax(0, 1fr)` split with `14px 18px` gap pairing symptom search with a 2-column `.home-quick-tools` pair.
- **Disease & module grid (`.mods`):** `repeat(auto-fill, minmax(min(100%, 300px), 1fr))` with `12px` gap.
- **Dosing calculator grid (`.grid2`):** `repeat(auto-fit, minmax(min(100%, 480px), 1fr))` with `16px` gap.
- **Clinical assessment workbench (`.kgrid`):** Asymmetric `minmax(0, 1.4fr) minmax(310px, 1fr)` with `20px` gap pairing sign checklists (`.kmain`) against a sticky live verdict sidebar (`.kside`, `top: 68px`, `max-height: calc(100vh - 84px)`).
- **Step rail (`.rail`):** Equal-width `repeat(var(--n, 7), minmax(0, 1fr))` grid (`8px` gap) collapsing to a horizontal scroll-snap strip (`124px` tiles) on mobile.
- **Patient inputs (`.pt`):** `repeat(auto-fit, minmax(130px, 1fr))` with `10px` gap (`2` columns at `<=600px`).
- **Spaced-repetition stats (`.otst`):** 4-column segmented strip on desktop collapsing to a `2×2` bordered grid at `<=600px`.

**Responsive Breakpoints:**
- `<=860px`: Stacks `.nav-inner` vertically with a 3-column `.modebar`, collapses `.home-quick` and `.kgrid` to one column, and transforms `.kside` into a fixed bottom sheet (`z-index: 30`) topped by a `60px` `.kbar` live verdict bar.
- `<=760px`: Converts `.rail` into a horizontal scroll-snap strip (`124px` wide, `60px` min-height, 2-line label clamp).
- `<=600px`: Compacts shell header and single-line scrollable patient ribbon (`42px` min-height), hides `.lg` extended labels and `.pt-empty`, switches `.c-rule` from `48px 1fr` to a stacked 1-column layout, and transforms `.stack` tables into `data-l`-prefixed vertical cards.

**Horizontal Overflow Affordance:** Scrollable strips (`.sx` on `#benhbar`, `#ptsum`, `#rail`, `#tabbar`, `#who`) hide native scrollbars and apply `36px` edge fade masks (`.fl`, `.fr`) dynamically via scroll listeners.

**Spacing Rhythm:** Anchored on compact clinical steps (`4px`, `6px`, `8px`, `12px`, `14px`, `16px`, `20px`, `28px`, `40px`), keeping touch targets at `>=42px` for primary buttons/inputs (`36px`–`38px` for compact ribbon/chip/tri-state controls).

## Elevation & Depth
Flat-leaning tonal layering with whisper-quiet ambient shadows. Cards rise off cool clinic paper (`#f5f8fa`) through crisp white fill (`#ffffff`), `1px` structural hairlines (`#d7e3ea`), and minimal downward shadows rather than heavy drop shadows or frosted-glass blurs.

**Shadow Vocabulary:**
- **Subtle Resting Lift (`--shadow-sm`):** `0 1px 2px rgba(15,44,77,.05)` in light mode (`0 1px 2px rgba(0,0,0,.35)` in dark mode) — applied to `.card`, `.dcard`, `.mod`, `.calc`, `.kside`, `.kg`, `.dv`, `.qcard`, `.otst`, `.rail button`, `.home-quick`, `.find input`, sticky `.nav-shell`, and the active segment in `.modes`.
- **Interactive Hover & Highlight Lift (`--shadow-md`):** `0 4px 12px rgba(15,44,77,.08)` in light mode (`0 6px 18px rgba(0,0,0,.45)` in dark mode) — applied on `.mod:hover`, `.dcard:hover`, and combined with a `3px` red ring (`0 0 0 3px var(--red-line)`) on jump-targeted `.card.hit`.
- **Mobile Verdict Sheet (`sheet-up`):** `0 -8px 24px rgba(15,44,77,.18)` — upward shadow anchoring the fixed bottom `.kside` drawer at `<=860px`.
- **Focus Ring:** `2.5px solid var(--blue)` with `2px` offset on all focusable elements (`#93c5fd` inside `header.shell`).

### Named Rules
**The Quiet Paper Layering Rule.** Depth comes primarily from cool clinic paper (`#f5f8fa`) behind crisp white cards (`#ffffff`) framed by `1px` hairline borders (`#d7e3ea`) and whisper-soft ambient shadows (`0 1px 2px rgba(15,44,77,.05)`), lifting to `0 4px 12px rgba(15,44,77,.08)` only on interactive card hover or jump highlight—never hard offset shadows, heavy drop shadows, or glass blur.

## Shapes
Gentle, utilitarian corner radii in three explicit tiers plus full pills, paired with full-perimeter `1px` or `1.5px` borders that separate clinical units cleanly without brutalist heaviness.

- **Small Radius (`6px`, `--r-sm`):** Buttons, text/number/select inputs, `#theme`, `#pt-toggle`, `#reset`, `.page-chip`, `.tri` segmented frame, nav tabs, and `.dcard-foot` quick links.
- **Medium Radius (`10px`, `--r-md`):** `.modebar` track (housing concentric `7px` inner segment pills at `3px` padding), `.rail` step buttons, `.note` and `.warn` banners, `.tool-btn`, `.kres`, `.dgr`, `.scroll` table frames, `.empty` dashed states, and `.simfb`.
- **Large Radius (`14px`, `--r-lg`):** Primary content containers (`.card`, `.dcard`, `.mod`, `.home-quick`, `.calc`, `.kside`, `.kg`, `.dv`, `.qcard`, `.otst`) and top corners of the mobile bottom sheet.
- **Full Pill (`99px`):** Disease switcher chips (`.benhbar a`), `.unval-pill`, `.pt-pill`, audience/symptom filter chips (`.chips button`, `.tv button`), `.tag` badges, `.dcard-cnt`, `.qbar` progress tracks, and scrollbar thumbs.
- **Borders & Clipping:** Content cards clip flush internal bands cleanly with `overflow: hidden` (`1px solid var(--line)` resting; `1.5px solid var(--line-strong)` on form inputs and default buttons; `1.5px solid var(--red-line)` on `.warn` and `.kres.sev`; `1.5px dashed var(--line-strong)` on `.empty`).

### Named Rules
**The Flush-Band Containment Rule.** Clinical cards and callouts use full-perimeter borders (`1px` or `1.5px`) and full-width flush horizontal bands (`NẾU` white above `THÌ` ice-blue, separated by a `1px` top border) rather than one-sided thick left accent bars or boxed pills nested inside card bodies.

## Components

### Buttons
Crisp, touch-ready controls (`min-height: 42px`, `6px` radius, `1.5px` border, `8px 14px` padding, `14px` weight 600) with clear filled-vs-outlined hierarchy.
- **Primary (`button.pri` & pressed toggles `button[aria-pressed=true]`):** Filled Medical Blue (`#0a6c8f`, dark `#2563eb`) with pure white text (`#ffffff`); hover shifts to Medical Blue Deep (`#08566f`, dark `#1d4ed8`).
- **Secondary (default `button`):** Pure Card (`#ffffff`) fill, `1.5px` Border Slate (`#b4c8d3`) perimeter, Slate Ink (`#102a36`) text; hover shifts border to Medical Blue and fill to Ice-Blue Tint (`#e9f6fa`).
- **Session Reset (`#reset` / `Ca mới`):** Compact (`36px` height, `5px 11px` padding, `13px`), white surface with Alert Red Border (`#f3b4b4`) and Alert Red Ink (`#991b1b`); hover tints to Alert Red Tint (`#fef2f2`) and solid Alert Red border.
- **Inline Card Link Button (`.lk`):** Borderless monospace (`IBM Plex Mono`, 600, underlined) in Medical Blue; hover adds Ice-Blue Tint pill (`3px` radius).
- **States:** Focus uses a `2.5px` Medical Blue outline (`2px` offset); disabled sets `opacity: 0.48` and `cursor: not-allowed` (except locked `.simopt:disabled` after answering, which holds `opacity: 1`).

### Inputs
High-contrast form controls sized for clinical precision on touchscreens (`min-height: 42px`, `15px` body font, `9px 12px` padding, `6px` radius).
- **Resting:** Pure Card fill (`#ffffff`), `1.5px solid` Border Slate (`#b4c8d3`), Slate Ink text, Muted Slate (`0.85` opacity) placeholder, top `12.5px` 600 label (`4px` gap).
- **Hover / Focus:** Hover shifts border to Medical Blue (`#0a6c8f`); `:focus-visible` shows the `2.5px` Medical Blue focus ring. Numeric inputs use `inputmode="decimal"`.

### Navigation
A two-tier header and sticky workspace navigation bar that separates global disease switching from within-disease modes and tabs.
- **Medical Shell Header (`header.shell`):** Deep Clinic Shell (`#0a6c8f`, dark `#13222c`) with horizontally scrollable translucent pill links (`.benhbar a`, active pill turns crisp `#ffffff` with `#0f3e6b` bold text), `h1` title paired with `.unval-pill` safety badge, and compact `#theme` cycle button (`38px` height).
- **Sticky Mode & Tab Bar (`.nav-shell`):** White surface with bottom hairline and `--shadow-sm`. Left side holds `.modebar` segmented control (`Học tập`, `Chẩn đoán`, `Điều trị`) on Cool Wash (`#edf3f6`) with an elevated white active segment in Medical Blue; disabled modes render at `0.45` opacity. Right side holds scrollable `.tabs` (`7px 12px`, `6px` radius) whose active `aria-current="page"` link fills with Ice-Blue Tint (`#e9f6fa`) and bold Medical Blue text.

### Chips & Badges
Compact pill indicators distinguishing audience filters, source page citations, and clinical safety status.
- **Filter Chips (`.chips button`, `.tv button`):** Pill (`99px` radius), `34px`–`36px` height, `1px` border; pressed state fills solid Medical Blue with white text.
- **Unvalidated Safety Pill (`.unval-pill`):** Pill (`99px`), Caution Amber Band (`#fef3c7`) with Caution Amber Ink (`#7c4302`), `#f5d078` border, and inline warning triangle SVG; flips to verified green (`#d1fae5` / `#065f46` / `#6ee7b7`) only when 100% of cards are physician-approved.
- **Source Page Chip (`.page-chip`):** `6px` radius, `2px 8px` padding, `12px` `IBM Plex Mono` 600 in Medical Blue on Ice-Blue Tint with Ice-Blue Border, pushed flush right in `.card .top`.
- **Metadata Tags (`.tag`, `.tag.r`, `.tag.f`):** `99px` pill, `12px` 600; neutral Cool Wash for audience, red tint/ink for red-flag tags (`.tag.r`), amber tint/ink 700 for `[Suy ra]` (`.tag.f`).

### Cards & Callouts
Scannable clinical rule containers and full-perimeter banners with zero nested card boxes.
- **Clinical IF/THEN Rule Card (`.card`, Signature Component):** `14px` radius, `1px` hairline border, `--shadow-sm`, `overflow: hidden`. Anatomy from top to bottom: (1) `.top` header (`11px 15px 10px`) with monospace `.code`, optional `[Suy ra]` tag, audience `.tag`, and right-aligned `.page-chip`; (2) `.c-rule.c-if` white band (`grid-template-columns: 48px 1fr`) carrying uppercase `NẾU` label and condition prose; (3) `.c-rule.c-then` flush Ice-Blue Tint band (`1px` Ice-Blue top border) carrying blue `THÌ` label and action prose; (4) optional `.c-meta-pad` rows and `<details>` expanders; (5) `.src` footer on Clinic Paper (`#f5f8fa`) listing module, source document, page, and review status.
- **Inferred Card Variant (`.card.inf`):** Shifts perimeter and dividers to Caution Amber Border (`#f0cd83`), surface to Caution Amber Tint (`#fffbeb`), `THÌ` band to Caution Amber Band (`#fef3c7`), and card code/page chip to Caution Amber Ink (`#7c4302`).
- **Jump Highlight State (`.card.hit`):** Alert Red border plus `0 0 0 3px var(--red-line), var(--shadow-md)` halo.
- **Disease Pack Launcher Card (`.dcard`, Signature Component):** `14px` radius white tile with clickable `.dcard-main` (bold title, monospace `.dcard-cnt` card count pill, source line, amber unvalidated status) and tinted `.dcard-foot` bar of direct quick links (`Học thẻ`, `Máy tính liều`, `Khám theo ca` / `Đánh giá ca`, `Tổng quan`). Hover borders Medical Blue and lifts to `--shadow-md`.
- **Safety & Informational Banners (`.warn`, `.note`):** `10px` radius, `12px 15px` padding, full-perimeter borders—`.warn` uses `1.5px` Alert Red Border on Alert Red Tint with Alert Red Ink bold lead; `.note` uses `1px` Ice-Blue Border on Ice-Blue Tint.

### Collapsible Patient Context Ribbon (Signature Component)
A full-width Ice-Blue Tint strip (`.pt-ribbon`) directly below the shell header that keeps patient context persistent without crowding clinical cards.
- **Collapsed State (default):** Single `48px` row (`.pt-bar`) showing `BỆNH NHÂN` icon-label, monospace parameter pills (`.pt-pill`, e.g., `7 tuổi`, `22 kg`), audience pills (`.pt-pill.grp`), expand toggle (`#pt-toggle`, rotating chevron `0.18s`), and red-outlined `Ca mới` (`#reset`) action.
- **Expanded Drawer (`.pt-drawer`):** Opens below a `1px` Ice-Blue divider revealing the responsive `.pt` numeric/select input grid, `.chips` audience filter row, and ephemeral-session privacy note (`.cainfo`).

### Tri-State Clinical Sign Control (Signature Component)
A 3-option segmented control (`.tri`) built for deterministic three-valued clinical rule evaluation (`true` / `false` / `undefined`).
- **Anatomy:** `6px` rounded frame (`1px` Border Slate) on Clinic Paper containing three equal-height (`38px`) segments separated by `1px` hairlines (`Có`, `Không`, `Chưa khai thác`).
- **Active States:** `Có` fills Alert Red (`#c81e1e`) with white bold text; `Không` fills Medical Blue (`#0a6c8f`) with white bold text; `Chưa khai thác` rests on Pure Card (`#ffffff`) with Slate Ink bold text.

### Named Rules
**The Explicit Tri-State Rule.** Clinical sign assessments never collapse "absent" and "not yet assessed" into a single unchecked checkbox: every sign uses a three-way segmented control (`Có` red filled, `Không` blue filled, `Chưa khai thác` neutral white) so missing clinical data remains explicitly visible to the rule engine and clinician.

## Do's and Don'ts

### Do:
- **Do** separate `NẾU` and `THÌ` inside clinical cards using flush full-width horizontal bands (`#ffffff` above `#e9f6fa`, or `#fffbeb` above `#fef3c7` for `[Suy ra]` cards) separated by a `1px` hairline border.
- **Do** align source-page citations (`.page-chip`) flush right in every card header using `IBM Plex Mono` (`12px`, `tabular-nums`) and repeat full source metadata in `.src`.
- **Do** keep all color tokens dual-themed via CSS `light-dark()` so light clinic paper (`#f5f8fa` / `#ffffff`) and night-shift dark mode (`#0e1a22` / `#13222c`) stay legible without manual class duplication.
- **Do** preserve full-perimeter tinted safety banners (`.warn` with `1.5px` `#f3b4b4` border on `#fef2f2`) and visible amber `.unval-pill` / `[Suy ra]` badges wherever content is unvalidated or inferred.
- **Do** use inline SVGs (`16px` stroke `2` or `2.2`) for directional arrows, status checks, chevrons, warnings, and theme icons so the single static HTML file renders identically offline.
- **Do** keep patient context collapsed to the single-line `.pt-ribbon` by default on disease views so clinical rules or dosing calculators appear immediately in the first viewport.

### Don't:
- **Don't** use one-sided thick left accent bars on banners or cards, or nest bordered boxes inside `.c-rule` bands.
- **Don't** apply clinical red (`#c81e1e`) or safety amber (`#925103` / `#fef3c7`) to decorative UI elements, routine navigation, or non-warning buttons.
- **Don't** replace explicit three-state `.tri` sign controls (`Có` / `Không` / `Chưa khai thác`) with binary checkboxes that blur absent findings with unexamined signs.
- **Don't** use hard offset shadows, glassmorphism `backdrop-filter` chrome, or emoji/Unicode glyph icons in place of inline SVGs.
- **Don't** rely on external icon kits, remote CSS frameworks, or un-fallbackable display fonts that break in weak-network or offline clinics.
- **Don't** soften, hide, or shrink unvalidated disclaimers, `[Suy ra]` markings, or guideline divergence warnings to make layouts look cleaner.

## Cập nhật 18/12/2026: làm lại giao diện theo skill UI/UX Pro Max

Nguồn hướng dẫn: skill `ui-ux-pro-max` (github.com/nextlevelbuilder/ui-ux-pro-max-skill), nhóm sản phẩm "Medical Clinic / Healthcare App": phong cách Accessible & Ethical + Minimalism, màu xanh y tế + đỏ cảnh báo, font Be Vietnam Pro, vùng bấm tối thiểu 44px, tương phản đạt WCAG AA.

- Màu chính chuyển từ xanh navy sang xanh ngọc y tế `#0a6c8f` (tương phản 5,9:1 trên nền trắng); đỏ, hổ phách, xanh lá giữ vai trò cũ.
- Thanh đầu trang chuyển sang nền sáng, có dải màu 4px trên cùng và biểu tượng thẻ y tế.
- Trang chủ: ô tra triệu chứng lớn (56px) có câu hỏi dẫn "Bệnh nhân có biểu hiện gì?", hai ô công cụ có biểu tượng, tổng số thẻ cạnh tiêu đề.
- Thẻ bệnh: viền trên màu trạng thái, nút "Học thẻ" nổi bật, các nút xếp lưới 2 cột cao 40px.
- Chữ thân 16px; ô nhập, nút, tab cao tối thiểu 44px; ô nhập có vòng sáng khi đang gõ.
