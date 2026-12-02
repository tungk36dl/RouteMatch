---
id: TREK-UC-004
kind: UC
module: TREK
feature: post-closure
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-004
---

# TREK-UC-004 — Đóng bài và duy trì lịch sử

## Tác nhân và mục tiêu

**Tác nhân** Chủ bài, người đã tham gia hội thoại.

Dừng tìm thêm bạn cho một bài và giữ lại chi tiết, bình luận và lịch sử hội thoại còn truy cập được.

## Tiền điều kiện

Người gọi là chủ bài, có phiên hợp lệ và gửi `version` đã đọc.

## Luồng chính

1. Chủ bài yêu cầu đóng bài.
2. Hệ thống kiểm tra chủ sở hữu và phiên bản phù hợp của bài đang mở.
3. Hệ thống ghi `closed` và áp dụng trạng thái mới cho danh sách, kết quả ghép và thao tác tương tác.

## Luồng thay thế và ngoại lệ

- Người khác chủ bài không được đóng. Yêu cầu dùng phiên bản cũ trên bài còn mở gây xung đột theo hợp đồng nguồn.
- Nếu bài đã đóng, yêu cầu đóng lại từ chủ bài vẫn thành công.

## Hậu điều kiện

Bài đã đóng giữ được chi tiết công khai và lịch sử đã phát sinh, còn các kênh khám phá ngừng giới thiệu bài.

Áp dụng [TREK-BR-004](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-004](fr.md).

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04) · [TREK-Q06](../decisions.md#trek-q06)
