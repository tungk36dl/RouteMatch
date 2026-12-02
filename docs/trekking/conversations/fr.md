---
id: TREK-FR-008
kind: FR
module: TREK
feature: conversations
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-008
---

# TREK-FR-008 — Mở hội thoại riêng và xem inbox

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-008 | Bắt đầu trao đổi riêng từ bài và tìm lại các hội thoại mình tham gia. | Thành viên khác chủ bài, chủ bài | Must | [TREK-UC-008](uc.md) · [TREK-BR-008](br.md) | Kiểm thử theo [TREK-AC-008](ac.md) |

## Hành vi và dữ liệu

- Cung cấp thao tác nhắn tin từ bài cho người có quyền mở. Phản hồi phân biệt tạo mới với lấy lại hội thoại đã có, tương ứng 201 và 200 trong cả hợp đồng nguồn và quy ước tạo/đọc của repo đích.
- Cung cấp inbox riêng với ID, ID bài, tiêu đề bài, người còn lại và thời điểm tin nhắn cuối. Hỗ trợ sắp theo hoạt động như nguồn.
- Khi đụng khóa duy nhất do đồng thời, lấy lại hội thoại đã được ghi theo khóa nghiệp vụ.

## Giao diện và hợp đồng nguồn

`/treks/[id]`, `/inbox`, `/inbox/[id]`. API nguồn `POST /treks/{id}/conversation`, `GET /conversations`.

## Mốc nguồn và phê duyệt

Mốc M3. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06) · [TREK-Q08](../decisions.md#trek-q08)
