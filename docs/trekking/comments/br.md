---
id: TREK-BR-007
kind: BR
module: TREK
feature: comments
version: 0.1.0
status: draft
---

# TREK-BR-007 — Đọc và đăng bình luận công khai

## Mục đích

Đọc trao đổi công khai gắn với bài và đặt câu hỏi bằng tài khoản đã đăng nhập.

## Quy tắc nghiệp vụ

1. Khách đọc các bình luận của bài công khai. Bình luận được sắp theo thời điểm tạo tăng dần. Nguồn dữ liệu nêu chỉ mục `(PostId, CreatedAtUtc, Id)`.
2. Thành viên gửi nội dung `body` bắt buộc, tối đa 1.000 ký tự. Tác giả lấy từ phiên. Nội dung được hiển thị dưới dạng văn bản thuần.
3. Bài đã đóng từ chối bình luận mới do trạng thái bài và giữ bình luận đã có. Bài `open` đã qua ngày vẫn tiếp nhận bình luận nếu người gọi và nội dung đủ điều kiện.

## Nguồn đối chiếu

- Người dùng và hành trình chính, chi tiết bài. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Comments, render văn bản thuần và giới hạn tần suất. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- GET và POST /treks/{id}/comments. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)

## Quyết định liên quan

[TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06)
