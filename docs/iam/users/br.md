---
id: IAM-BR-001
kind: BR
module: IAM
feature: users
version: 0.1.1
status: draft
---

# IAM-BR-001 — Quy tắc quản lý tài khoản

| Quy tắc | Cách hệ thống xử lý |
| --- | --- |
| Phạm vi | API `/api/users` yêu cầu policy `HostAdmin`. Policy kiểm tra claim `is_system_admin=true` và phiên Host. Tài khoản người dùng nằm ở Master, còn membership được quản lý theo tenant. |
| Tạo tài khoản | Username bắt buộc, dài 3–50 ký tự. Email hợp lệ. Mật khẩu tối thiểu 6 ký tự ở API. Domain trim username, trim và chuyển email về chữ thường. Handler kiểm tra email rồi username đã tồn tại trong tập tài khoản đang hoạt động, sau đó băm mật khẩu và lưu. Trùng email hoặc username qua kiểm tra nghiệp vụ trả 409. |
| Danh sách và tìm kiếm | Tập người dùng mặc định chỉ chứa bản ghi Active. Keyword tìm chuỗi con trong username, email hoặc họ tên. Các bộ lọc riêng kết hợp cùng keyword. Gender chỉ lọc khi phân tích được enum. Danh sách phân trang từ 1, mặc định 10 dòng và giới hạn 100 dòng mỗi trang. |
| Sắp xếp | Cho phép `UserName`, `Email`, `FullName`, `Gender`. Thiếu khóa hoặc khóa ngoài danh sách thì dùng username tăng dần. |
| Sửa hồ sơ | Cho phép họ tên, điện thoại, giới tính, ngày sinh, địa chỉ và URL ảnh. API gán lại toàn bộ nhóm trường hồ sơ và ghi thông tin cập nhật. Bỏ trường hoặc gửi `null` đặt lại giá trị trường tương ứng. Giới tính được phân tích theo enum. Trường có giá trị cần qua validation domain, gồm họ tên có nội dung, điện thoại theo mẫu `^(0\|\+84)[0-9]{9}$` và URL ảnh tuyệt đối. |
| Xóa tài khoản | Endpoint trả 409 khi còn bất kỳ dòng `UserTenants` cho tài khoản, kể cả membership inactive. Với tài khoản hợp lệ và không còn membership, repository dùng `Remove` và lưu thay đổi. ID không tìm thấy trả 404. |
