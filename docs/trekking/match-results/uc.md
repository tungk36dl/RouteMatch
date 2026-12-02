---
id: TREK-UC-006
kind: UC
module: TREK
feature: match-results
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-006
---

# TREK-UC-006 — Tính điểm ghép, phân loại và xếp hạng

## Tác nhân và mục tiêu

**Tác nhân** Khách, thành viên.

Hiểu bài phù hợp ở những điểm nào, đi cùng hay ngược chiều, và đọc kết quả theo thứ hạng ổn định.

## Tiền điều kiện

Đã lọc tập bài theo quy tắc [truy vấn ghép](../match-query/br.md).

## Luồng chính

1. Xác định các cặp điểm tương ứng giữa truy vấn và bài đang xét.
2. Tìm chuỗi tương ứng dài nhất theo từng chiều và truy vết cặp điểm đã chọn.
3. Chọn một nhóm và gắn số điểm. Xếp hạng toàn bộ bài rồi cắt trang.
4. Hiển thị nhóm, lịch, nhãn linh hoạt nếu có, số điểm và các điểm chung theo thứ tự tuyến tìm.

## Luồng thay thế và ngoại lệ

- Không có cặp tương ứng thì loại bài.
- Hai hướng hòa ở ít nhất hai điểm thì giữ cùng chiều.

## Hậu điều kiện

Mỗi bài đủ điều kiện có một kết quả với nhóm, số điểm, thông tin lịch và cặp điểm nhất quán với thứ hạng.

Áp dụng [TREK-BR-006](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-006](fr.md).

## Quyết định liên quan

[TREK-Q07](../decisions.md#trek-q07) · [TREK-Q09](../decisions.md#trek-q09)
