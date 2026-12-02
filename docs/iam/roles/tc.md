---
id: IAM-TC-002
kind: TC
module: IAM
feature: roles
version: 0.1.1
status: draft
traces:
  tests:
    - IAM-AC-002
---

# IAM-TC-002 — Kiểm thử nghiệp vụ Role

Chuẩn bị hai tenant A và B, một Tenant Admin cho mỗi tenant và một thành viên thường trong A. Dùng dữ liệu mẫu để thực hiện các thao tác tạo, sửa và xóa.

| Kịch bản | Bước thực hiện | Kết quả mong đợi |
| --- | --- | --- |
| Tên vai trò theo tenant | Trong **Tenant Administration → Roles**, tạo vai trò **Người xem** ở A, rồi tạo vai trò cùng tên ở B. Thử tạo thêm một vai trò cùng tên ở A. | A và B có hai vai trò riêng. Lần tạo trùng tên trong A trả 409. |
| Cô lập dữ liệu | Từ phiên quản trị B, gọi API xem và sửa vai trò bằng ID của vai trò ở A. Từ phiên thành viên thường, gọi API danh sách vai trò. | Hai yêu cầu của B trả 404. Yêu cầu của thành viên thường trả 403. |
| Gán vai trò và kiểm tra quyền | Tạo vai trò có quyền `TENANTWORKSPACE.SUMMARY`. Đăng nhập thành viên A trước khi gán vai trò. Từ phiên quản trị, gán vai trò trong **Members**. Quay lại phiên thành viên và tải lại Tenant Workspace. | Thành viên mở được Tenant Workspace sau khi được gán. Truy cập Organization Workspace vẫn cần đơn vị tổ chức và quyền thao tác tương ứng. |
| Quyền không khả dụng | Qua API tạo hoặc sửa vai trò, gửi một Permission ID không có trong danh mục quyền đang hoạt động. | Yêu cầu trả 400. Vai trò hiện có giữ nguyên quyền. |
| Xóa vai trò | Thử xóa vai trò đang gán. Gỡ vai trò khỏi các thành viên liên quan rồi thử xóa lại. | Lần đầu trả 409. Lần sau thành công và vai trò biến mất khỏi danh sách. |

Xem [tiêu chí Role](ac.md) và [đặc tả API](../../_shared/api/04-danh-muc-endpoint.md#tenant-admin).
