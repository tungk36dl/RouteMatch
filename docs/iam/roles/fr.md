---
id: IAM-FR-002
kind: FR
module: IAM
feature: roles
version: 0.1.1
status: draft
traces:
  refines:
    - IAM-UC-002
  satisfies:
    - IAM-AC-002
---

# IAM-FR-002 — Chức năng Role hiện có

| Chức năng | Đầu vào và kết quả |
| --- | --- |
| Đọc role | Danh sách sắp theo tên, có ID, tên, mô tả và Permission IDs. Endpoint chi tiết đọc theo ID trong tenant. |
| Đọc danh mục quyền | Danh mục Active từ Master, trả ID, mã và mô tả. |
| Tạo, sửa, xóa | Thay đổi tên, mô tả và tập quyền theo [quy tắc Role](br.md). Tạo trả 201, sửa và xóa trả 200. |
| Đọc và gán quyền thành viên | Đọc `roleIds`, `orgIds`, `defaultOrgId`. Thay thế tập `roleIds` theo lựa chọn mới. |
| Đồng bộ danh mục | Host Admin gọi `POST /api/permissions/scan` để bổ sung mã controller/action còn thiếu. |
