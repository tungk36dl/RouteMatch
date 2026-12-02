---
id: TEN-AC-001
kind: AC
module: TEN
feature: tenant-access
version: 0.1.1
status: draft
---

# TEN-AC-001 — Tiêu chí đối chiếu multi-tenant

| Điểm kiểm | Kết quả mong đợi |
| --- | --- |
| Tạo Shared/Isolated | Host Admin tạo được tenant với email tài khoản Active. Thiếu tài khoản trả 404. Kết nối Isolated sai định dạng hoặc thiếu server/database trả 400. Cờ `isIsolated` phản ánh cách lưu. |
| Đăng nhập | Host Admin đăng nhập không gửi tenant ID sẽ vào Host. Các nhánh 0/1/nhiều membership của tài khoản thường cho kết quả 403/tự chọn/409 tương ứng. ID tenant không thuộc tài khoản trả 403. |
| Cô lập đọc và ghi | Dữ liệu role và organization được lọc theo TenantId. Context từ chối ghi thuộc tenant khác. Header tenant lệch JWT, organization ngoài quyền truy cập và workspace thiếu scope phù hợp trả 403. |
| Root và cấp organization | Root thứ hai bị từ chối. Organization mặc định phải có trong danh sách gán trực tiếp. Thành viên có quyền truy cập vào nhánh được gán và các node con thuộc nhánh đó. |
| Quyền Workspace | Thành viên cần quyền chức năng tương ứng. Đổi tên yêu cầu organization hợp lệ, quyền đổi tên và tên mới hợp lệ. |
| Refresh và lựa chọn theo tab | Refresh giữ tenant của phiên, token refresh cũ bị từ chối sau khi đổi. Hai tab có thể chọn hai organization khác nhau khi dùng chung phiên. |
