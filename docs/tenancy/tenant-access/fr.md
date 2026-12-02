---
id: TEN-FR-001
kind: FR
module: TEN
feature: tenant-access
version: 0.1.1
status: draft
traces:
  refines:
    - TEN-UC-001
  satisfies:
    - TEN-AC-001
---

# TEN-FR-001 — Chức năng multi-tenant hiện có

| Chức năng | Đầu vào và kết quả |
| --- | --- |
| Danh sách và đăng ký tenant | Host xem danh sách `id, name, isIsolated`. Tạo bằng tên, email quản trị và connection string tùy chọn. Lưu Master và trả ID cùng kiểu lưu trữ. |
| Đăng nhập theo tenant | Xác thực thông tin đăng nhập và chọn phạm vi theo membership. Login trả thông tin user, access token, refresh token hoặc danh sách tenant cần chọn. |
| Duy trì và kết thúc phiên | Refresh theo session hiện tại, `me` đọc claims, logout xử lý refresh token của phiên. |
| Thành viên tenant | Tenant Admin xem danh sách tên/email, thêm tài khoản có sẵn và xem role/organization đã gán. |
| Cây và quyền organization | Đọc organization được phép, tạo root/child, thay tập organization của thành viên và đặt mặc định. |
| Workspace | Đọc thông tin tenant khi không chọn organization. Với scope organization hợp lệ, đọc thông tin organization và cập nhật tên nếu được phép. |
