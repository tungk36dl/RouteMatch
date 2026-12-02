---
id: IAM-AC-002
kind: AC
module: IAM
feature: roles
version: 0.1.1
status: draft
---

# IAM-AC-002 — Tiêu chí đối chiếu Role

| Điểm kiểm | Kết quả mong đợi |
| --- | --- |
| Role theo tenant | Mỗi tenant có thể dùng cùng một tên role. Trùng tên trong cùng tenant trả 409. Phiên tenant B đọc hoặc sửa ID của role chỉ có ở A nhận 404. |
| Gán Permission | Gửi Permission ID không có hiệu lực trả 400. Gửi tập rỗng khi sửa sẽ xóa các liên kết quyền đã có. |
| Gán hoặc gỡ Role | Thành viên hợp lệ nhận tập role mới. ID role không thuộc tenant trả 400. Thành viên không có membership hợp lệ trả 404. |
| Xóa Role | Role đang gán trả 409. Role không còn được gán có thể xóa. |
| Guard | Thành viên thường gọi Role API nhận 403. Tenant Admin gọi API đồng bộ catalog Host nhận 403. |
