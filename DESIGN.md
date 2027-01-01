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

## Named UI patterns adopted (reference: namethatui.com, Stage 4)
- **Hamburger menu / nav drawer**: `menuBtn` with `aria-expanded`, `aria-controls="mobileNav"`, `aria-haspopup`; drawer is a labelled `<nav>`, hidden by default on mobile, closes on link tap / outside click / Escape.
- **Bottom navigation tab bar** (mobile ≤900px): 5 tabs (home, levels, review, games, dashboard), `aria-current="page"` synced by router, safe-area padding, body bottom padding so it never covers content; toast raised above it.
- **Cards**: hover lift disabled on touch (`hover:none`) to prevent jitter.
- **Progress bar**: `role="progressbar"` with `aria-valuemin/max/now` and Arabic label everywhere.
- **Toast**: `role="status"` + `aria-live="polite"`.
- **Accordion**: native `<details>/<summary>` (translation, model answer) styled as bordered panels.
- **Segmented control**: grammar verb switcher, `role="group"`, `aria-pressed` per segment.
- **Clean hero (Stage 4 fix)**: floating word chips/orbs removed; skyline SVG is a low bottom strip (26% height, 28% opacity, z-index 0) behind text (z-index 2, max-width 680px); nothing absolutely-positioned covers headline/body at 360–420px; CTA buttons stack full-width ≤480px.
- **Focus visible**: gold outline for keyboard users.

## External design skills evaluated (Stage 4, README/license reviewed, nothing installed or run)
- **nextlevelbuilder/ui-ux-pro-max-skill** (MIT): design-system generation + pre-delivery checklist. Adopted principles: no emoji-as-icons (tab bar now inline SVG), cursor-pointer on clickables, contrast/focus/reduced-motion checks, responsive checks at 375px+. Not installed (CLI/skill runtime not needed; principles applied directly).
- **Leonxlnx/taste-skill** (MIT): anti-generic art direction, heading+explanation kept together, browser-check the result. Adopted: hero headline/subcopy/CTA grouped with clean spacing, no decorative elements competing with text. Not installed (its scripts run a browser check; we verify CSS logic + live fetch instead).
- **pbakaus/impeccable** (Apache-2.0): critique/audit, anti-slop detector. Adopted: critique pass on hero/nav/cards (removed floating chips/orbs = slop overlapping content, tightened hierarchy/spacing, cards not nested). Not installed/run (detector CLI unreviewed code).
- **tt-ali/archify**: repository returned 404 at evaluation time — skipped, nothing adopted.
- **Lum1104/Understand-Anything** (MIT, now KnowifyLab): codebase knowledge graph. Skipped for Stage 4: developer tooling, no user-facing design value here; heavy token cost noted in its README.
- **cathrynlavery/diagram-design** (MIT): editorial SVG diagrams, no shadows/Mermaid. Principle noted for future grammar/architecture diagrams (flat SVG, brand colors, accessible); no diagrams needed in Stage 4 scope, not installed.

## Stage 10 (build 11)
- No horizontal scroll: `overflow-x:clip` on html/body, grid minmax capped at 100%, tables scroll inside themselves on mobile, confetti canvas sized 100% (was innerWidth incl. scrollbar), long French words wrap.
- No drawings/illustrations: removed dead SVG skyline home code; hero/feature imagery is real photography only (simple MF logo icon kept).
- Welcome hero moderate height: min(56vh,520px) desktop, min(54vh,470px) mobile.
- Footer credit: «طُوِّر بواسطة محمود عصام صلاح» · "Developed by Mahmoud Essam Salah".

## Stage 12 (build 13)
- Back button: clear «→ رجوع» pill at top of every inner page (hidden on home); in-app nav stack returns to previous page, direct-landing fallback (lesson→its level, test→lesson, level/exam→levels, else home).
- Footer: compact small type, homepage only; hidden on inner pages. About/privacy/credits small links live in the main (mobile) menu and at the bottom of the dashboard.
- Developer credit English only, professional footer style: "Developed by Mahmoud Essam Salah".

## Stage 13 (design system rewrite — supersedes scale/logo notes above)
- `css/style.css` rewritten clean (stage patches removed, all JS class hooks kept).
  Named patterns (namethatui.com): sticky top navigation bar, hamburger menu +
  nav drawer, hero section, stat/proof bar, card grid, progress bar, accordion,
  segmented control, back button, toast, FAQ, CTA band, compact footer.
  Principles: ui-ux-pro-max (SVG icons never emoji, ≥42px targets, visible focus,
  contrast), taste (hierarchy/whitespace, nothing over text), impeccable
  (no slop: one accent system, no nested cards, no gradient text).
- Type scale capped: h1 ≤2.2rem desktop / 1.7rem mobile (hero included),
  h2 ≤1.75rem, section title 1.5/1.32rem, h3 1.12rem, body 16.5px, line-height 1.7.
  Cairo 400/600/700/800, Inter, Fraunces 600/700 (level badges/French display only).
- Logo: refined geometric MF monogram inline in `index.html` header — white M +
  gold F on navy rounded square, flat, no cartoon/gradient. `assets/logo.svg`
  remains favicon/PWA icon.
- Icon system: inline SVG sprite in `index.html` (`#i-levels`, `#i-target`,
  `#i-review`, `#i-grammar`, `#i-conjugation`, `#i-mic`, `#i-game`, `#i-dashboard`,
  `#i-vocab`, `#i-plan`, `#i-search`, `#i-play/#i-pause/#i-stop/#i-slow`, `#i-check`,
  `#i-book`, `#i-message`, `#i-headphones`, `#i-pen`, `#i-award`, …). Classes:
  `.icon`, `.nav-icon`, `.section-icon`/`.tool-icon`/`.card-icon` (boxed tinted,
  variants `.gold/.red/.green`), `.section-head`, `.done-check`.
  Every nav/menu item carries a meaningful icon; section headings use boxed icons.
- Audio controls: `.audio-ctl` solid pill (never transparent) with play (blue,
  gold while playing) / stop / slow buttons, `.playing`/`.paused`/`.slow-on`
  (aliases `.is-playing`) states, animated level bars; legacy `.speak` = solid pill.
  JS hooks: `.ac-btn.ac-play/.ac-stop/.ac-slow`, `.ac-slow-label` (hidden ≤640px).
- Header: clean website bar (blur, hairline border), icon nav, SVG theme/sound/
  menu icon buttons (state via `data-theme`/`.is-muted`, never emoji textContent).
  No bottom tab bar (website, not app). Real photos only, no drawings,
  no sideways scroll (`overflow-x:clip`, capped grid minmax, tables scroll inside).
- Inner pages share one system: cards, vocab tables (gender pills), dialogue
  bubbles, exercises (options right/wrong + explained feedback panel), grammar
  segmented control, flashcards, dashboard stats — light/dark tokens throughout.
- Homepage section order preserved; back button on inner pages; footer compact,
  homepage only, English-only small credit "Developed by Mahmoud Essam Salah".

## Stage 38 (build 40) — ready-pattern design upgrade
Audit: 10 routes × mobile 390×844 + desktop 1440×900 headless screenshots.
Weak spots found: crowded desktop nav, plain inner-page orientation,
equal-weight tool/feature boxes, sparse dashboard metrics, plain 404/error
and loading states, no long-page return affordance, hard lesson-chip edges.
Named ready patterns adopted (namethatui.com): sticky header, breadcrumbs,
bento grid, card grid, metric card, choice cards, skeleton, empty state,
back-to-top, scroll-edge fade, accordion (existing FAQ).
Licence check: pattern names/concepts are generic; MIT-licensed references
(Velocity X, UIArc) checked for pattern scope only. No third-party code,
copy, icons, or assets copied — implementation is original MF CSS/JS.
Kept: website not app, Eiffel hero, real photos only, no drawings,
no sideways page scroll, meaningful icons, level shine, compact footer.


## Stage 42 (build 45) — professional pressed state
Ready pattern (Material/Apple-style button states): browser tap-highlight
flash removed site-wide (`-webkit-tap-highlight-color:transparent`), pressed
buttons/cards get subtle shade + scale, focus ring is keyboard-only
(`:focus-visible`), hover styles do not stick on touch. No ripple/overlay.

## Stage 43 (build 46) — expensive-feel polish tricks
Ready patterns (concepts only, licence-checked, no code/assets copied):
animated dark-mode toggle with sun/moon morph + View Transition circular
reveal from the toggle (web.dev pattern; colour cross-fade fallback,
instant under reduced-motion), scroll progress bar, nav underline sweep,
button shine sweep, card hover lift + gold edge, slow Ken Burns drift on
the real Eiffel hero photo, staggered scroll reveal, slim themed scrollbar.
All transform/opacity/clip-path; zero new downloads; Lighthouse mobile
performance 98 (no drop), accessibility 100, SEO 100.

## Stage 44 (build 47) — smooth theme flip
User reported lag in the Stage 43 day/night motion. Measured headless
(390x844, 4x CPU throttle): View Transition full-page snapshot caused an
~83ms frame stall on every flip. Replaced with instant theme swap + one
compositor-only circular wash (transform/opacity, 380ms) from the toggle,
sun/moon morph shortened to 320ms, hero Ken Burns paused during the wash,
no nav re-decoration on flip. After: avg frame 16.7-17.3ms, max 16.8-33.4ms,
zero frames over 50ms, zero long tasks. Reduced-motion stays instant.

## Stage 45 (build 48) — heavy smooth theme motion + speed
User correction: Stage 44 wash was too light; he wants a heavy, clearly
visible day/night motion graphic, but smooth, and speed toward 100.
Motion: pre-rendered 512px disc in the new theme colour with a gold rim
grows from the toggle (transform scale only, ~460ms), trailing gold ring,
theme swaps mid-grow underneath the compositor-animated disc (repaint
never stalls the visible motion), disc fades 200ms to reveal; sun/moon
morph 500ms starting at click. Frame test headless 390x844, 4x CPU
throttle, 6 flips: avg 17.3ms, max 50.0ms, zero frames over 50ms.
Speed: css/style.min.css generated by scripts/minify-css.py (run it after
every style.css edit; index.html + sw.js load the min file), hero photos
recompressed (sm 38->23KB), icon/favicon/logo PNGs quantized
(10.3->2.5KB, 3.9->1.4KB, 5.6->1.8KB), Fraunces 600 dropped, header
backdrop-blur removed (bg was 94% opaque). Lighthouse mobile local gzip:
performance 93-96 across runs on this contended VM (stage 43 measured 98;
run-to-run TBT variance is large here), accessibility 100, SEO 100,
FCP 0.9s, LCP 1.6-1.7s, CLS 0.026. 100 not claimed: not measured.

## Stage 53 (build 56) — template polish + load safeguards
Ready patterns (concepts only, original CSS, no third-party code/assets):
FAQ accordion chevron (details/summary, rotates open, reduced-motion
safe), sticky table header inside a capped scrollable .table-wrap,
elevated card edge/hover, stable scrollbar gutter (drawer/modal scroll
lock no longer shifts layout), pretty paragraph wrap, gold focus ring
on text inputs. Load safeguards: dynamic scripts get 20s timeout + one
retry and honest failure (core data no longer marked loaded when a file
fails; lazy failure keeps the usable view + toast instead of re-routing
in a loop; failed audio-map load falls back to TTS instead of recursing);
idle preload capped to ~155KB of small files, skipped on Save-Data/2G
(the 1.6MB audio map/library/deep load on demand only); SW media cache
capped at 400 entries / 10MB per file with oldest-first pruning;
scripts/check-budgets.py enforces first-load file caps + 480KB precache
cap before publishing.

## Stage 439 (three-tool interiors)
Pronunciation, conversation and conjugation interiors refined from the
documented stage-413 patterns (shadcn card/segmented control, HyperUI
button group, Magic UI bento — MIT, concepts only, original CSS).
Build 434 colours kept; no new illustrations or emoji icons.
