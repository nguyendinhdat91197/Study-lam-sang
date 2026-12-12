#!/bin/sh
# Dựng lại trang khi chỉ sửa giao diện (build/template.html), dùng gói dữ liệu đang có ở data/pack.json.
# Không đọc bảng thẻ, không đổi nội dung lâm sàng. Vẫn chạy lại toàn bộ ca kiểm thử.
# Cách dùng: sh build/dung-lai-giao-dien.sh
set -e
D=$(dirname "$0"); O="$D/out"
mkdir -p "$O"
cp "$D/../data/pack.json" "$O/pack.json"
python3 -I -c "import json,sys;p=json.load(open(sys.argv[1]));h=open(sys.argv[2],encoding='utf-8').read().replace('/*__DATA__*/null',json.dumps(p,ensure_ascii=False).replace('</','<\\\\/'));open(sys.argv[3],'w',encoding='utf-8').write(h)" "$O/pack.json" "$D/template.html" "$O/test_page.html"
python3 -I "$D/nhung_benh.py" "$O/test_page.html"
NODE_PATH="${JSDOM_PATH:-$D/../node_modules}" node "$D/run_tests.js" "$O/test_page.html" "$O/pack.json" "$O/results.json"
python3 -I "$D/finalize.py" "$O/pack.json" "$O/results.json" "$D/template.html" "$O/index.html"
python3 -I "$D/nhung_benh.py" "$O/index.html"
cp "$O/index.html" "$D/../index.html"
cp "$O/pack.json" "$O/results.json" "$D/../data/"
echo "Đã dựng lại index.html từ data/pack.json. Mở index.html để xem lại trước khi đẩy lên GitHub."
