---
id: TREK-UC-001
kind: UC
module: TREK
feature: account
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-001
---

# TREK-UC-001 — Tài khoản và phiên làm việc

## Tác nhân và mục tiêu

**Tác nhân** Khách, thành viên.

Tạo tài khoản, đăng nhập để thực hiện thao tác của thành viên và kết thúc phiên khi đăng xuất.

## Tiền điều kiện

Khách có thể mở màn hình đăng ký, đăng nhập. Đăng nhập cần một tài khoản hợp lệ.

## Luồng chính

1. Khách nhập email, mật khẩu, tên hiển thị để đăng ký.
2. Khách đăng nhập bằng email và mật khẩu. Hệ thống thiết lập phiên.
3. Thành viên tải lại trang và tiếp tục truy cập thao tác của mình.
4. Thành viên đăng xuất. Phiên vừa dùng kết thúc.

## Luồng thay thế và ngoại lệ

- Thông tin đăng nhập sai không tạo phiên hợp lệ.
- Nếu chưa có phiên, yêu cầu đọc dữ liệu riêng hoặc thực hiện thao tác dành cho thành viên bị từ chối.

## Hậu điều kiện

Danh tính được duy trì khi tải lại trong phiên hợp lệ và mất hiệu lực đối với người dùng sau khi đăng xuất.

Áp dụng [TREK-BR-001](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-001](fr.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q04](../decisions.md#trek-q04)
