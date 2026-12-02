---
id: TREK-FR-010
kind: FR
module: TREK
feature: route-map
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-010
---

# TREK-FR-010 — Nhập điểm thủ công và hiển thị bản đồ

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-010 | Nhập và hiển thị hành trình trong trường hợp có hoặc thiếu bản đồ, giữ dữ liệu điểm dùng được cho tìm tuyến. | Người đăng, người xem tuyến | Must | [TREK-UC-010](uc.md) · [TREK-BR-010](br.md) | Kiểm thử theo [TREK-AC-010](ac.md) |

## Hành vi và dữ liệu

- Hỗ trợ nhập tay từ M1. Ở M4, hỗ trợ bản đồ trên form và chi tiết, ghim thủ công và Places theo cấu hình nguồn.
- Hiển thị đường nối minh họa theo thứ tự nếu đủ tọa độ. Giữ dữ liệu Places ngoài bản ghi bền vững theo chính sách thiết kế trong nguồn và giữ form thủ công khi Maps không trả kết quả hoặc bị lỗi.

## Giao diện và hợp đồng nguồn

Form tạo/sửa và chi tiết bài. Xem [tạo và sửa bài](../post-authoring/fr.md), [ghép tuyến](../match-results/br.md).

## Mốc nguồn và phê duyệt

Mốc M1, M4. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03)
