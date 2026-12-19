#!/bin/bash
# Her yayından önce: tüm testler. Bir şeyi düzeltirken başka bir şeyin bozulmadığını gösterir.
# Kullanım: bash tests/run-all.sh   (PLAYWRIGHT_PATH ve LEXORA_LIBS ortamda olmalı)
cd "$(dirname "$0")/.."
python3 -m http.server 8123 >/dev/null 2>&1 & SRV=$!; sleep 1
# Bilinen, bu işten bağımsız eski hatalar (düzeltilince listeden çıkar)
KNOWN="$(grep -v '^#' tests/known-failing.txt | tr '\n' ' ')"
pass=0; fail=0; failed=""; known=""
for t in tests/*.cjs; do n=$(basename "$t" .cjs); case "$n" in _*) continue;; esac
  if timeout 240 node "$t" >/tmp/rt_$n.txt 2>&1; then pass=$((pass+1));
  elif echo " $KNOWN " | grep -q " $n "; then known="$known $n";
  else fail=$((fail+1)); failed="$failed $n"; fi
done
kill $SRV 2>/dev/null
echo "GEÇTİ: $pass  BOZUK: $fail${failed:+ ->$failed}${known:+  (bilinen eski:$known)}"
[ $fail -eq 0 ]
