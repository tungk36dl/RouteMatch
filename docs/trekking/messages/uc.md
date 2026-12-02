---
id: TREK-UC-009
kind: UC
module: TREK
feature: messages
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-009
---

# TREK-UC-009 — Đọc và gửi tin nhắn riêng

## Tác nhân và mục tiêu

**Tác nhân** Chủ bài và người liên hệ đã vào hội thoại.

Trao đổi riêng, tải tin cũ hoặc mới và gửi lại an toàn khi gặp lỗi mạng.

## Tiền điều kiện

Người gọi đã đăng nhập và là một trong hai người tham gia hội thoại.

## Luồng chính

1. Khi mở hội thoại, giao diện tải nhóm tin gần nhất, hiển thị từ cũ đến mới trong nhóm.
2. Người dùng cuộn lên để đọc tin cũ hoặc đợi cập nhật tin mới khi đang mở hội thoại.
3. Người dùng nhập nội dung rồi gửi cùng mã phía client. Nếu phải gửi lại đúng thao tác, dùng lại mã.
4. Tin hợp lệ được ghi nhận và hoạt động cuối hội thoại được cập nhật.

## Luồng thay thế và ngoại lệ

- Người thứ ba thử đọc hoặc gửi qua URL biết được thì không truy cập được.
- Tin hợp lệ đã được ghi nhưng phản hồi bị mất. Gửi lại với cùng ID và nội dung trả bản ghi cũ.
- Nếu trang ẩn, tạm dừng polling và lấy thêm phần mới khi mở lại.

## Hậu điều kiện

Hai người thấy lịch sử theo thứ tự ổn định. Một thao tác gửi hợp lệ chỉ tạo một tin qua các lần retry.

Áp dụng [TREK-BR-009](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-009](fr.md).

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04)
