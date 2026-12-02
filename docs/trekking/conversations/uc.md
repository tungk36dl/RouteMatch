---
id: TREK-UC-008
kind: UC
module: TREK
feature: conversations
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-008
---

# TREK-UC-008 — Mở hội thoại riêng và xem inbox

## Tác nhân và mục tiêu

**Tác nhân** Thành viên khác chủ bài, chủ bài.

Bắt đầu trao đổi riêng từ bài và tìm lại các hội thoại mình tham gia.

## Tiền điều kiện

Thành viên có phiên. Khi mở từ bài, bài tồn tại và người gọi khác chủ bài.

## Luồng chính

1. Người đọc chọn nhắn tin từ trang chi tiết.
2. Hệ thống kiểm tra danh tính, trạng thái bài và tìm theo khóa bài + người liên hệ.
3. Hệ thống mở hội thoại mới nếu đủ điều kiện hoặc trả hội thoại đã có.
4. Hai người thấy hội thoại trong inbox riêng của mình.

## Luồng thay thế và ngoại lệ

- Chủ bài tự mở hội thoại từ bài của mình bị từ chối.
- Bài đóng và chưa có hội thoại với người gọi thì không tạo mới.
- Yêu cầu mở đồng thời của cùng một người được quy về một hội thoại.

## Hậu điều kiện

Có tối đa một hội thoại cho mỗi bài và mỗi người liên hệ. Người ngoài không được thấy hội thoại trong inbox.

Áp dụng [TREK-BR-008](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-008](fr.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06) · [TREK-Q08](../decisions.md#trek-q08)
