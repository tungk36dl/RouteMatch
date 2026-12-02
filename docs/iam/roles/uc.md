---
id: IAM-UC-002
kind: UC
module: IAM
feature: roles
version: 0.1.1
status: draft
traces:
  refines:
    - IAM-BR-002
---

# IAM-UC-002 — Quản lý Role và gán cho thành viên

**Tác nhân** Tenant Admin của tenant hiện hành. Thành viên sử dụng quyền khi mở Workspace.

1. Vào **Tenant Administration → Roles**. Trang tải song song danh sách role, permission, thành viên và organization. Khu vực quản trị được hiển thị khi lần tải hoàn tất.
2. Nhập **Role name**, mô tả và chọn các quyền, rồi bấm **Create role**. Để sửa, chọn **Edit** ở role rồi bấm **Save role**. FE gửi `roleName` lúc tạo, `name` lúc sửa và làm mới dữ liệu sau khi lưu.
3. Để gán role, vào **Members**, chọn thành viên và điều chỉnh **Member roles**, sau đó bấm **Save member roles**. Dữ liệu role và organization hiện có được tải từ endpoint access của thành viên.
4. Để xóa, chọn **Delete** và xác nhận. Với role còn được gán, gỡ khỏi các thành viên liên quan rồi thử lại.

Khi đặt tên vai trò, dùng tối đa 50 ký tự để lưu thành công. Ô nhập cho phép gõ đến 100 ký tự, nhưng khi lưu, hệ thống sẽ từ chối tên dài hơn 50 ký tự.
