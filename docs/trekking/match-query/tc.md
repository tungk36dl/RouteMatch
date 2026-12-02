---
id: TREK-TC-023
kind: TC
module: TREK
feature: match-query
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-005
---

# TREK-TC-023 — Nhập tuyến và lọc ứng viên ghép

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-005](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-023 | [TREK-AC-005](ac.md) | 1. Khách tìm và thành viên nạp tuyến | khách tìm được bằng dữ liệu nhập trực tiếp, còn kết quả của A không có bài do A đăng | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-024 | [TREK-AC-005](ac.md) | 2. Lọc theo trạng thái ngày và loại | bài đóng và qua ngày vắng mặt, bài loại khác chỉ vắng khi chọn bộ lọc tương ứng | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-025 | [TREK-AC-005](ac.md) | 3. Khoảng ngày giao nhau hoặc chạm mút | bài chạm mút xuất hiện với `scheduleFlexible = false`, bài không giao ngày bị loại | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-026 | [TREK-AC-005](ac.md) | 4. Lịch linh hoạt ở từng phía | kết quả hợp lệ xuất hiện và `scheduleFlexible = true` cho mỗi tổ hợp | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-027 | [TREK-AC-005](ac.md) | 5. Không có điểm khớp hoặc truy vấn sai | truy vấn hợp lệ cho tập rỗng, truy vấn một điểm bị từ chối | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-028 | [TREK-AC-005](ac.md) | 6. Điểm truy vấn thiếu định danh | truy vấn có điểm chỉ mang tên bị từ chối, truy vấn đủ dữ liệu được xử lý | BE/API | Validation | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
