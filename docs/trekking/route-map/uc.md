---
id: TREK-UC-010
kind: UC
module: TREK
feature: route-map
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-010
---

# TREK-UC-010 — Nhập điểm thủ công và hiển thị bản đồ

## Tác nhân và mục tiêu

**Tác nhân** Người đăng, người xem tuyến.

Nhập và hiển thị hành trình trong trường hợp có hoặc thiếu bản đồ, giữ dữ liệu điểm dùng được cho tìm tuyến.

## Tiền điều kiện

Người đăng đang nhập tuyến, hoặc người xem đã mở chi tiết. Tính năng bản đồ và Places cần cấu hình tương ứng.

## Luồng chính

1. Người đăng nhập nhãn và dữ liệu điểm theo quy tắc tuyến.
2. Khi bản đồ khả dụng, người đăng có thể ghim hoặc chọn kết quả Places nếu đã cấu hình.
3. Form giữ thứ tự và lưu dữ liệu điểm bằng nguồn phù hợp. Người xem đọc danh sách và thấy đường minh họa nếu đủ tọa độ.

## Luồng thay thế và ngoại lệ

- Thiếu key hoặc Maps lỗi thì vẫn nhập thủ công bằng nhãn cùng cặp tọa độ.
- Điểm chỉ có Place ID vẫn hiển thị tên. Quy tắc ghép sang ghim chỉ có tọa độ xem [ghép tuyến](../match-results/br.md).

## Hậu điều kiện

Các điểm có thứ tự và nguồn dữ liệu rõ ràng. Việc thêm bản đồ không cản trở thao tác nhập điểm thủ công.

Áp dụng [TREK-BR-010](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-010](fr.md).

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03)
