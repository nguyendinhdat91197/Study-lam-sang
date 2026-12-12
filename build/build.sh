#!/bin/sh
# Usage: sh build.sh <sheet.xlsx> <sheet-modified-iso> <outdir>
# validate + pack -> test page -> run Test_Cases -> final pack + page (outdir/index.html)
set -e
D=$(dirname "$0"); X="$1"; M="$2"; O="$3"
python3 -I "$D/build_pack.py" "$X" "$M" "$O"
python3 -I -c "import json,sys;p=json.load(open(sys.argv[1]));h=open(sys.argv[2],encoding='utf-8').read().replace('/*__DATA__*/null',json.dumps(p,ensure_ascii=False).replace('</','<\\\\/'));open(sys.argv[3],'w',encoding='utf-8').write(h)" "$O/pack.json" "$D/template.html" "$O/test_page.html"
python3 -I "$D/nhung_benh.py" "$O/test_page.html"
NODE_PATH="${JSDOM_PATH:-$D/../node_modules}" node "$D/run_tests.js" "$O/test_page.html" "$O/pack.json" "$O/results.json"
python3 -I "$D/finalize.py" "$O/pack.json" "$O/results.json" "$D/template.html" "$O/index.html"
python3 -I "$D/nhung_benh.py" "$O/index.html"
