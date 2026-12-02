---
id: TREK-UC-005
kind: UC
module: TREK
feature: match-query
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-005
---

# TREK-UC-005 — Nhập tuyến và lọc ứng viên ghép

## Tác nhân và mục tiêu

**Tác nhân** Khách, thành viên.

Tìm bài phù hợp theo tuyến, lịch và loại bài bằng dữ liệu nhập tay hoặc từ một bài mình đã đăng.

## Tiền điều kiện

Có lịch hợp lệ và 2–30 điểm theo thứ tự. Nạp bài của tôi cần phiên.

## Luồng chính

1. Người tìm vào `/matches`, nhập tuyến và lịch hoặc nạp từ một bài của mình. Người tìm có thể chọn loại ứng viên.
2. Hệ thống kiểm tra đầu vào và tạo tập ứng viên theo trạng thái, ngày, loại và tác giả.
3. Hệ thống kiểm tra các cặp điểm và chuyển các bài thỏa điều kiện cho bước xếp hạng.

## Luồng thay thế và ngoại lệ

- Truy vấn sai định dạng hoặc số điểm ngoài giới hạn bị từ chối.
- Tập ứng viên rỗng cho kết quả rỗng.

## Hậu điều kiện

Tập ứng viên chỉ gồm bài đủ điều kiện nghiệp vụ và có điểm tương ứng. Việc phân trang diễn ra sau khi tính và xếp hạng kết quả.

Áp dụng [TREK-BR-005](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-005](fr.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
