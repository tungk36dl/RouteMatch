---
id: IAM-AC-001
kind: AC
module: IAM
feature: users
version: 0.1.1
status: draft
---

# IAM-AC-001 — Tiêu chí đối chiếu User

| Điểm kiểm | Kết quả mong đợi |
| --- | --- |
| Tạo hợp lệ | Host Admin nhận 201 kèm ID. Tài khoản xuất hiện trong danh sách theo truy vấn phù hợp. |
| Dữ liệu trùng hoặc thiếu | Trùng email hoặc username đã được handler kiểm tra trả 409. Vi phạm validation request trả 400. |
| Đọc và sửa | ID không có trong tập người dùng hoạt động trả 404. Gửi đủ bộ trường hồ sơ để giữ các giá trị cần giữ. |
| Xóa | Khi còn membership trả 409. Tài khoản đủ điều kiện xóa trả 200 và biến mất khỏi truy vấn. |
| Quyền truy cập | Tenant Admin hoặc thành viên dùng JWT hợp lệ trong phiên tenant nhận 403 khi gọi `/api/users`. |
