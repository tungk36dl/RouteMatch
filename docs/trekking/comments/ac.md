---
id: TREK-AC-007
kind: AC
module: TREK
feature: comments
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-007
---

# TREK-AC-007 — Đọc và đăng bình luận công khai

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-007 | [TREK-FR-007](fr.md) | [TREK-UC-007](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Đọc và gửi bình luận

- **Given** A có bài đang mở, B có tài khoản, có bình luận cũ.
- **When** B gửi bình luận và khách mở danh sách.
- **Then** Bình luận mới thuộc B, khách nhìn thấy các bình luận theo thời gian tăng dần.

### 2. Giới hạn nội dung và hiển thị văn bản

- **Given** Có thân bình luận dài đúng 1.000 ký tự, thân dài 1.001 ký tự, thân rỗng và một thân có markup.
- **When** Thử gửi từng nội dung.
- **Then** Nội dung trong giới hạn được lưu, nội dung rỗng hoặc quá dài bị từ chối, markup được hiển thị như văn bản.

### 3. Khách và bài đã đóng

- **Given** Có bài mở và bài đã đóng từng có bình luận.
- **When** Khách thử gửi vào bài mở, thành viên thử gửi vào bài đóng, rồi khách đọc bài đóng.
- **Then** Khách gửi bị từ chối vì thiếu phiên, bài đóng từ chối tạo mới do trạng thái và còn lịch sử công khai.

### 4. Bình luận bài mở đã qua ngày

- **Given** Bài fixed còn open, endDate đã qua và B có phiên.
- **When** B gửi bình luận hợp lệ và khách tải bình luận.
- **Then** Bình luận được tạo và có thể đọc công khai.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06)
