---
id: TREK-TC-013
kind: TC
module: TREK
feature: post-authoring
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-003
---

# TREK-TC-013 — Tạo và sửa bài với hành trình có thứ tự

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-003](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-013 | [TREK-AC-003](ac.md) | 1. Một tài khoản đăng hai loại bài | cả hai bài được tạo đúng loại và cùng tác giả | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-014 | [TREK-AC-003](ac.md) | 2. Biên dữ liệu lịch và tuyến | chấp nhận biên hợp lệ, gồm lịch fixed một ngày và flexible hai ngày null, từ chối từng bộ sai trước khi lưu | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-015 | [TREK-AC-003](ac.md) | 3. Dữ liệu văn bản và số chỗ | bộ hợp lệ được lưu, bộ sai bị từ chối, số 0 và null được chấp nhận | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-016 | [TREK-AC-003](ac.md) | 4. Giữ thứ tự điểm và kiểm soát cạnh tranh | thứ tự mới còn nguyên sau tải lại, bản thứ hai gặp xung đột và không thay dữ liệu | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-017 | [TREK-AC-003](ac.md) | 5. Sửa bài của người khác | yêu cầu bị từ chối vì sai quyền và nội dung bài nguyên vẹn | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-018 | [TREK-AC-003](ac.md) | 6. Bài đã đóng chỉ đọc | thao tác bị từ chối và bài, tuyến, trạng thái giữ nguyên | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-019 | [TREK-AC-003](ac.md) | 7. Định danh điểm | từ chối ba trường hợp đầu và chấp nhận hai trường hợp sau | BE/API | Validation | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
