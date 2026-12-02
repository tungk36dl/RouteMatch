---
id: TREK-TC-052
kind: TC
module: TREK
feature: route-map
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-010
---

# TREK-TC-052 — Nhập điểm thủ công và hiển thị bản đồ

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-010](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-052 | [TREK-AC-010](ac.md) | 1. Nhập tay khi Maps không khả dụng | form vẫn gửi được bài hợp lệ và sau tải lại tuyến giữ thứ tự | E2E | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-053 | [TREK-AC-010](ac.md) | 2. Ghim và xem đường minh họa | tọa độ ghim và thứ tự được giữ, đường minh họa nối theo thứ tự, nếu có số khoảng cách thì hiển thị đường chim bay | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-054 | [TREK-AC-010](ac.md) | 3. Places và dữ liệu lưu | bản ghi giữ Place ID và tên người dùng, không mang tọa độ hoặc nội dung Places vào lưu bền vững theo mặc định nguồn | E2E | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
