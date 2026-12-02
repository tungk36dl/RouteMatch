---
id: TREK-BR-003
kind: BR
module: TREK
feature: post-authoring
version: 0.1.0
status: draft
---

# TREK-BR-003 — Tạo và sửa bài với hành trình có thứ tự

## Mục đích

Đăng nhu cầu tìm bạn đồng hành và cập nhật nội dung, lịch và các điểm của bài mình.

## Quy tắc nghiệp vụ

1. Mỗi bài thuộc đúng một loại `groupSeekingMembers` hoặc `soloSeekingGroup`. Cùng một tài khoản có thể đăng cả hai loại.
2. Tiêu đề và mô tả bắt buộc, trim rồi kiểm tra giới hạn 120 và 4.000 ký tự. Ghi chú phương tiện và chi phí tùy chọn, tối đa 500 ký tự mỗi trường. `availableSeats` là số nguyên không âm hoặc null, mang tính thông tin của người đăng.
3. Lịch `fixed` có đủ hai ngày theo `yyyy-MM-dd`, `startDate` ≤ `endDate`. Chuyến trong ngày dùng hai ngày bằng nhau. Lịch `flexible` có hai ngày null.
4. Mỗi hành trình có 2–30 điểm theo thứ tự. Nhãn tối đa 120 ký tự. Mỗi điểm phải có cặp tọa độ trực tiếp hợp lệ hoặc `googlePlaceId`. Hai thành phần tọa độ cùng có hoặc cùng vắng. Tên đơn thuần không đủ. Áp dụng cả khi nhập tay do Maps lỗi.
5. Chỉ chủ bài sửa bài của mình. Bài đã đóng ở chế độ chỉ đọc. Sửa gửi `version` đã đọc, phiên bản cũ trả 409 khi có xung đột. Toàn bộ bài và danh sách điểm cùng được ghi hoặc cùng giữ nguyên kể cả khi chỉ đổi tuyến.

## Nguồn đối chiếu

- Người dùng và hành trình chính, Màn hình. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Schema logic, transaction và RowVersion. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- Quy tắc đầu vào. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- POST /treks, PUT /treks/{id}, body mẫu. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M1. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
