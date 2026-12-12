#!/bin/sh
# Dựng lại trang từ file Excel tải về từ bảng thẻ, rồi chép kết quả vào gốc repo.
# Cách dùng: sh build/cap-nhat-trang.sh <bang-the.xlsx> [thoi-diem-sua-bang, mặc định là bây giờ]
# Thời điểm ghi theo dạng 2026-12-12T14:08:44Z (giờ UTC).
set -e
D=$(dirname "$0"); X="$1"; M="${2:-$(date -u +%Y-%m-%dT%H:%M:%SZ)}"
[ -n "$X" ] || { echo "Thiếu đường dẫn file .xlsx"; exit 1; }
mkdir -p "$D/out"
sh "$D/build.sh" "$X" "$M" "$D/out"
cp "$D/out/index.html" "$D/../index.html"
cp "$D/out/pack.json" "$D/out/results.json" "$D/../data/"
echo "Đã cập nhật index.html và data/. Mở index.html để xem lại trước khi đẩy lên GitHub."
