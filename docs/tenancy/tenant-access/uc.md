---
id: TEN-UC-001
kind: UC
module: TEN
feature: tenant-access
version: 0.1.1
status: draft
traces:
  refines:
    - TEN-BR-001
---

# TEN-UC-001 — Vận hành tenant từ tạo mới đến workspace

### Tạo tenant

1. Host Admin dùng **Users** tạo tài khoản cho người phụ trách, sau đó mở **Tenants** và nhập tên tenant cùng email người đó.
2. Với Shared, giữ tùy chọn **Use an isolated database** ở trạng thái bỏ chọn. Với Isolated, bật tùy chọn và khai báo kết nối tới SQL Server cùng tên database. Kết quả hiển thị trong danh sách tenant với kiểu Shared hoặc Isolated.
3. Với Isolated vừa đăng ký, thực hiện bước mở schema trong [runbook](../../_shared/runbook/01-seed-migration-tenant.md) trước khi dùng khu vực quản trị.

### Đăng nhập và sử dụng tenant

1. Mở **Sign In**. Người dùng nhập username hoặc email và mật khẩu. Khi có nhiều tenant, FE hiển thị ô chọn **Tenant** sau phản hồi 409 rồi gửi lại yêu cầu với tenant ID đã chọn.
2. Tài khoản quản trị tenant vào **Tenant Administration**. Trong **Organizations**, tạo root rồi chọn parent để tạo các nhánh con. Trong **Members**, thêm tài khoản theo email và chọn các organization được cấp. Chọn organization mặc định từ những mục được cấp trực tiếp, rồi lưu.
3. Từ dashboard, chọn **Tenant workspace** hoặc organization có quyền truy cập. Tenant Admin vào scope tenant khi mở ngữ cảnh mới. Với thành viên, FE dùng mặc định hợp lệ nếu tab chưa có lựa chọn đã lưu. Khi tab đã có lựa chọn, FE ưu tiên lựa chọn của tab và kiểm tra nó còn trong danh sách được phép hay không.
4. Khi được phép sửa trong organization workspace, nhập tên mới và lưu. Lệnh đổi tên gửi theo organization đang chọn. FE làm mới danh sách organization khi lưu thành công.
5. Đăng xuất để kết thúc phiên FE. Portal yêu cầu đăng nhập lại khi refresh bị từ chối và phiên hiện tại bị xóa.

Xem thêm [gán Role cho thành viên](../../iam/roles/uc.md).
