# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers evaluating or installing the Orchid Git desktop client, primarily
Portuguese-speaking devs on Windows and Linux. They arrive from a search, a
link shared by a colleague, or the project's X account and want to know within
seconds what the app is, whether it runs on their machine, and where to
download it.

## Product Purpose

This repository is the marketing and download site for Orchid Git
(orchidgit.com). It presents the desktop app, shows real screenshots of its
interface, explains the day-to-day Git workflows it replaces, and sends
visitors to the correct installer. Success means a visitor understands the
product and downloads the installer for their platform without needing an
account.

## Positioning

Orchid Git is a free, local-first desktop Git client. It makes the state of a
repository visible — commit graph, branches, working tree, history — and turns
rebase, cherry-pick and conflict resolution into direct manipulation. The
product is Git underneath; the site's claim is visibility and fewer memorized
commands, never a different version control model.

## Operating Context

- The desktop app runs on Windows and Linux, works offline, and requires no
  account. Its own product truth lives in `../Orchid-Git/PRODUCT.md` and its
  visual system in `../Orchid-Git/DESIGN.md`.
- Installers are offered for Windows (`.exe`) and Linux (`.deb`, `.rpm`).
  Download links are resolved at runtime from `latest-win32.json` and
  `latest-linux.json` manifests at `downloads.orchidgit.com/releases`.
- The site is a React 19 + Vite 7 + Tailwind CSS v4 single-page app built with
  `vite-plugin-singlefile`, routed with `react-router-dom` (BrowserRouter).
- Analytics (first-party + Logly) load only after explicit consent; no cookies
  are used. Donations are optional (PIX and Buy Me a Coffee) and never gate
  the download.

## Capabilities and Constraints

- Confirmed app capabilities shown on the site: interactive commit graph,
  visual interactive rebase (pick/reword/squash/fixup/drop), multi-commit
  cherry-pick, 3-pane conflict resolution (OURS / MERGED / THEIRS), unified and
  split diff with blame and file history, stash, tags and releases, repository
  metrics, multiple repositories, keyboard shortcuts, sync controls with
  auto-fetch, and pull-request detection for GitHub, GitLab and Bitbucket.
- No fabricated social proof: testimonials, "10x" metrics, customer logos and
  comparisons against named competitors were removed because no evidence
  exists on hand.
- The app package is marked `UNLICENSED`; full license terms are not yet
  published and are an open decision for the owner.
- The site is pt-BR only. Copy edits that add new product claims must be
  checked against the app's actual behavior.

## Brand Commitments

- Name: Orchid Git, with the orchid logo (`public/images/logo-128.png`).
- Voice: direct, technical, calm confidence in Portuguese; no hype, no emoji
  decoration, no superlatives without evidence.
- Visual identity follows the app's "Orchid Workbench" system: cool ink dark
  surfaces, one orchid accent (`#a78bfa` dark theme), flat 1px rules, no
  gradients or glow. See `DESIGN.md`.

## Evidence on Hand

- Real app screenshots (dark theme, 2142×1298, demo repository) in
  `public/images/screenshots/`, with WebP derivatives at 800w and 1600w.
- Logo and PWA icons in `public/images/`; social share image
  `public/images/og-image.png` (1200×630).
- PIX QR code `public/images/pix-qr.png` for donations.
- No real user testimonials, benchmark data, press mentions or customer logos
  exist in the repository — do not invent them.

## Product Principles

1. Show the product, not adjectives: real screenshots and concrete commands
   carry the argument.
2. The download is the primary action; donation and secondary pages stay
   quieter than the main conversion path.
3. Say only what the app actually does; remove claims that cannot be verified
   in the repository.
4. Stay consistent with the app's workbench identity so the site feels like
   the same product as the window the user opens.
5. Respect the visitor: accessible contrast, keyboard support, reduced motion
   and consent-gated analytics.

## Accessibility & Inclusion

- WCAG AA contrast targets: body text ≥ 4.5:1, large text and control marks
  ≥ 3:1. All site text tokens meet this on the dark surfaces.
- All interactive controls are reachable and operable by keyboard: visible
  focus ring in the accent color, arrow-key navigation on workflow tabs, focus
  trap + Escape + focus restore in the screenshot lightbox, Escape to close
  the mobile menu.
- `prefers-reduced-motion` disables transitions and animations; smooth scroll
  switches to instant.
