---
id: TREK-BR-006
kind: BR
module: TREK
feature: match-results
version: 0.1.0
status: draft
---

# TREK-BR-006 — Tính điểm ghép, phân loại và xếp hạng

## Mục đích

Hiểu bài phù hợp ở những điểm nào, đi cùng hay ngược chiều, và đọc kết quả theo thứ hạng ổn định.

## Quy tắc nghiệp vụ

1. Hai điểm tương ứng nếu cùng `googlePlaceId`, hoặc cả hai có tọa độ trực tiếp và Haversine ≤ 100 m theo cấu hình mặc định nguồn. Tên để hiển thị. Một điểm chỉ có Place ID cần ID giống phía kia hoặc bổ sung tọa độ nhập trực tiếp để ghép với ghim chỉ có tọa độ.
2. Ghép chuỗi cặp theo thứ tự. Chạy với tuyến bài chiều gốc và chiều đảo. Mỗi vị trí chỉ xuất hiện một lần trong chuỗi kết quả. Cùng một địa điểm ở hai vị trí khác nhau vẫn được tính ở cả hai vị trí nếu có hai vị trí tương ứng trên tuyến kia. Với một hướng, khi truy vết hòa, ưu tiên lấy cặp khớp đạt điểm tối ưu, tiếp theo ưu tiên bỏ điểm bên tuyến bài.
3. Nếu điểm cùng chiều ≥ 2 và ≥ ngược chiều, chọn `sameDirection`. Nếu điểm ngược chiều ≥ 2 và lớn hơn cùng chiều, chọn `oppositeDirection`. Điểm tốt nhất bằng 1 cho `singlePoint`. Chọn cặp có `queryPosition` nhỏ nhất, nếu hòa chọn `postPosition` gốc nhỏ nhất. Điểm tốt nhất bằng 0 thì loại.
4. Ưu tiên nhóm theo thứ tự `sameDirection`, `oppositeDirection`, `singlePoint`. Trong mỗi nhóm, sắp số điểm giảm dần, ưu tiên hai bên fixed giao nhau, rồi thời điểm đăng giảm dần và ID giảm dần để ổn định. Phân trang sau khi có thứ hạng của toàn bộ kết quả.

## Bảng quyết định

| Tuyến tìm | Tuyến bài | Kết quả kỳ vọng khi đủ điều kiện lịch |
| --- | --- | --- |
| A B C D | X B C Y | `sameDirection`, 2 cặp theo thứ tự B, C |
| A B C D | X C B Y | `oppositeDirection`, 2 cặp theo thứ tự B, C trên truy vấn |
| A B C D | X C Y | `singlePoint`, 1 cặp C |
| A B A | X A Y | `singlePoint`, 1 cặp A, lấy A ở đầu truy vấn |
| A B A | A X A | `sameDirection`, 2 cặp A tại hai vị trí khác nhau |
| X A Y | A B A | `singlePoint`, lấy A đứng trước trên bài |
| A B C | A C B | `sameDirection`, 2 cặp do hòa |
| A B | X Y | Loại khi mọi cặp đều không tương ứng |

## Nguồn đối chiếu

- Quy tắc đầu vào, Thuật toán và các ví dụ chuẩn. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- Item trả về khi tìm hành trình. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M2. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q07](../decisions.md#trek-q07) · [TREK-Q09](../decisions.md#trek-q09)
