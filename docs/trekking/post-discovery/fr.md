---
id: TREK-FR-002
kind: FR
module: TREK
feature: post-discovery
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-002
---

# TREK-FR-002 — Xem bài công khai và bài của tôi

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-002 | Đọc bài và hành trình công khai, lọc theo loại bài và tìm lại các bài do mình đăng. | Khách, thành viên, chủ bài | Must | [TREK-UC-002](uc.md) · [TREK-BR-002](br.md) | Kiểm thử theo [TREK-AC-002](ac.md) |

## Hành vi và dữ liệu

- Cung cấp danh sách công khai có lọc `kind` tùy chọn, trang chi tiết công khai và danh sách bài của tôi.
- Xếp hạng theo thứ tự nghiệp vụ trước khi phân trang. Danh sách dùng kiểu phân trang theo chuẩn `PagedResult<T>` của repo đích. Xem [quy ước API đích](../../../PROJECT_RULES.md#9-api-endpoint-conventions).
- Tóm tắt gồm ID, loại, tiêu đề, lịch, trạng thái, tác giả công khai và thời điểm đăng. Chi tiết thêm mô tả, điểm theo thứ tự, phương tiện, số chỗ, chia chi phí, thời điểm cập nhật và phiên bản.

## Giao diện và hợp đồng nguồn

`/treks`, `/treks/[id]`, `/me/treks`. API nguồn `GET /treks`, `GET /treks/{id}`, `GET /me/treks`.

## Mốc nguồn và phê duyệt

Mốc M1. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q05](../decisions.md#trek-q05) · [TREK-Q10](../decisions.md#trek-q10) · [TREK-Q11](../decisions.md#trek-q11) · [TREK-Q12](../decisions.md#trek-q12)
