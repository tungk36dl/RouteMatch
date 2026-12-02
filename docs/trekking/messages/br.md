---
id: TREK-BR-009
kind: BR
module: TREK
feature: messages
version: 0.1.0
status: draft
---

# TREK-BR-009 — Đọc và gửi tin nhắn riêng

## Mục đích

Trao đổi riêng, tải tin cũ hoặc mới và gửi lại an toàn khi gặp lỗi mạng.

## Quy tắc nghiệp vụ

1. Chỉ hai người tham gia hội thoại được đọc và gửi. Người thứ ba hoặc ID hội thoại không tồn tại nhận 404 để bảo vệ tính riêng tư. Quyền hội thoại đã mở tiếp tục sau khi đóng bài.
2. Tin có nội dung `body` bắt buộc, tối đa 2.000 ký tự, hiển thị dạng văn bản thuần. Người gửi lấy từ phiên. Dùng `clientMessageId` dạng Guid và giữ lại khi retry cùng thao tác gửi.
3. Khóa nghiệp vụ là hội thoại + người gửi + `clientMessageId`. Lần đầu tạo 201, retry cùng nội dung trả 200 với bản ghi hiện có, retry đổi nội dung là xung đột 409. Cùng ID từ người gửi khác hoặc hội thoại khác thuộc khóa khác.
4. Ghi tin và cập nhật `lastMessageAtUtc` trong một giao dịch. Khi gửi đồng thời, giá trị này giữ mốc lớn nhất. Trình tự tin dùng `(CreatedAtUtc, Id)`, trả theo thời gian tăng dần trong mỗi lần tải.

## Nguồn đối chiếu

- Hội thoại tiếp tục khi bài đóng. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Messages, transaction và LastMessageAtUtc. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- GET và POST /conversations/{id}/messages. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M3, polling và retry. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04)
