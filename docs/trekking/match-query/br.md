---
id: TREK-BR-005
kind: BR
module: TREK
feature: match-query
version: 0.1.0
status: draft
---

# TREK-BR-005 — Nhập tuyến và lọc ứng viên ghép

## Mục đích

Tìm bài phù hợp theo tuyến, lịch và loại bài bằng dữ liệu nhập tay hoặc từ một bài mình đã đăng.

## Quy tắc nghiệp vụ

1. Khách có thể tìm bằng tuyến và lịch nhập trực tiếp. Thành viên có thêm cách nạp hành trình từ bài của mình. Điều kiện đầu vào về lịch và số điểm áp dụng giống quy tắc tuyến bài.
2. Hệ thống loại bài đã đóng, bài `fixed` qua `endDate` theo ngày trekking và bài do chính người gọi đã đăng khi có phiên. Nếu gửi `kind`, chỉ xét đúng loại được yêu cầu.
3. Hai khoảng `fixed` giao nhau nếu ngày bắt đầu mỗi bên không sau ngày kết thúc của bên kia. Hai mút đều được tính. Nếu ít nhất một bên `flexible`, cho xét ghép và gắn `scheduleFlexible = true` trên kết quả phù hợp.
4. Chỉ đưa vào tập kết quả khi có ít nhất một cặp điểm tương ứng. Lọc sơ bộ phải giữ mọi ứng viên hợp lệ và phép kiểm tương ứng cuối cùng theo quy tắc [kết quả ghép](../match-results/br.md).

## Nguồn đối chiếu

- Người dùng và hành trình chính, /matches. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Quy tắc đầu vào và lọc ứng viên. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- POST /treks/matches. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M2. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
