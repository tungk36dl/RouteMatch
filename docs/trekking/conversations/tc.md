---
id: TREK-TC-040
kind: TC
module: TREK
feature: conversations
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-008
---

# TREK-TC-040 — Mở hội thoại riêng và xem inbox

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-008](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-040 | [TREK-AC-008](ac.md) | 1. Mở hội thoại và truy cập inbox | B nhận cùng ID hội thoại, A và B thấy hội thoại trong inbox của mình, C không thấy | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-041 | [TREK-AC-008](ac.md) | 2. Mở đồng thời | chỉ có một bản ghi cho cặp bài và B, hai phản hồi chỉ về cùng ID | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-042 | [TREK-AC-008](ac.md) | 3. Bài đóng và quyền tự liên hệ | A và C không tạo được hội thoại, B nhận hội thoại đã có | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-043 | [TREK-AC-008](ac.md) | 4. Xếp hội thoại đã có tin | hội thoại có hoạt động mới hơn đứng trước, cặp hòa có thứ tự ổn định theo ID | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-044 | [TREK-AC-008](ac.md) | 5. Mở hội thoại trên bài còn mở đã qua ngày | B mở được một hội thoại riêng với A | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-045 | [TREK-AC-008](ac.md) | 6. Inbox có hội thoại chưa gửi tin | thứ tự các mốc là 11:00, 10:00 lấy từ thời điểm tạo, rồi 09:00 | BE/API | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
