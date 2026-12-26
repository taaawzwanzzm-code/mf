# MF validation report — Stage 36 (build 37)

Live: https://taaawzwanzzm-code.github.io/mf-french-online/

## What these tests can and cannot certify

Lighthouse, axe-core and HTML checks certify technical quality
(performance, accessibility, SEO, best practices). CEFR coverage is a
curriculum audit against CECRL can-do descriptors. **None of this is
official accreditation**: only France Éducation International awards
DELF/DALF, and no website test can certify that a learner has reached a
CEFR level. MF is a free learning platform aligned to CECRL, not an
accredited exam centre, and it must never claim otherwise.

## Technical scores (Lighthouse 13.8, mobile simulation, gzip server)

Measured locally with gzip (like GitHub Pages); the sandbox proxy blocks
Google Fonts, which costs the Best Practices console-error point here and
does not occur on the live site.

| Category | Before (build 36) | After (build 37) |
|---|---|---|
| Performance | 90 (64 uncompressed local) | **88–89**, LCP 3.4s → 1.8–2.1s, page weight 586 → 160 KiB |
| Accessibility | 100 | **100** |
| Best Practices | 96 (fonts blocked in sandbox) | 96 (same sandbox cause) |
| SEO | 100 | **100** |

Performance work: full level data (1.37 MB) no longer loads upfront —
`data/meta.js` stubs render home/levels/dashboard instantly and each
level's data loads on demand per route; font CSS is non-render-blocking;
mobile Eiffel hero 62 → 43 KB; idle preload delayed and slowed.

## Accessibility (axe-core, WCAG 2A/AA)

16 routes audited at 390px. Found and fixed: links inside text blocks
distinguished by colour only (levels/dashboard), locked-badge contrast
(dashboard), gold-pill contrast (culture). **Result: 0 violations on all
16 routes**, no sideways overflow anywhere.

## HTML validity

W3C Nu validator was unreachable from this environment (empty response),
so validity was checked locally: tag balance clean, no duplicate IDs
(54 IDs), no unclosed elements in index.html. This is not a substitute
for the official validator.

## CEFR/CECRL coverage matrix (summary)

Per level: 12 units, 720 vocab entries (3,978 unique lemmas site-wide),
216+ dialogue lines, 12 animated dialogue videos, 30 library texts
(68,081 French words measured site-wide), 16 idioms, 8 slang items,
practice bank, foundation/completion pack, recorded audio everywhere.

- **A1–A2**: strongest alignment; can-do objectives, foundation start
  (alphabet/numbers/greetings), writing volume near DELF minima.
- **B1**: receptive skills solid; writing/speaking production below
  descriptor volume (DELF B1 writing = 160 words).
- **B2–C2**: exposure/grammar course, not attainment evidence — no
  long-form lectures/debates, library texts avg 355–601 words vs
  "demanding longer texts", writing targets far below DALF minima
  (C1 synthesis+essay ≈470w, C2 ≈700w), interaction unassessed.
- Mediation and online interaction (CEFR 2020 Companion Volume) absent.
- Site vocab (4,320 entries) is below cumulative word targets
  (1,000→10,000+); stated honestly on level pages.

## DELF/DALF alignment

Site exam: 26 MCQs (vocab/grammar/listening/reading), timer,
auto-submit, 50% pass + ≥5/25 floor per category, 70% MF progression
gate, anti-exit security lock, then unscored self-checked writing/oral.

Fixed this stage: **instant right/wrong feedback during the exam removed**
— answers are selectable/changeable with no feedback until submit, like a
real exam; writing word targets per level now shown (40/120/160/250/470/700).

Remaining honest gaps vs the real exam: vocab/grammar are not DELF
papers; listening is single sentences with replay/slow (real: documents
heard twice); reading items are gist/topic (real: detail + inference);
writing/speaking are unscored and excluded from pass/fail; C2 uses the
4-category style instead of the real 2×50 integrated papers; answers are
client-side and retakes unlimited. It is a DELF/DALF-style simulation,
not the exam.

## Content/audio counts (measured Stage 36)

72 units · 4,320 vocab entries (1,080 core + 3,240 deep; 3,978 unique
lemmas, 342 recycled duplicates) · 1,292 dialogue lines · 1,014 bespoke
exercises (0 invalid answer indices) · 72 animated videos · audio map
14,870 entries, 0 missing files, 0 files under 1 KB · 16,498 MP3s on disk.

## Verdict

Technically strong (Lighthouse 88–100, axe-clean, fast first paint) and
genuinely complete as a structured A1–B1-leaning course with graded
material labelled to C2. It can teach French from zero toward
professional use **as a learning platform**; it cannot certify CEFR
attainment or replace DELF/DALF, human interaction, or outside practice
at B2–C2.

Stage 36 audio fixes: sounds page 24/24 examples now pre-recorded (was TTS
fallback); truncated B1 unit-5 deep-reading audio regenerated
(100,798 → 263,967 bytes). Authored exercises total 2,828 MCQ + 144 input,
0 validation errors; answer-position skew in source data is neutralized
by render-time option shuffling.
