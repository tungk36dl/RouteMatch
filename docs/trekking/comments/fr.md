---
id: TREK-FR-007
kind: FR
module: TREK
feature: comments
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-007
---

# TREK-FR-007 — Đọc và đăng bình luận công khai

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-007 | Đọc trao đổi công khai gắn với bài và đặt câu hỏi bằng tài khoản đã đăng nhập. | Khách, thành viên | Must | [TREK-UC-007](uc.md) · [TREK-BR-007](br.md) | Kiểm thử theo [TREK-AC-007](ac.md) |

## Hành vi và dữ liệu

- Cung cấp danh sách bình luận công khai theo thứ tự thời gian tăng dần, trả ID, tác giả, body và thời điểm tạo.
- Cho phép thành viên gửi bình luận hợp lệ. Áp quyền và ràng buộc trạng thái tại API. Hiển thị nội dung là văn bản.

## Giao diện và hợp đồng nguồn

Trang `/treks/[id]`. Hợp đồng nguồn dùng `GET` và `POST` trên tài nguyên bình luận của một bài. Hình dạng phản hồi theo chuẩn repo đích.

## Mốc nguồn và phê duyệt

Mốc M3. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06)
