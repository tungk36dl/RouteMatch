---
id: TREK-UC-007
kind: UC
module: TREK
feature: comments
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-007
---

# TREK-UC-007 — Đọc và đăng bình luận công khai

## Tác nhân và mục tiêu

**Tác nhân** Khách, thành viên.

Đọc trao đổi công khai gắn với bài và đặt câu hỏi bằng tài khoản đã đăng nhập.

## Tiền điều kiện

Bài tồn tại và có thể xem công khai. Gửi bình luận cần phiên thành viên.

## Luồng chính

1. Người xem mở chi tiết bài và đọc bình luận theo dòng thời gian.
2. Thành viên nhập và gửi bình luận.
3. Hệ thống kiểm tra nội dung, phiên và trạng thái bài rồi ghi bình luận gắn với bài và tác giả.

## Luồng thay thế và ngoại lệ

- Khách thử gửi thì bị yêu cầu đăng nhập.
- Nội dung rỗng hoặc quá dài bị từ chối. Bài đã đóng từ chối bình luận mới.

## Hậu điều kiện

Bình luận mới hợp lệ xuất hiện trên bài với tác giả và thời điểm hệ thống.

Áp dụng [TREK-BR-007](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-007](fr.md).

## Quyết định liên quan

[TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06)
