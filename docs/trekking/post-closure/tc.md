---
id: TREK-TC-020
kind: TC
module: TREK
feature: post-closure
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-004
---

# TREK-TC-020 — Đóng bài và duy trì lịch sử

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-004](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-020 | [TREK-AC-004](ac.md) | 1. Đóng bài xuyên suốt | bài rời danh sách công khai và tìm kiếm, còn chi tiết và bình luận đã có, A vẫn thấy bài trong bài của tôi, B vẫn gửi được tin riêng | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-021 | [TREK-AC-004](ac.md) | 2. Đóng lặp | yêu cầu thành công và bài vẫn đóng | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-022 | [TREK-AC-004](ac.md) | 3. Sai quyền hoặc sai phiên bản khi đóng | cả hai yêu cầu bị từ chối và bài vẫn mở | BE/API | Unhappy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
