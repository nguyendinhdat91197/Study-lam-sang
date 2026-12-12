#!/bin/sh
# Nhập một file Excel của bảng thẻ Dengue vào repo (ghi đè benh/dengue/nguon) rồi dựng lại trang.
# Chỉ dùng khi có bản Excel mới hơn repo; bình thường sửa thẳng benh/dengue/nguon/*.json rồi chạy sh build/dung.sh
# Cách dùng: sh build/cap-nhat-trang.sh <bang-the.xlsx> [thời điểm sửa bảng, mặc định là bây giờ, dạng 2026-12-12T14:08:44Z]
set -e
D=$(dirname "$0"); X="$1"; M="${2:-$(date -u +%Y-%m-%dT%H:%M:%SZ)}"
[ -n "$X" ] || { echo "Thiếu đường dẫn file .xlsx"; exit 1; }
python3 -I "$D/nhap_xlsx.py" "$X" "$M"
sh "$D/dung.sh"
