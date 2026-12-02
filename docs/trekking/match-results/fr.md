---
id: TREK-FR-006
kind: FR
module: TREK
feature: match-results
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-006
---

# TREK-FR-006 — Tính điểm ghép, phân loại và xếp hạng

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-006 | Hiểu bài phù hợp ở những điểm nào, đi cùng hay ngược chiều, và đọc kết quả theo thứ hạng ổn định. | Khách, thành viên | Must | [TREK-UC-006](uc.md) · [TREK-BR-006](br.md) | Kiểm thử theo [TREK-AC-006](ac.md) |

## Hành vi và dữ liệu

- Tính chuỗi ghép dài nhất cho cả hai chiều. Tài liệu nguồn dùng quy hoạch động O(n × m) mỗi ứng viên và truy vết theo thứ tự ưu tiên đã mô tả cho chuỗi dài từ hai cặp. Với `singlePoint`, áp dụng thứ tự ưu tiên riêng đã chốt.
- Trả tóm tắt bài, `matchType`, `matchedPointCount`, `scheduleFlexible`, và `matchedPoints` gồm `queryPosition`, `postPosition`, `postLabel` theo thứ tự tuyến tìm. `postPosition` là vị trí theo thứ tự gốc của bài, kể cả khi ghép ngược.
- Xếp hạng toàn bộ tập trước phân trang và tính `totalCount` từ tập đã lọc. Hiển thị nhãn Cùng chiều, Ngược chiều, Gặp tại điểm.

## Giao diện và hợp đồng nguồn

API nguồn `POST /treks/matches`. Giao diện `/matches`. Đối chiếu [truy vấn ghép](../match-query/fr.md).

## Mốc nguồn và phê duyệt

Mốc M2. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q07](../decisions.md#trek-q07) · [TREK-Q09](../decisions.md#trek-q09)
