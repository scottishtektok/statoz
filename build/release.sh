#!/bin/bash
# Build STATOZ, run all checks, write index.html for the repo root. Usage: build/release.sh <outfile>
set -e
cd "$(dirname "$0")"
OUT=$(realpath -m "${1:-../index.html}")
STATOZ_QUIZ=1 STATOZ_ZHTRAD=1 STATOZ_NEWLANG=es,ru,pa,fr,it STATOZ_LEVELS=1 python3 build.py "$OUT"
export STATOZ_FILE="$OUT"
python3 tests/test_app.py | tee /tmp/t1.txt; tail -1 /tmp/t1.txt | grep -q "errors \[\] external requests \[\]"
node tests/chk.js | tee /tmp/t2.txt; grep -q "animated 0" /tmp/t2.txt
node tests/le.js | tee /tmp/t3.txt; grep -q "load errors \[\] StatozAB true" /tmp/t3.txt
node tests/sm.js | tee /tmp/t4.txt; grep -q "errors \[\]" /tmp/t4.txt
[ "$(grep -c '__bz\|__bk\|__SK\|__DP\|__TG' "$OUT")" = 0 ]
echo RELEASE_CHECKS_PASSED
