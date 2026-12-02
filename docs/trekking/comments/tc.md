---
id: TREK-TC-036
kind: TC
module: TREK
feature: comments
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-007
---

# TREK-TC-036 — Đọc và đăng bình luận công khai

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-007](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-036 | [TREK-AC-007](ac.md) | 1. Đọc và gửi bình luận | bình luận mới thuộc B, khách nhìn thấy các bình luận theo thời gian tăng dần | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-037 | [TREK-AC-007](ac.md) | 2. Giới hạn nội dung và hiển thị văn bản | nội dung trong giới hạn được lưu, nội dung rỗng hoặc quá dài bị từ chối, markup được hiển thị như văn bản | E2E | Validation | Must | Chưa hiện thực |  |
| TREK-TC-038 | [TREK-AC-007](ac.md) | 3. Khách và bài đã đóng | khách gửi bị từ chối vì thiếu phiên, bài đóng từ chối tạo mới do trạng thái và còn lịch sử công khai | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-039 | [TREK-AC-007](ac.md) | 4. Bình luận bài mở đã qua ngày | bình luận được tạo và có thể đọc công khai | BE/API | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
