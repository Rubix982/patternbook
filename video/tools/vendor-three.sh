#!/bin/sh
# Builds video/lib/vendor/three.js: three.js as one plain script that sets window.THREE, so a scene page loads it with
# <script src> and still opens from disk (Chrome refuses ES module imports over file://, and render.mjs films pages
# from disk). Pinned versions; run again to update, and say so in video/README.md.
#   sh video/tools/vendor-three.sh
set -eu
THREE=0.188.0 ESBUILD=0.28.2
here=$(cd "$(dirname "$0")/.." && pwd); tmp=$(mktemp -d)
cd "$tmp"
echo '{"private":true}' > package.json
npm install --silent --no-audit --no-fund "three@$THREE" "esbuild@$ESBUILD"
printf 'import * as THREE from "three";\nwindow.THREE = THREE;\n' > entry.js
npx esbuild entry.js --bundle --minify --format=iife --legal-comments=none \
  --banner:js="/* three.js $THREE (MIT, see three.LICENSE), bundled by video/tools/vendor-three.sh */" \
  --outfile="$here/lib/vendor/three.js"
cp node_modules/three/LICENSE "$here/lib/vendor/three.LICENSE"
rm -rf "$tmp"
ls -l "$here/lib/vendor"
