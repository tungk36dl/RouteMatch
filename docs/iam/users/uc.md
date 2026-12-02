---
id: IAM-UC-001
kind: UC
module: IAM
feature: users
version: 0.1.1
status: draft
traces:
  refines:
    - IAM-BR-001
---

# IAM-UC-001 — Quản lý tài khoản hệ thống

**Tác nhân** Host Admin đã đăng nhập. Điểm vào là **Users** trên sidebar.

| Thao tác | Luồng và kết quả |
| --- | --- |
| Tìm và xem | Vào **Users**, nhập từ khóa, đổi thứ tự hoặc trang. FE gọi API danh sách và hiển thị bảng. Chọn **Edit** để tải hồ sơ bằng ID. |
| Tạo | Chọn **New User**, nhập username, email và mật khẩu rồi bấm **Create User**. FE gọi `POST /api/users`, hiển thị thông báo rồi về danh sách. |
| Sửa | Trong **Edit**, cập nhật trường hồ sơ, lưu và quay về **Users** khi thành công. FE thông báo lỗi nếu gọi API thất bại. |
| Xóa | Chọn biểu tượng xóa và xác nhận. Nếu thành công, FE tải lại danh sách. Khi API từ chối, FE hiển thị thông báo xóa thất bại. |
| Đưa người dùng vào tenant | Host Admin tạo tài khoản trước. Khi tạo tenant, Host Admin nhập email người quản trị đầu tiên. Tenant Admin dùng **Members** để thêm tài khoản có sẵn theo email. |

Xem [luồng đăng nhập theo tenant](../../tenancy/tenant-access/uc.md) và [hợp đồng API](../../_shared/api/04-danh-muc-endpoint.md).

Biểu mẫu sửa hiển thị trường hồ sơ chưa có giá trị bằng chuỗi rỗng và gửi dữ liệu form vào API. API xử lý `null` và chuỗi rỗng khác nhau. Khi form gửi chuỗi rỗng cho họ tên, số điện thoại hoặc URL ảnh, validation domain trả 400.
