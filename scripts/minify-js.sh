#!/bin/sh
# Regenerate minified JS (Stage 50). Run after EVERY js/app.js or
# js/auth.js edit, before publishing: sh scripts/minify-js.sh
# Source files stay readable; the site loads only the .min.js builds.
# Stage 79: app.js is wrapped in an IIFE so terser can mangle top-level
# names too (260.1KB -> ~249.5KB). Safe because every cross-script
# bridge is explicit on window.* (MF_DATA/MF_AUTH/MF78/MF78F, lazy data
# files assign window.*); nothing outside reads app.js lexical globals.
# auth.js is already an IIFE, so it needs no wrap.
set -e
cd "$(dirname "$0")/.."
npx -y terser js/app.js --compress passes=2,toplevel=true \
  --mangle toplevel=true --wrap MFAPP --output js/app.min.js
npx -y terser js/auth.js --compress passes=2 --mangle --output js/auth.min.js
wc -c js/app.js js/app.min.js js/auth.js js/auth.min.js
