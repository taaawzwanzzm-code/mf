#!/usr/bin/env python3
"""Regenerate css/style.min.css from css/style.css (Stage 45 speed,
Stage 79 stronger safe minify).
Base: strip comments, collapse whitespace, drop space around
{}:;,> and final ; before }. Strings/url() in this stylesheet contain
no comment markers or significant multi-space, verified by screenshot QA.
Stage 79 additions (each semantics-preserving for this stylesheet):
- attribute-selector quotes dropped: [aria-pressed="true"] -> [aria-pressed=true]
- rgba(r,g,b,a) -> rgb(r g b/a) (numeric only)
- var() fallback dropped ONLY for custom properties defined on :root
  (surface/surface-2/gold-bright/navy/line/blue), never for --c/--d
  (per-element) or --card/--border (undefined, fallback is the value)
- background:transparent -> background:none (shorthand reset is equal)
- shrinkable hex colours (#ffffff -> #fff)
Run after every style.css edit: python3 scripts/minify-css.py"""
import re, pathlib
src = pathlib.Path('css/style.css').read_text()
src = re.sub(r'/\*.*?\*/', '', src, flags=re.S)
src = re.sub(r'\s+', ' ', src)
src = re.sub(r'\s*([{}:;,>])\s*', r'\1', src)
src = src.replace(';}', '}').strip()
src = re.sub(r'\[([\w-]+)="([\w-]+)"\]', r'[\1=\2]', src)
src = re.sub(r'rgba\((\d+),(\d+),(\d+),([\d.]+)\)', r'rgb(\1 \2 \3/\4)', src)
src = re.sub(r'var\(--(surface-2|surface|gold-bright|navy|line|blue),'
             r'(?:var\(--[\w-]+\)|#[0-9a-fA-F]+)\)', r'var(--\1)', src)
src = src.replace('background:transparent', 'background:none')
src = re.sub(r'#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3\b',
             lambda m: '#' + ''.join(m.groups()).lower(), src)
# Stage446: extra semantics-preserving shrink, calc() protected
# (calc needs spaces around + and - and a unit on zero lengths).
_parts = re.split(r'(calc\([^)]*\))', src)
for _i in range(0, len(_parts), 2):
    _p = _parts[_i]
    _p = re.sub(r'\s*([~+])\s*', r'\1', _p)
    _p = re.sub(r'\(\s+', '(', _p)
    _p = re.sub(r'\s+\)', ')', _p)
    _p = re.sub(r'(?<![\w.])0(?:px|em|rem|vw|vh|vmin|vmax)\b', '0', _p)
    _p = re.sub(r'(?<![\w.])0\.(\d)', r'.\1', _p)
    _parts[_i] = _p
src = ''.join(_parts)
pathlib.Path('css/style.min.css').write_text(src)
print(len(src.encode()))
