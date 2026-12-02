---
id: TREK-BR-010
kind: BR
module: TREK
feature: route-map
version: 0.1.0
status: draft
---

# TREK-BR-010 — Nhập điểm thủ công và hiển thị bản đồ

## Mục đích

Nhập và hiển thị hành trình trong trường hợp có hoặc thiếu bản đồ, giữ dữ liệu điểm dùng được cho tìm tuyến.

## Quy tắc nghiệp vụ

1. Luồng thủ công có sẵn trước bản đồ. Khi thiếu cấu hình hoặc API bản đồ lỗi, form nhập điểm thủ công vẫn hoạt động. Mỗi điểm thủ công cần cả hai tọa độ hợp lệ khi chưa có Place ID.
2. Có cấu hình thì hỗ trợ ghim thủ công, hiển thị bản đồ và tìm điểm bằng Places. Lưu Place ID, tên do người dùng nhập và cặp tọa độ do người dùng chọn khi ghim. Theo mặc định của nguồn, tọa độ hoặc nội dung lấy từ Places không được lưu bền vững.
3. Khi đủ tọa độ, nối các điểm theo thứ tự để minh họa. Nếu hiển thị khoảng cách Haversine, ghi rõ là khoảng cách đường chim bay. Tính chiều dài và phần trùng thực tế của đường mòn nằm ngoài MVP.

## Nguồn đối chiếu

- Màn hình form và chi tiết, nghiệm thu khi Maps lỗi. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Schema RoutePoints và cấu hình Maps. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- Google Maps và điểm tương ứng. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- M1 tuyến thủ công, M4 ghim và Places. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03)
