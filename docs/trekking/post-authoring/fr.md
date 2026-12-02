---
id: TREK-FR-003
kind: FR
module: TREK
feature: post-authoring
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-003
---

# TREK-FR-003 — Tạo và sửa bài với hành trình có thứ tự

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-003 | Đăng nhu cầu tìm bạn đồng hành và cập nhật nội dung, lịch và các điểm của bài mình. | Thành viên, chủ bài | Must | [TREK-UC-003](uc.md) · [TREK-BR-003](br.md) | Kiểm thử theo [TREK-AC-003](ac.md) |

## Hành vi và dữ liệu

- Cung cấp form tạo và sửa với hai chế độ lịch, điều khiển thêm, xóa, đổi thứ tự điểm và thông tin tùy chọn.
- Kiểm tra dữ liệu ở máy chủ, gán `position` từ thứ tự mảng bắt đầu từ 0 và lưu cùng bài. Việc tạo thành công trả định danh bài để người dùng mở chi tiết.
- Kiểm tra quyền và phiên bản khi sửa. Trả chi tiết vừa cập nhật để người gọi nhận phiên bản mới. Hợp đồng nguồn biểu diễn `version` bằng base64.

## Giao diện và hợp đồng nguồn

`/treks/new`, `/treks/[id]/edit`. API nguồn `POST /treks`, `PUT /treks/{id}`. Xem [bản đồ và nhập điểm](../route-map/uc.md).

## Mốc nguồn và phê duyệt

Mốc M1. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
