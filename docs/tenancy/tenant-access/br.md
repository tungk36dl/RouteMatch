---
id: TEN-BR-001
kind: BR
module: TEN
feature: tenant-access
version: 0.1.1
status: draft
---

# TEN-BR-001 — Quy tắc tenant, membership và organization

### Tenant và phiên đăng nhập

| Quy tắc | Cách hệ thống xử lý |
| --- | --- |
| Tạo tenant | Host Admin gửi tên và email của một tài khoản Active có sẵn. Connection string bỏ trống chọn Shared. Với Isolated, API kiểm tra định dạng và yêu cầu server cùng tên DB. Một lần lưu Master tạo tenant và membership quản trị đầu tiên, sau đó trả 201. |
| Chọn DB | Lấy connection string của tenant nếu có, nếu thiếu dùng `SharedTenantConnection`. Thiếu cấu hình Shared sẽ phát sinh lỗi khi mở tenant context. Schema tenant luôn chứa `TenantId`. |
| Migration và seed | Khi bật migration lúc khởi động, API xử lý Master, Shared nếu có cấu hình rồi các kết nối Isolated của tenant Active. Khi bật cả hai, seed chạy sau migration. POST tạo tenant chỉ ghi Master. Tenant Isolated mới được xét cho migration ở lần khởi động API tiếp theo. |
| Chọn phạm vi đăng nhập | System Admin bỏ trống tenant ID nhận phiên Host. Người dùng thường bỏ trống ID, có 0 membership Active thì nhận 403, 1 thì API chọn tự động, nhiều thì nhận 409 kèm danh sách. Khi gửi tenant ID tường minh, API yêu cầu membership Active của tenant đó. |
| Xác định tenant trên request | API lấy tenant từ JWT rồi tải lại membership Active. Header `X-Tenant-Id`, nếu có trên request đã xác thực, phải trùng claim tenant. Header `X-Org-Id` phải là một GUID mà membership được truy cập. |
| Thêm thành viên | Tenant Admin thêm tài khoản Active theo email. Membership Active đã tồn tại trả 200. Membership inactive đã tồn tại trả 409. Membership mới ở vai trò thành viên thường. |
| Phiên và token | Refresh token có hạn 7 ngày trong bộ nhớ tiến trình. Refresh kiểm tra session/user, đọc lại quyền theo scope đã lưu và xoay token. Logout gỡ refresh token được gửi nếu trùng session. JWT truy cập đã phát hành có thời hạn riêng. |

### Organization và Workspace

| Quy tắc | Cách hệ thống xử lý |
| --- | --- |
| Cây organization | Mỗi tenant có tối đa một root. Tạo node con cần parent Active trong cùng tenant. Node lưu `TreePath` và `Level` dựa trên parent. |
| Quyền truy cập nhánh | Tenant Admin thấy các organization Active trong tenant. Thành viên thấy organization được gán trực tiếp và các node Active nằm dưới đường dẫn của nhánh được cấp theo truy vấn hiện tại. |
| Gán organization và mặc định | Tenant Admin thay tập gán trực tiếp cho thành viên Active. Organization được gán phải Active và cùng tenant. Mặc định, nếu có, phải nằm trong tập gán trực tiếp. Ghi trong transaction Serializable và ràng buộc tối đa một mặc định mỗi user–tenant. |
| Workspace | Trang tenant cần quyền `TENANTWORKSPACE.SUMMARY`. Xem và đổi tên organization cần scope organization hợp lệ cùng quyền `TENANTWORKSPACE.ORGANIZATION` hoặc `TENANTWORKSPACE.RENAMEORGANIZATION` tương ứng. Tenant Admin đi qua kiểm tra quyền thao tác nhờ cờ membership. |
