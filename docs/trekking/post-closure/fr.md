---
id: TREK-FR-004
kind: FR
module: TREK
feature: post-closure
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-004
---

# TREK-FR-004 — Đóng bài và duy trì lịch sử

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-004 | Dừng tìm thêm bạn cho một bài và giữ lại chi tiết, bình luận và lịch sử hội thoại còn truy cập được. | Chủ bài, người đã tham gia hội thoại | Must | [TREK-UC-004](uc.md) · [TREK-BR-004](br.md) | Kiểm thử theo [TREK-AC-004](ac.md) |

## Hành vi và dữ liệu

- Cho phép chủ bài chuyển trạng thái một bài đang mở thành đã đóng với kiểm tra phiên bản.
- Phản ánh trạng thái đã đóng trên các luồng đọc, sửa, ghép, bình luận và hội thoại. Cho phép người tham gia tiếp tục hội thoại từng mở.

## Giao diện và hợp đồng nguồn

API nguồn `POST /treks/{id}/close`. Đối chiếu [bình luận](../comments/br.md), [hội thoại](../conversations/br.md) và [tin nhắn](../messages/br.md).

## Mốc nguồn và phê duyệt

Mốc M1. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04) · [TREK-Q06](../decisions.md#trek-q06)
