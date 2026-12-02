---
id: TREK-UC-002
kind: UC
module: TREK
feature: post-discovery
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-002
---

# TREK-UC-002 — Xem bài công khai và bài của tôi

## Tác nhân và mục tiêu

**Tác nhân** Khách, thành viên, chủ bài.

Đọc bài và hành trình công khai, lọc theo loại bài và tìm lại các bài do mình đăng.

## Tiền điều kiện

Xem danh sách công khai không cần phiên. Xem bài của tôi cần đăng nhập.

## Luồng chính

1. Người xem mở `/treks`, có thể chọn một trong hai loại bài.
2. Hệ thống trả các bài công khai thỏa điều kiện. Người xem chọn bài để đọc lịch, bài viết và các điểm theo thứ tự.
3. Chủ bài mở `/me/treks` để xem lại bài của mình.

## Luồng thay thế và ngoại lệ

- Không có bài phù hợp thì trả danh sách rỗng.
- ID bài không tồn tại trả 404 theo hợp đồng nguồn.
- Bài đóng vẫn có thể được đọc bằng URL chi tiết.

## Hậu điều kiện

Người xem chỉ nhận dữ liệu theo phạm vi của từng danh sách và không mất khả năng đọc chi tiết một bài đã đóng.

Áp dụng [TREK-BR-002](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-002](fr.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q05](../decisions.md#trek-q05) · [TREK-Q10](../decisions.md#trek-q10) · [TREK-Q11](../decisions.md#trek-q11) · [TREK-Q12](../decisions.md#trek-q12)
