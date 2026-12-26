#!/usr/bin/env python3
"""Regenerate css/style.min.css from css/style.css (Stage 45 speed).
Safe minify: strip comments, collapse whitespace, drop space around
{}:;,> and final ; before }. Strings/url() in this stylesheet contain
no comment markers or significant multi-space, verified by screenshot QA.
Run after every style.css edit: python3 scripts/minify-css.py"""
import re, pathlib
src = pathlib.Path('css/style.css').read_text()
src = re.sub(r'/\*.*?\*/', '', src, flags=re.S)
src = re.sub(r'\s+', ' ', src)
src = re.sub(r'\s*([{}:;,>])\s*', r'\1', src)
src = src.replace(';}', '}').strip()
pathlib.Path('css/style.min.css').write_text(src)
print(len(src))
