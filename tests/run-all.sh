#!/usr/bin/env bash
# Tüm testleri çalıştırır. Kullanım: bash tests/run-all.sh [desen]   (ör. bash tests/run-all.sh gloss)
# Bilinen kırıklar (tests/known-failing.txt) ayrı raporlanır; YENİ bir kırık varsa çıkış kodu 1 olur.
cd "$(dirname "$0")/.." || exit 1
export PLAYWRIGHT_PATH=${PLAYWRIGHT_PATH:-/opt/npm-tools/node_modules/playwright}
pgrep -f "http.server 8123" >/dev/null || (setsid nohup python3 -m http.server 8123 >/dev/null 2>&1 &); sleep 1
known=$(grep -v '^#' tests/known-failing.txt | tr '\n' ' ')
pass=0; fail=(); kf=()
for f in tests/*${1}*.cjs; do
  n=$(basename "$f" .cjs)
  if timeout 150 node "$f" >/tmp/test-$n.log 2>&1; then pass=$((pass+1)); else
    if [[ " $known " == *" $n "* ]]; then kf+=("$n"); else fail+=("$n"); fi
  fi
done
echo "geçen: $pass | bilinen kırık: ${#kf[@]} (${kf[*]}) | YENİ KIRIK: ${#fail[@]} (${fail[*]})"
[ ${#fail[@]} -eq 0 ]
