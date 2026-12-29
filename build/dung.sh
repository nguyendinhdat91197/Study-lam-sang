#!/bin/sh
# Dựng lại toàn bộ trang từ dữ liệu trong repo. Chạy sau mọi thay đổi (nội dung hay giao diện).
#   Dengue: benh/dengue/nguon/*.json  ->  kiểm tra  ->  data/pack.json
#   Bệnh khác: benh/<thư mục>/the.json (nhúng thêm vào trang)
#   Thư viện dùng chung: thu-vien/*.json (kiểm tra và lập chỉ mục thu-vien/chi_muc.json)
#   Giao diện và logic: build/template.html
# Luôn chạy toàn bộ ca kiểm thử. Có lỗi kiểm tra dữ liệu thì dừng, không ghi gì ra gốc repo.
# Cách dùng: sh build/dung.sh
set -e
D=$(dirname "$0"); O="$D/out"
mkdir -p "$O"
python3 "$D/check_protocol.py"
python3 -I "$D/build_pack.py" "$D/../benh/dengue/nguon" auto "$O" "$D/../data/pack.json"
for f in "$D"/../benh/[!_]*/the.json; do python3 -I "$D/kiem_tra_benh.py" "$f"; done
python3 -I "$D/kiem_so_sanh.py"
python3 -I "$D/thu_vien.py"
python3 -I -c "import json,sys;p=json.load(open(sys.argv[1]));h=open(sys.argv[2],encoding='utf-8').read().replace('/*__DATA__*/null',json.dumps(p,ensure_ascii=False).replace('</','<\\\\/'));open(sys.argv[3],'w',encoding='utf-8').write(h)" "$O/pack.json" "$D/template.html" "$O/test_page.html"
python3 -I "$D/nhung_benh.py" "$O/test_page.html"
NODE_PATH="${JSDOM_PATH:-$D/../node_modules}" node "$D/run_tests.js" "$O/test_page.html" "$O/pack.json" "$O/results.json"
NODE_PATH="${JSDOM_PATH:-$D/../node_modules}" node "$D/run_tests_benh.js" "$O/test_page.html" "$O/results_benh.json"
NODE_PATH="${JSDOM_PATH:-$D/../node_modules}" node "$D/run_tests_ws.js" "$O/test_page.html" "$O/results_ws.json"
python3 -I "$D/finalize.py" "$O/pack.json" "$O/results.json" "$D/template.html" "$O/index.html"
python3 -I "$D/nhung_benh.py" "$O/index.html"
cp "$O/index.html" "$D/../index.html"
cp "$O/pack.json" "$O/results.json" "$O/results_benh.json" "$O/results_ws.json" "$D/../data/"
echo "Đã dựng lại index.html và data/. Mở index.html để xem lại trước khi đẩy lên GitHub."
