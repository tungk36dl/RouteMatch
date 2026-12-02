---
id: TREK-AC-002
kind: AC
module: TREK
feature: post-discovery
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-002
---

# TREK-AC-002 — Xem bài công khai và bài của tôi

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-002 | [TREK-FR-002](fr.md) | [TREK-UC-002](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Lọc bài công khai

- **Given** Có cả hai loại bài đang mở và có bài đã đóng.
- **When** Khách lọc một loại ở danh sách công khai.
- **Then** Chỉ trả bài đang mở thuộc loại yêu cầu, trong hạn nếu có lịch cố định.

### 2. So sánh theo ngày địa phương

- **Given** Cố định ngày hiện tại tại múi giờ trekking, bài A hết hạn hôm qua, bài B kết thúc hôm nay và bài C linh hoạt.
- **When** Khách tải danh sách công khai.
- **Then** A bị loại, B và C xuất hiện nếu đều đang mở và thỏa bộ lọc.

### 3. Đọc bài đã đóng

- **Given** Bài công khai đã được đóng.
- **When** Khách dùng URL chi tiết.
- **Then** Trang vẫn hiển thị chi tiết và trạng thái đã đóng, cùng bài không còn trong danh sách.

### 4. Cô lập bài của tôi

- **Given** A có bài mở, đóng và đã qua ngày, B có một bài khác.
- **When** A và khách lần lượt truy cập danh sách bài của tôi.
- **Then** A nhận đúng các bài của A, khách bị yêu cầu đăng nhập.

### 5. Bài mở đã qua hạn

- **Given** Bài fixed còn `open` với `endDate` hôm qua theo múi giờ Trekking.
- **When** Khách mở chi tiết và chủ bài tải bài của tôi.
- **Then** Cả hai vẫn thấy bài với trạng thái đang mở, trong khi danh sách công khai không trả bài.

### 6. Ưu tiên nhóm và khóa xếp bài công khai

- **Given** Ngày Trekking là 02/12, có bài khởi hành 02/12 và 03/12, bài đang diễn ra khởi hành 01/12 và 28/11, các bài linh hoạt và các bài trùng khóa ngày hoặc thời điểm đăng.
- **When** Mở danh sách công khai qua nhiều trang.
- **Then** Nhóm ngày 02/12 rồi 03/12 đứng trước, tiếp theo nhóm ngày 01/12 rồi 28/11 và cuối cùng là bài linh hoạt. Các bài hòa ngày hoặc linh hoạt theo thời điểm đăng mới trước rồi ID giảm dần qua các trang.

### 7. Thứ tự bài của tôi

- **Given** Chủ bài có bài ở nhiều trạng thái và có hai bài cùng thời điểm đăng.
- **When** Mở danh sách bài của tôi qua nhiều trang.
- **Then** Xếp thời điểm đăng giảm dần rồi ID giảm dần, không ưu tiên nhóm lịch.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q05](../decisions.md#trek-q05) · [TREK-Q10](../decisions.md#trek-q10) · [TREK-Q11](../decisions.md#trek-q11) · [TREK-Q12](../decisions.md#trek-q12)
