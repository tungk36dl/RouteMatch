---
id: TREK-BR-008
kind: BR
module: TREK
feature: conversations
version: 0.1.0
status: draft
---

# TREK-BR-008 — Mở hội thoại riêng và xem inbox

## Mục đích

Bắt đầu trao đổi riêng từ bài và tìm lại các hội thoại mình tham gia.

## Quy tắc nghiệp vụ

1. Hội thoại gắn với bài, cố định hai thành viên là chủ bài và người liên hệ. Người liên hệ phải khác chủ bài. Mỗi cặp bài và người liên hệ chỉ có một hội thoại, kể cả khi nhiều yêu cầu mở đến đồng thời.
2. Trên bài mở, kể cả đã qua ngày, lần đầu tạo mới và các lần sau trả hội thoại đã có. Bài đóng chỉ cho lấy hội thoại đã có với người gọi phù hợp, không tạo mới.
3. Inbox của một người chỉ có hội thoại họ tham gia. Sắp giảm dần theo thời điểm tin cuối, dùng thời điểm tạo với hội thoại chưa có tin. Nếu hòa, sử dụng ID để giữ thứ tự ổn định.

## Nguồn đối chiếu

- Người dùng và hành trình chính, /inbox. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Conversations và unique conflict. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- POST /treks/{id}/conversation và GET /conversations. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M3. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06) · [TREK-Q08](../decisions.md#trek-q08)
