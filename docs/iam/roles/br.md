---
id: IAM-BR-002
kind: BR
module: IAM
feature: roles
version: 0.1.1
status: draft
---

# IAM-BR-002 — Quy tắc Role và Permission

| Quy tắc | Cách hệ thống xử lý |
| --- | --- |
| Ai quản lý Role | Mọi action của `/api/tenant/roles` kiểm tra membership hiện tại có `IsTenantAdmin`. Cờ này nằm trên quan hệ User–Tenant. Nó được gán cho quản trị viên đầu tiên ngay khi tạo tenant. |
| Danh mục quyền | Master lưu mã quyền sinh từ tên controller và action. Seed và API scan thêm quyền còn thiếu. Danh mục mà Tenant Admin chọn chỉ gồm quyền Active. |
| Tạo Role | Tên bắt buộc, domain giới hạn 50 ký tự trước khi trim. Tên duy nhất trong từng tenant. Mô tả tùy chọn, cột DB dài tối đa 500. Permission IDs được loại trùng và kiểm tra Active trong Master. Bỏ qua danh sách khi tạo sẽ tạo role với tập quyền rỗng. |
| Sửa Role | Tên có nội dung sẽ được kiểm tra và cập nhật. Mô tả `null` giữ nguyên. `permissionIds` bỏ qua hoặc `null` giữ nguyên quyền. Danh sách rỗng xóa toàn bộ quyền đã gán. Danh sách có phần tử thay thế tập hiện có bằng tập đã kiểm tra. |
| Xóa Role | ID ngoài tenant hoặc không tìm thấy trả 404. Còn dòng UserRoles thì trả 409. Sau khi đủ điều kiện, API xóa role và quan hệ RolePermissions theo cấu hình cascade. |
| Gán Role | Chỉ áp dụng cho membership Active trong tenant. `PUT` thay thế toàn bộ tập role bằng danh sách role hợp lệ của tenant, loại trùng ID. Danh sách rỗng gỡ toàn bộ role. Ghi trong transaction Serializable. |
| Quyền có hiệu lực | Từ UserRoles, lấy PermissionId qua các role Active trong tenant rồi tra danh mục Active ở Master. Workspace kiểm tra quyền trực tiếp khi xử lý yêu cầu. Các thao tác quản trị kiểm tra `IsTenantAdmin` trên membership. |
