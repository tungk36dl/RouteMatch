---
id: TREK-AC-005
kind: AC
module: TREK
feature: match-query
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-005
---

# TREK-AC-005 — Nhập tuyến và lọc ứng viên ghép

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-005 | [TREK-FR-005](fr.md) | [TREK-UC-005](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Khách tìm và thành viên nạp tuyến

- **Given** Có bài công khai phù hợp và A có bài với cùng tuyến.
- **When** Khách tìm tuyến đó, sau đó A đăng nhập và nạp tuyến từ bài mình để tìm.
- **Then** Khách tìm được bằng dữ liệu nhập trực tiếp, còn kết quả của A không có bài do A đăng.

### 2. Lọc theo trạng thái ngày và loại

- **Given** Có bài khớp điểm nhưng khác loại, đã đóng, và `fixed` vừa hết hạn theo ngày địa phương.
- **When** Gửi từng truy vấn có hoặc không có lọc `kind`.
- **Then** Bài đóng và qua ngày vắng mặt, bài loại khác chỉ vắng khi chọn bộ lọc tương ứng.

### 3. Khoảng ngày giao nhau hoặc chạm mút

- **Given** Hai bài có điểm tương ứng, một bài bắt đầu đúng ngày kết thúc truy vấn, bài kia bắt đầu sau ngày đó.
- **When** Tìm theo khoảng `fixed`.
- **Then** Bài chạm mút xuất hiện với `scheduleFlexible = false`, bài không giao ngày bị loại.

### 4. Lịch linh hoạt ở từng phía

- **Given** Có điểm tương ứng và lần lượt dùng truy vấn flexible, bài flexible, cả hai flexible.
- **When** Tìm theo mỗi tổ hợp.
- **Then** Kết quả hợp lệ xuất hiện và `scheduleFlexible = true` cho mỗi tổ hợp.

### 5. Không có điểm khớp hoặc truy vấn sai

- **Given** Bài qua các bộ lọc nhưng không có điểm tương ứng và có một truy vấn chỉ gồm một điểm.
- **When** Gửi truy vấn hợp lệ rồi gửi truy vấn một điểm.
- **Then** Truy vấn hợp lệ cho tập rỗng, truy vấn một điểm bị từ chối.

### 6. Điểm truy vấn thiếu định danh

- **Given** Hai truy vấn có cùng lịch hợp lệ, một tuyến có điểm chỉ mang tên, tuyến kia có tọa độ đầy đủ hoặc Place ID cho từng điểm.
- **When** Gửi lần lượt hai truy vấn.
- **Then** Truy vấn có điểm chỉ mang tên bị từ chối, truy vấn đủ dữ liệu được xử lý.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
