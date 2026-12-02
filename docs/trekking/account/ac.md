---
id: TREK-AC-001
kind: AC
module: TREK
feature: account
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-001
---

# TREK-AC-001 — Tài khoản và phiên làm việc

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-001 | [TREK-FR-001](fr.md) | [TREK-UC-001](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Đăng ký rồi đăng nhập

- **Given** Khách có email chưa đăng ký và dữ liệu hợp lệ.
- **When** Đăng ký, sau đó đăng nhập bằng thông tin vừa tạo.
- **Then** Tạo được tài khoản, chỉ có phiên sau bước đăng nhập và vẫn truy cập được thao tác của thành viên sau khi tải lại.

### 2. Đăng nhập sai

- **Given** Khách thử mật khẩu sai của một tài khoản.
- **When** Gửi yêu cầu đăng nhập.
- **Then** Không thiết lập được phiên thành viên và thao tác riêng bị từ chối.

### 3. Đăng ký email trùng

- **Given** Đã có tài khoản với một email.
- **When** Đăng ký thêm bằng cùng email.
- **Then** Hệ thống không tạo tài khoản thứ hai cho email đó.

### 4. Đăng xuất

- **Given** Thành viên đang có phiên hợp lệ.
- **When** Đăng xuất rồi đọc thông tin tài khoản hiện tại trong trình duyệt.
- **Then** Trình duyệt kết thúc phiên ứng dụng và không tiếp tục truy cập dữ liệu riêng bằng phiên đó.

### 5. Danh tính lấy từ JWT

- **Given** A có JWT hợp lệ và dữ liệu yêu cầu ghi chứa định danh B.
- **When** A gọi thao tác ghi dành cho thành viên.
- **Then** Nếu thao tác được thực hiện thì tác giả hoặc người gửi là A, danh tính B từ nội dung yêu cầu không có hiệu lực.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q04](../decisions.md#trek-q04)
