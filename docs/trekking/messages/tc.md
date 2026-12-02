---
id: TREK-TC-046
kind: TC
module: TREK
feature: messages
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-009
---

# TREK-TC-046 — Đọc và gửi tin nhắn riêng

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-009](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-046 | [TREK-AC-009](ac.md) | 1. Gửi nhận giữa hai người | mỗi người thấy tin của người kia và quyền gửi tiếp còn hiệu lực sau khi đóng bài | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-047 | [TREK-AC-009](ac.md) | 2. Hội thoại riêng | cả hai yêu cầu nhận 404 và không có tin mới | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-048 | [TREK-AC-009](ac.md) | 3. Độ dài tin và văn bản thuần | biên hợp lệ được lưu, nội dung quá dài và rỗng bị từ chối, markup được hiển thị như văn bản | E2E | Validation | Must | Chưa hiện thực |  |
| TREK-TC-049 | [TREK-AC-009](ac.md) | 4. Retry cùng khóa | lần đầu retry trả 200 và tin gốc, lần đổi trả 409, chỉ có một dòng tin cho khóa | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-050 | [TREK-AC-009](ac.md) | 5. Thứ tự cursor và gửi đồng thời | tin không bị lặp hoặc bỏ qua quanh mốc, mỗi nhóm trả tăng dần và hoạt động cuối không lùi | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-051 | [TREK-AC-009](ac.md) | 6. Polling và quay lại tab | dừng polling khi ẩn và khi mở lại thì lấy tin mới, tiếp tục vòng khoảng 5 giây | FE | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
