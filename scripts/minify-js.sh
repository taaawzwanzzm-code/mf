#!/bin/sh
# Regenerate minified JS (Stage 50). Run after EVERY js/app.js or
# js/auth.js edit, before publishing: sh scripts/minify-js.sh
# Source files stay readable; the site loads only the .min.js builds.
set -e
cd "$(dirname "$0")/.."
npx -y terser js/app.js --compress --mangle --output js/app.min.js
npx -y terser js/auth.js --compress --mangle --output js/auth.min.js
wc -c js/app.js js/app.min.js js/auth.js js/auth.min.js
