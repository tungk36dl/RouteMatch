---
id: IAM-TC-001
kind: TC
module: IAM
feature: users
version: 0.1.1
status: draft
traces:
  tests:
    - IAM-AC-001
---

# IAM-TC-001 — Kiểm thử nghiệp vụ User

Chuẩn bị một tài khoản Host Admin, một tài khoản Tenant Admin và dữ liệu mẫu trên môi trường kiểm thử.

| Kịch bản | Bước thực hiện | Kết quả mong đợi |
| --- | --- | --- |
| Tạo tài khoản | Trong **Users**, chọn **New User** và nhập username, email mới cùng mật khẩu hợp lệ. | Tài khoản xuất hiện khi tìm bằng email vừa nhập. Nếu dùng API tạo tài khoản, phản hồi là 201 kèm ID. |
| Chuẩn hóa dữ liệu | Qua API, tạo tài khoản có khoảng trắng ở đầu hoặc cuối username và email có ký tự viết hoa. Xem lại hồ sơ. | Username đã được bỏ khoảng trắng hai đầu. Email được lưu bằng chữ thường. |
| Kiểm tra dữ liệu nhập | Thử tạo tài khoản với email sai định dạng hoặc mật khẩu dưới 6 ký tự. Thử lại với username hoặc email của tài khoản đang hoạt động. | Dữ liệu sai bị từ chối với 400. Username hoặc email trùng bị từ chối với 409. |
| Tìm và sửa | Tìm tài khoản mẫu theo một phần username hoặc email. Mở **Edit**, đổi họ tên và điền thông tin hồ sơ hợp lệ. Lưu rồi mở lại hồ sơ. | Danh sách có tài khoản phù hợp. Hồ sơ hiển thị thông tin đã lưu sau khi mở lại. |
| Xóa | Xóa một tài khoản mẫu chưa thuộc tenant. Thử xóa một tài khoản mẫu đang thuộc tenant. | Tài khoản đầu biến mất khỏi danh sách. Tài khoản thứ hai vẫn tồn tại và API trả 409. |
| Phạm vi quản trị | Gọi `GET /api/users` lần lượt bằng phiên Host Admin và Tenant Admin. | Phiên Host Admin nhận 200. Phiên Tenant Admin nhận 403. |

Xem [tiêu chí User](ac.md) và [đặc tả API](../../_shared/api/04-danh-muc-endpoint.md#host-admin).
