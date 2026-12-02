---
id: TREK-AC-010
kind: AC
module: TREK
feature: route-map
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-010
---

# TREK-AC-010 — Nhập điểm thủ công và hiển thị bản đồ

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-010 | [TREK-FR-010](fr.md) | [TREK-UC-010](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Nhập tay khi Maps không khả dụng

- **Given** Môi trường không có key, hoặc giả lập adapter Maps lỗi.
- **When** Người dùng hoàn thành tuyến bằng điểm có nhãn và tọa độ nhập tay.
- **Then** Form vẫn gửi được bài hợp lệ và sau tải lại tuyến giữ thứ tự.

### 2. Ghim và xem đường minh họa

- **Given** Bản đồ khả dụng và các điểm có tọa độ do người dùng chọn.
- **When** Ghim hai điểm hoặc nhiều hơn rồi mở lại chi tiết.
- **Then** Tọa độ ghim và thứ tự được giữ, đường minh họa nối theo thứ tự, nếu có số khoảng cách thì hiển thị đường chim bay.

### 3. Places và dữ liệu lưu

- **Given** Places được cấu hình và trả Place ID, tên và tọa độ của nhà cung cấp.
- **When** Người dùng dùng kết quả Places với tên họ nhập và lưu mà chưa tự chọn tọa độ.
- **Then** Bản ghi giữ Place ID và tên người dùng, không mang tọa độ hoặc nội dung Places vào lưu bền vững theo mặc định nguồn.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03)
