---
id: TREK-BR-004
kind: BR
module: TREK
feature: post-closure
version: 0.1.0
status: draft
---

# TREK-BR-004 — Đóng bài và duy trì lịch sử

## Mục đích

Dừng tìm thêm bạn cho một bài và giữ lại chi tiết, bình luận và lịch sử hội thoại còn truy cập được.

## Quy tắc nghiệp vụ

1. Bài đang mở chuyển sang `closed` theo yêu cầu của chủ bài có phiên bản. Bài đã đóng ở chế độ chỉ đọc. Yêu cầu đóng lại từ chủ bài với dữ liệu hợp lệ được xử lý thành công và giữ trạng thái `closed`.
2. Bài đã đóng vắng mặt trong danh sách công khai và kết quả ghép, còn ở chi tiết công khai và bài của tôi của chủ bài.
3. Bài đã đóng vẫn cho đọc bình luận. Yêu cầu gửi bình luận mới bị từ chối do trạng thái bài. Chỉ truy cập được hội thoại đã tồn tại, và hai người trong hội thoại đã mở tiếp tục đọc, gửi tin.
4. Thứ tự xử lý khi một lần đóng cạnh tranh với thao tác tạo tương tác được hoãn khỏi đặc tả MVP theo [TREK-Q06](../decisions.md#trek-q06).

## Nguồn đối chiếu

- Người dùng và hành trình chính. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Giữ lịch sử khi đóng bài. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- API close, comments, conversation và messages. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04) · [TREK-Q06](../decisions.md#trek-q06)
