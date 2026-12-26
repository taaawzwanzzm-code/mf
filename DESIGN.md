# MF — Design System (Stage 1)

Premium French-learning product for Arabic speakers. Arabic UI (RTL), French content (LTR).
Everything free and licensed for public use; no paid APIs, fonts, assets, or keys.

## Logo
Original SVG mark (`assets/logo.svg`): rounded-square badge, navy→blue→rouge gradient
(French tricolore, deepened), white geometric **M** formed like an open book / rooftops,
gold **F** whose stem doubles as a rising path, gold dot = the point of arrival (C2).
Clear space = 25% of mark width. Minimum size 24px. Never recolor, stretch, or add effects.

## Color
| Token | Light | Dark | Use |
|---|---|---|---|
| --navy | #0b1e4b | #0b1e4b | hero, brand surfaces |
| --blue | #1d4ed8 | #1d4ed8 | primary actions, links |
| --red | #be123c | #be123c | accent, feminine gender, alerts |
| --gold | #d97706 | #d97706 | XP, celebration, focus ring |
| --bg | #f6f7fb | #070d1f | page background |
| --surface | #ffffff | #101a33 | cards |
| --ink | #101828 | #eef2ff | text |
| --muted | #5b6b82 | #a7b4cc | secondary text |
| --line | #e3e8f2 | #22315a | borders |
| --ok / --bad | #059669 / #dc2626 | same | exercise feedback |

Level colors: A1 blue, A2 teal, B1 green, B2 amber, C1 violet, C2 rouge (from data files).
Gender coding everywhere: masculine = blue pill, feminine = rouge pill. Never color alone —
the Arabic label (مذكر/مؤنث) is always present.

## Typography
- Arabic UI: **Cairo** (Google Fonts, SIL OFL) 400/600/700/800/900 — fallback for the
  requested "Arabic UI Display Heavy" (not attached). System sans fallback offline.
- French display: **Fraunces** (SIL OFL) for hero words and level badges — editorial,
  unmistakably French. French body/IPA: **Inter** (SIL OFL), tabular and legible.
- Scale: hero clamp(2rem,5.5vw,3.6rem); titles clamp(1.5rem,3.5vw,2.1rem); body 1rem/1.75.
- French always `dir=ltr; unicode-bidi:isolate` via `.fr` / `[lang=fr]`.

## Spacing & shape
4pt base. Page max-width 1180px, padding clamp(1rem,3vw,2.5rem).
Radius: cards 20px, hero 32px, buttons 14px, pills 999px.
Shadow: `0 18px 45px rgba(11,30,75,.10)` light; deeper black in dark.
Grids: auto-fit minmax (180/230/280px) — mobile-first, no horizontal scroll.

## Components
Topbar (blur, sticky) · brand · nav · icon buttons (theme/sound/menu) · hero with animated
gradient mesh, floating orbs, floating French word chips, original SVG Paris skyline ·
stat cards · level cards (top border = level color, progress bar) · journey path A1→C2 ·
scroll-story steps · vocab table (gender pills, IPA, speak + slow buttons) · dialogue
bubbles · animated grammar explainer (stem/ending highlighting, verb switcher) ·
exercises (options, right/wrong states, explained feedback, aria-live) · flashcards ·
toast · confetti level-up celebration (canvas, gold/blue/rouge) · footer.

## Motion
- GSAP (CDN, free license) hero timeline + reveal stagger; Lenis (MIT) smooth scroll.
  Both optional: site is fully usable if CDNs are blocked/offline (IntersectionObserver
  reveals, native scroll fallback).
- Page transitions: main fades/slides on route change (transform+opacity only, 60fps).
- Micro-interactions: button lift, card lift, option states, progress width, flashcard flip.
- `prefers-reduced-motion`: all animation/transition disabled, reveals shown instantly,
  no Lenis, no confetti motion (static toast instead).
- Lottie/Three.js intentionally skipped in Stage 1: custom SVG + GSAP covers the hero and
  celebrations at a fraction of the weight; revisit only if a scene genuinely needs 3D.

## Accessibility
Skip link, visible gold focus ring, aria-labels on icon/speak buttons, aria-live feedback
and toast, contrast-checked ink/muted on both themes, keyboard-operable options and menus,
touch targets ≥42px, reduced-motion support, semantic headings.

## Licenses
Cairo/Fraunces/Inter: SIL OFL. GSAP: free GSAP license. Lenis: MIT. Logo/icons/illustrations:
original SVG. Audio: Piper (MIT engine, CC0 voice data). Content: original.
