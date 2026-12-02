---
id: TREK-FR-005
kind: FR
module: TREK
feature: match-query
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-005
---

# TREK-FR-005 — Nhập tuyến và lọc ứng viên ghép

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-005 | Tìm bài phù hợp theo tuyến, lịch và loại bài bằng dữ liệu nhập tay hoặc từ một bài mình đã đăng. | Khách, thành viên | Must | [TREK-UC-005](uc.md) · [TREK-BR-005](br.md) | Kiểm thử theo [TREK-AC-005](ac.md) |

## Hành vi và dữ liệu

- Cung cấp form nhập trực tiếp cho khách và thành viên, cùng chức năng nạp tuyến từ bài của tôi cho thành viên.
- Lọc trên toàn tập bài đủ quyền truy cập theo quy tắc trạng thái, ngày, loại và tự loại bài của chính mình.
- Tính nhãn lịch linh hoạt theo cả hai phía và chuyển tập ứng viên hoàn chỉnh cho bước tính và phân trang.

## Giao diện và hợp đồng nguồn

Màn hình `/matches`. Hợp đồng nguồn nhận `schedule`, `routePoints`, `kind` tùy chọn và thông tin phân trang. Áp dụng JWT khi khách đã có phiên và hợp đồng API đích theo [phạm vi Trekking](../README.md).

## Mốc nguồn và phê duyệt

Mốc M2. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
