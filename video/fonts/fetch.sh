#!/bin/sh
# Local copies of the fonts the video looks use, so a render needs no network. All SIL Open Font License, from
# github.com/google/fonts. The font files are git-ignored; run this once.
set -eu
cd "$(dirname "$0")"
get() { [ -s "$1" ] || curl -fsSL -A "font-fetch/1.0" -o "$1" "https://github.com/google/fonts/raw/main/ofl/$2"; }
get Spectral-Medium.ttf spectral/Spectral-Medium.ttf
get Spectral-SemiBold.ttf spectral/Spectral-SemiBold.ttf
get PublicSans.ttf "publicsans/PublicSans%5Bwght%5D.ttf"
get Caveat.ttf "caveat/Caveat%5Bwght%5D.ttf"
get IBMPlexMono-Medium.ttf ibmplexmono/IBMPlexMono-Medium.ttf
get OFL-Spectral.txt spectral/OFL.txt
get OFL-PublicSans.txt publicsans/OFL.txt
get OFL-Caveat.txt caveat/OFL.txt
get OFL-IBMPlexMono.txt ibmplexmono/OFL.txt
ls -l
