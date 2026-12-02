---
id: TREK-BR-002
kind: BR
module: TREK
feature: post-discovery
version: 0.1.0
status: draft
---

# TREK-BR-002 — Xem bài công khai và bài của tôi

## Mục đích

Đọc bài và hành trình công khai, lọc theo loại bài và tìm lại các bài do mình đăng.

## Quy tắc nghiệp vụ

1. Danh sách công khai gồm bài `open` còn trong hạn. Bài `fixed` hết hạn nếu ngày hiện tại theo múi giờ trekking đã qua `endDate`. Múi giờ mặc định theo nguồn là `Asia/Ho_Chi_Minh`.
2. Bài `closed` rời khỏi danh sách công khai, giữ trang chi tiết công khai với trạng thái đã đóng. Bài `open` đã qua `endDate` cũng giữ chi tiết công khai cùng trạng thái `open`.
3. Danh sách bài của tôi lấy tác giả từ phiên, bao gồm bài đang mở, đã đóng và đã qua ngày của chính người gọi.
4. Danh sách công khai xếp theo ngày hiện tại của Trekking. Nhóm `fixed` có `startDate` hôm nay hoặc sau hôm nay đứng trước, sắp `startDate` tăng dần. Nhóm `fixed` đã khởi hành và còn trong hạn đứng tiếp, sắp `startDate` giảm dần. Nhóm `flexible` đứng cuối. Khi hòa ngày trong một nhóm hoặc trong nhóm linh hoạt, sắp thời điểm đăng giảm dần rồi ID giảm dần. Bài của tôi sắp thời điểm đăng giảm dần rồi ID giảm dần.

## Nguồn đối chiếu

- Người dùng và hành trình chính, Màn hình. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Quy tắc đầu vào, múi giờ trekking. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- GET /treks, GET /treks/{id}, GET /me/treks. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q05](../decisions.md#trek-q05) · [TREK-Q10](../decisions.md#trek-q10) · [TREK-Q11](../decisions.md#trek-q11) · [TREK-Q12](../decisions.md#trek-q12)
