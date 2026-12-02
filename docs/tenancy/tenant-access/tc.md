---
id: TEN-TC-001
kind: TC
module: TEN
feature: tenant-access
version: 0.1.1
status: draft
traces:
  tests:
    - TEN-AC-001
---

# TEN-TC-001 — Kiểm thử multi-tenant

Chuẩn bị cổng quản trị và API trên môi trường kiểm thử. Dùng một Host Admin, hai tenant Shared, một tenant Isolated và tài khoản mẫu có tư cách thành viên ở hai tenant.

| Kịch bản | Bước thực hiện | Kết quả mong đợi |
| --- | --- | --- |
| Khởi tạo và lưu trữ | Đăng nhập Host Admin, đăng ký các tenant và gán Tenant Admin. Sau khi áp migration theo hướng dẫn khởi tạo, tạo một đơn vị gốc có tên khác nhau ở mỗi tenant. | Mỗi tenant chỉ thấy đơn vị của mình. Nếu có quyền đọc database, đối chiếu hai tenant Shared cùng dùng đích Shared và tenant Isolated dùng đích riêng. |
| Chọn tenant và kiểm tra phạm vi | Đăng nhập tài khoản có hai membership. Chọn một tenant trong danh sách. Qua API, thử đăng nhập vào tenant ngoài danh sách hoặc gửi `X-Tenant-Id` khác tenant trong phiên. | Biểu mẫu hiện danh sách hai tenant. Sau khi chọn, phiên thuộc tenant đã chọn. Hai yêu cầu ngoài phạm vi trả 403. |
| Cây và quyền đơn vị | Tạo gốc và hai nhánh con. Cấp một nhánh cho thành viên và chọn nhánh đó làm mặc định. Sau đó đổi tập gán sang đơn vị gốc, giữ quyền xem Workspace. | Ban đầu thành viên thấy nhánh đã gán và các đơn vị con của nhánh. Sau khi được gán gốc, thành viên thấy các nhánh con thuộc gốc. |
| Tạo dữ liệu không hợp lệ | Thử đăng ký tenant bằng email chưa có tài khoản, gửi kết nối Isolated thiếu tên database và tạo root thứ hai trong cùng tenant. | Các yêu cầu lần lượt trả 404, 400 và 409. |
| Lựa chọn theo tab | Mở hai tab trong cùng phiên. Chọn hai đơn vị được phép khác nhau và tải lại từng tab. Đổi tên đơn vị ở một tab bằng tài khoản có quyền. | Mỗi tab giữ lựa chọn riêng. Tên thay đổi ở đơn vị được chọn khi bấm lưu. |
| Làm mới phiên | Gọi API refresh với cặp token hiện tại. Gọi `GET /api/auth/me` bằng access token mới, rồi thử lại refresh bằng token refresh cũ. | Phạm vi tenant giữ nguyên. Refresh token đã dùng trả 401 khi dùng lại. |

Xem [tiêu chí multi-tenant](ac.md) và [hướng dẫn chuẩn bị môi trường](../../_shared/runbook/01-seed-migration-tenant.md#kiểm-thử).
