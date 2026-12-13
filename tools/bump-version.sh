#!/usr/bin/env bash
# Tek komutla sürüm yükseltir: depodaki (origin/main) ve yereldeki en yüksek numaranın +1'i.
# index.html APPV ve sw.js önbellek adı AYNI numaraya gelir. Kullanım: bash tools/bump-version.sh
set -e
cd "$(dirname "$0")/.."
git fetch -q origin 2>/dev/null || true
loc=$(grep -o 'APPV=[0-9]*' index.html | head -1 | cut -d= -f2)
rem=$(git show origin/main:index.html 2>/dev/null | grep -o 'APPV=[0-9]*' | head -1 | cut -d= -f2 || echo 0)
max=$(( ${rem:-0} > ${loc:-0} ? ${rem:-0} : ${loc:-0} ))
n=$((max+1))
sed -i "s/APPV=[0-9]*/APPV=$n/" index.html
sed -i "s/kelime-v[0-9][0-9]*/kelime-v$n/" sw.js
echo "sürüm -> $n"
