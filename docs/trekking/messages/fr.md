---
id: TREK-FR-009
kind: FR
module: TREK
feature: messages
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-009
---

# TREK-FR-009 — Đọc và gửi tin nhắn riêng

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-009 | Trao đổi riêng, tải tin cũ hoặc mới và gửi lại an toàn khi gặp lỗi mạng. | Chủ bài và người liên hệ đã vào hội thoại | Must | [TREK-UC-009](uc.md) · [TREK-BR-009](br.md) | Kiểm thử theo [TREK-AC-009](ac.md) |

## Hành vi và dữ liệu

- Đọc tin theo cursor opaque. Hỗ trợ `limit` và tối đa một hướng `before` hoặc `after`. Trả `items`, `nextBefore`, `nextAfter`, mỗi item có ID, sender ID, client message ID, body và thời điểm tạo.
- Cho phép gửi, retry và xử lý xung đột đúng khóa nghiệp vụ. Phản ánh thời điểm tin mới nhất trong inbox.
- Khi hội thoại đang mở và trang hiển thị, lấy tin mới khoảng 5 giây một lần theo nguồn. Dừng khi trang ẩn và lấy phần mới khi mở lại.

## Giao diện và hợp đồng nguồn

`/inbox/[id]`. API nguồn `GET /conversations/{id}/messages`, `POST /conversations/{id}/messages`.

## Mốc nguồn và phê duyệt

Mốc M3. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04)
