---
id: TREK-TC-001
kind: TC
module: TREK
feature: account
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-001
---

# TREK-TC-001 — Tài khoản và phiên làm việc

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-001](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-001 | [TREK-AC-001](ac.md) | 1. Đăng ký rồi đăng nhập | tạo được tài khoản, chỉ có phiên sau bước đăng nhập và vẫn truy cập được thao tác của thành viên sau khi tải lại | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-002 | [TREK-AC-001](ac.md) | 2. Đăng nhập sai | không thiết lập được phiên thành viên và thao tác riêng bị từ chối | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-003 | [TREK-AC-001](ac.md) | 3. Đăng ký email trùng | hệ thống không tạo tài khoản thứ hai cho email đó | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-004 | [TREK-AC-001](ac.md) | 4. Đăng xuất | trình duyệt kết thúc phiên ứng dụng và không tiếp tục truy cập dữ liệu riêng bằng phiên đó | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-005 | [TREK-AC-001](ac.md) | 5. Danh tính lấy từ JWT | nếu thao tác được thực hiện thì tác giả hoặc người gửi là A, danh tính B từ nội dung yêu cầu không có hiệu lực | BE/API | Unhappy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
