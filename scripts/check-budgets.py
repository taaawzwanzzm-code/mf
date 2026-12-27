#!/usr/bin/env python3
"""MF Stage 53 — load safeguards / file-size caps.

Run before every publish:  python3 scripts/check-budgets.py
Fails (exit 1) if a first-load file or the SW precache grows past its
cap, so a future stage cannot silently make the site heavy on phones.
Caps are current size + modest headroom; raising one is a deliberate
decision that must be noted in VALIDATION.md.
"""
import os, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
KB = 1024
CAPS = {  # path: max bytes
    "index.html": 45 * KB,
    "css/style.min.css": 111 * KB,  # Stage 136: raised 110->111 (certificate box; gzip ~22KB, see VALIDATION.md)
    "js/app.min.js": 305 * KB,  # Stage 138: raised 298->305 (certificates in profile + graduates section; gzip ~97KB, see VALIDATION.md)
    "js/auth.min.js": 19 * KB,  # Stage 138: raised 17->19 (graduates publish/list)
    "data/meta.js": 25 * KB,
    "sw.js": 8 * KB,
}
# Everything the service worker precaches on first visit (sw.js CORE).
CORE = ["index.html", "css/style.min.css", "js/app.min.js",
        "data/meta.js", "assets/logo-mf-book-sm.png",
        "assets/photos/hero-eiffel-mobile.webp",
        "manifest.webmanifest", "version.json", "404.html"]  # Stage 113: reconciled with sw.js CORE
CORE_CAP = 560 * KB  # Stage 138: raised 551->560, follows caps above (VALIDATION.md)
# No single on-demand data file may exceed this (audio-map is the largest).
DATA_CAP = 1900 * KB  # Stage 111: raised 1750->1900, audio-map growth (lazy, gzip ~450KB)

fail = []
for rel, cap in CAPS.items():
    size = (ROOT / rel).stat().st_size
    print(f"{rel:28s} {size/1024:7.1f} KB / cap {cap//1024} KB")
    if size > cap:
        fail.append(f"{rel} {size} > cap {cap}")
core_total = sum((ROOT / f).stat().st_size for f in CORE)
print(f"{'SW precache CORE total':28s} {core_total/1024:7.1f} KB / cap {CORE_CAP//1024} KB")
if core_total > CORE_CAP:
    fail.append(f"precache {core_total} > cap {CORE_CAP}")
for f in sorted((ROOT / "data").glob("*.js")):
    if f.stat().st_size > DATA_CAP:
        fail.append(f"data/{f.name} {f.stat().st_size} > cap {DATA_CAP}")
print(f"data/*.js each <= {DATA_CAP//1024} KB: "
      f"{'OK' if not any('data/' in x for x in fail) else 'FAIL'}")
if fail:
    print("BUDGET FAIL:", *fail, sep="\n  ")
    sys.exit(1)
print("BUDGET OK")
