---
name: Orchid Git Landing
description: Marketing and download site for the Orchid Git desktop client, built on the Orchid Workbench visual system.
colors:
  primary: "#a78bfa"
  primary-strong: "#c4b5fd"
  primary-soft: "#2a2440"
  primary-ink: "#141118"
  canvas: "#111015"
  surface: "#1a181f"
  surface-2: "#211e27"
  surface-3: "#2a262f"
  ink: "#edeaf2"
  muted: "#a8a3b5"
  faint: "#837d90"
  line: "#2d2a35"
  line-strong: "#3b3647"
  success: "#4ade80"
  warning: "#fbbf24"
  danger: "#f87171"
  info: "#7dd3fc"
typography:
  display:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  code:
    fontFamily: "Fira Code, Cascadia Code, Consolas, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  chip: "4px"
  control: "6px"
  card: "8px"
  window: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.primary-ink}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 20px"
  button-nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.control}"
    height: "36px"
    padding: "0 16px"
  card-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "10px 12px"
  tab-inactive:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.chip}"
    padding: "10px 12px"
  install-row:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  install-row-recommended:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
---

# Design System: Orchid Git Landing

## Overview

**Creative North Star: "The Workbench Window"**

The landing page is the same instrument as the app, opened onto the web. It
borrows the Orchid Workbench system documented in `../Orchid-Git/DESIGN.md`:
cool ink surfaces, flat 1px rules, muted data labels, and a single orchid
accent reserved for action, selection and focus. The real app window is the
hero image, framed like a window on a workbench instead of floating over neon
glow.

The previous identity — purple/fuchsia gradients, glow blobs, twinkling stars,
emoji icons and gradient text — is the explicit anti-reference. Nothing on this
site should compete with the app screenshot or the download action.

**Key Characteristics:**
- Ink canvas `#111015` with layered surfaces `#1a181f`, `#211e27`, `#2a262f`.
- One accent: orchid `#a78bfa` on dark, used for primary buttons, active
  indicators, focus rings, links and small icon marks.
- Flat surfaces and hairlines; only overlays (lightbox, consent banner, window
  frame) carry a soft, offset black shadow.
- Roboto (variable, self-hosted) for all UI and display text; Fira Code for
  commands, versions, counts and code-like labels.
- Sentence-case, left-aligned headlines; no eyebrows or kickers above section
  headings.
- Workbench details: mono metadata, 1px dividers, window title bars, terminal
  panel, square-ish corners.

## Colors

A restrained dark palette with cool ink neutrals and one orchid accent used as
a scarce functional signal.

### Primary
- **Orchid** (#a78bfa): primary buttons, active tab underline, scroll progress,
  links, feature icons, check marks and focus rings.
- **Orchid Bright** (#c4b5fd): hover state of primary buttons and links.
- **Orchid Soft** (#2a2440): recommended installer row background and text
  selection.
- **Orchid Ink** (#141118): text on filled orchid buttons.

### Neutral
- **Canvas** (#111015): page ground, nav background when scrolled, footer
  backdrop.
- **Surface** (#1a181f): cards, download panel, footer, installer rows.
- **Surface 2** (#211e27): terminal header, nested rows, table header.
- **Surface 3** (#2a262f): hover state of secondary surfaces.
- **Ink** (#edeaf2): headings and body copy; 15.9:1 on canvas.
- **Muted** (#a8a3b5): secondary copy and metadata; 7.7:1 on canvas, 7.2:1 on
  surface, 6.7:1 on surface 2. Never lighter-weight gray for body copy.
- **Faint** (#837d90): reserved for inactive/disabled marks; 4.8:1 on canvas.
- **Line** (#2d2a35) and **Line Strong** (#3b3647): 1px dividers, card borders
  and control borders.

### Status
- **Success** #4ade80, **Warning** #fbbf24, **Danger** #f87171, **Info**
  #7dd3fc — available from the shared theme, not used as decoration.

**The Single Signal Rule.** Orchid marks action, current selection and focus;
if everything is orchid, nothing is. Destructive or informational colors never
decorate.

## Typography

**Display / Body Font:** Roboto variable (self-hosted in `public/fonts/`,
latin + latin-ext, weight 100–900).
**Label / Mono Font:** Fira Code variable (self-hosted, 300–700) for terminal
commands, versions, counts, slugs and short metadata only — never as a
"technical" costume on ordinary copy.

### Hierarchy
- **Display** (Roboto 900, clamp 2.5rem–3.55rem, line 1.05, tracking -0.03em):
  hero headline only, max ~13ch per line.
- **Headline** (Roboto 700, 1.875rem–2.25rem, line 1.1, tracking -0.02em):
  section titles.
- **Title** (Roboto 700, 1.5rem, line 1.2): active workflow title, panel titles.
- **Body** (Roboto 400, 1rem, line 1.6, muted for secondary): descriptions,
  max ~50–68ch measure.
- **Small body** (Roboto 400, 0.8125rem–0.875rem, line 1.6): card captions
  and table cells.
- **Label** (Roboto 600, 0.6875rem, uppercase, tracking 0.08em, muted): data
  labels such as `PLATAFORMAS`, `VERSÃO`, `NO TERMINAL`, table headers.
- **Code** (Fira Code 400, 0.75rem–0.875rem): terminal lines, command
  comparisons, version numbers, screen slugs.

## Layout

- Container: max-width 1200px, gutters 20px (mobile) / 32px (tablet+).
- Header: fixed 64px bar; transparent at top, ink canvas + 1px line when
  scrolled; 2px orchid scroll-progress line at the very top.
- Sections: 80px vertical padding on mobile, 112px on desktop, separated by
  1px `Line` rules.
- Hero: two-column asymmetric grid on desktop (~0.92fr copy / 1.18fr app
  window), single column on mobile; app window is the visual anchor.
- Facts strip: 2×2 grid on mobile, 4 columns separated by 1px vertical rules
  on desktop.
- Features: sticky left heading (0.8fr) + 2-column hairline list (1.55fr).
- Workflow: underline tab list wrapping on mobile; panel splits into copy +
  checklist (left) and scrollable terminal panel (right).
- Screenshots: 2-column grid on ≥640px, single column below.
- Comparison: 3-column table-like grid on desktop; stacked rows with inline
  mono labels on mobile.
- Download: single bordered panel split into message/facts (left) and
  installer rows (right); download precedes donation.
- Internal pages: 768px container, prose measure capped at 68ch.
- Breakpoints: 640px (`sm`), 768px (`md`), 1024px (`lg`).

## Elevation & Depth

Flat by default. Depth comes from tonal steps and 1px rules, not glows or
colored halos. Soft offset black shadows are allowed only for elements that
float above the page:

- **Window frame:** `0 32px 80px -32px rgba(0, 0, 0, 0.85)` — hero app window
  and OG image.
- **Overlay / consent banner:** `0 20px 50px -12px rgba(0, 0, 0, 0.7)`.
- **Back-to-top:** `0 8px 24px rgba(0, 0, 0, 0.45)`.

## Shapes

- Radius scale: 4px chips and inline code, 6px buttons and controls, 8px cards,
  installer rows, screenshot frames and terminals, 12px download panel, app
  window frame, lightbox controls group and overlays.
- Borders are 1px `Line`; interactive hover/active borders move to
  `Line Strong` or orchid at 60% opacity. No gradient borders, no one-sided
  decorative accent bars, no pill buttons.

## Components

### Buttons
- **Primary:** orchid fill (`#a78bfa`), `Orchid Ink` text, 6px radius, 48px
  height in hero / 36px in nav and donation panel, 16–24px horizontal padding;
  hover `#c4b5fd`. One primary action per region.
- **Secondary:** `Surface` fill, 1px `Line Strong` border, ink text; hover
  orchid 60% border + `Surface 2`.
- **Ghost / inline links:** orchid text with 4px offset underline on hover;
  no underline at rest except inside prose pages.

### Tabs (Workflow)
Sentence case, 13px/500, 10px × 12px padding, 2px bottom indicator in orchid
for the selected tab, muted text that turns ink on hover. Full keyboard support
with ArrowLeft/ArrowRight/Home/End; content panels change with a 160ms 4px
rise + fade, disabled under reduced motion.

### Cards and rows
- **Screenshot card:** `Surface` fill, 1px `Line`, 8px radius, full-bleed
  image with a 1px divider above the caption; hover border `Line Strong`.
- **Installer row:** full-width link, 8px radius, `Surface 2` fill + `Line`
  border; recommended row uses `Orchid Soft` fill with an orchid border and an
  `11px` uppercase `PARA VOCÊ` chip. Includes platform icon, name, detail and a
  down-arrow that turns orchid on hover.
- **Comparison rows:** hairline-separated rows, bold task on the left, mono
  command muted in the middle, check icon + plain-language outcome in ink on
  the right.

### Navigation
Fixed bar with logo mark (32px, 6px radius) + wordmark (`Orchid` ink + `Git`
orchid), muted links with an orchid underline on the active section, and one
filled orchid CTA `Baixar grátis`. Mobile uses a 36px bordered toggle that
opens a full-width surface panel; Escape and route changes close it.

### Hero window and screenshot lightbox
Hero window: 12px radius, 1px `Line Strong`, `Surface 2` title bar marked
decorative (`aria-hidden`) with three window controls using the status tokens
(danger #f87171, warning #fbbf24, success #4ade80), a 1px divider,
logo mark + `Orchid Git` + mono repo name (hidden below 640px), and a branch
chip with orchid branch glyph + `main`; the real screenshot fills the body,
with the caption `captura real do app · grafo de commits · repositório de
demonstração` in mono below. The lightbox portals to `document.body`, marks `#root` inert, traps
Tab, focuses the close button on open, supports Escape/Arrow keys, restores
focus on close, and labels the dialog with the visible title and description.

### Consent banner and donation
- **Consent banner:** fixed bottom, 12px radius `Surface 2` panel with 1px
  `Line Strong` border, ink body copy, orchid underlined link, outlined
  `Recusar` and filled orchid `Aceitar`.
- **Donation:** quiet two-column section after download: plain support list
  with orchid stroke icons and a flat `Surface` panel for the PIX key, copy
  buttons, live status message and QR code. `Copiar chave PIX` is the only
  filled button there.

## Do's and Don'ts

### Do:
- **Do** use the orchid accent `#a78bfa` only for action, selection, focus and
  small functional marks.
- **Do** keep cards flat with 1px `#2d2a35` rules and 8px radius.
- **Do** use `muted` `#a8a3b5` for all secondary copy (7.7:1 on canvas), never
  lighter gray.
- **Do** use Roboto 900 at 2.5–3.55rem with -0.03em tracking for the hero
  headline and Roboto 700 for section titles.
- **Do** use Fira Code only for commands, versions, counts, slugs and code.
- **Do** show the real app screenshots, labeled as a demo repository.
- **Do** use authored stroke icons (1.6px stroke) from `Glyphs.tsx` or the OS
  icons in `Icons.tsx`.

### Don't:
- **Don't** use gradients, gradient text, glow blobs, blur decoration,
  shimmer, twinkling stars or animated background grids.
- **Don't** use emoji as icons or decoration in headings, buttons or labels.
- **Don't** put a small uppercase kicker above a section heading.
- **Don't** use pill-shaped buttons or radii above 12px.
- **Don't** add fake testimonials, "10x" claims, customer logos or competitor
  comparisons without verified evidence.
- **Don't** put donation before download or give it a filled primary button
  other than the PIX copy action.
- **Don't** load fonts from Google Fonts or other third-party CDNs; fonts are
  self-hosted from `public/fonts/`.
