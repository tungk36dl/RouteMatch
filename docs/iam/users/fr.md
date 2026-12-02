---
id: IAM-FR-001
kind: FR
module: IAM
feature: users
version: 0.1.1
status: draft
traces:
  refines:
    - IAM-UC-001
  satisfies:
    - IAM-AC-001
---

# IAM-FR-001 — Chức năng User hiện có

| Chức năng | Đầu vào và kết quả |
| --- | --- |
| Danh sách | Từ khóa, bộ lọc, sắp xếp và phân trang. Trả các tài khoản hoạt động và metadata phân trang. |
| Chi tiết | ID tài khoản. Trả hồ sơ tài khoản đang hoạt động hoặc 404. |
| Tạo | Username, email, mật khẩu. Trả 201 và ID. Việc đưa tài khoản vào tenant là thao tác riêng. |
| Cập nhật hồ sơ | ID và các trường hồ sơ. Trả 200 khi lưu thành công. |
| Xóa | ID. Trả 200 khi xóa thành công, 409 khi còn membership. |
