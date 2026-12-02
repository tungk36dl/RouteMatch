---
id: TREK-UC-003
kind: UC
module: TREK
feature: post-authoring
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-BR-003
---

# TREK-UC-003 — Tạo và sửa bài với hành trình có thứ tự

## Tác nhân và mục tiêu

**Tác nhân** Thành viên, chủ bài.

Đăng nhu cầu tìm bạn đồng hành và cập nhật nội dung, lịch và các điểm của bài mình.

## Tiền điều kiện

Thành viên có phiên. Khi sửa, người gọi là chủ bài và đã đọc phiên bản bài.

## Luồng chính

1. Người đăng chọn loại bài, nhập nội dung, lịch và thông tin tùy chọn.
2. Người đăng thêm, xóa hoặc đổi thứ tự điểm, rồi gửi form.
3. Hệ thống kiểm tra dữ liệu và quyền. Khi sửa, hệ thống kiểm tra phiên bản.
4. Bài và tuyến được lưu. Mở lại bài hiển thị thứ tự đã gửi.

## Luồng thay thế và ngoại lệ

- Lịch sai, số lượng điểm ngoài khoảng hoặc dữ liệu tùy chọn sai định dạng dẫn đến lỗi trường.
- Người khác chủ bài bị từ chối sửa. Yêu cầu cập nhật cũ hoặc sửa bài đã đóng bị từ chối theo hợp đồng nguồn.

## Hậu điều kiện

Một bài có tác giả từ phiên và một hành trình có thứ tự. Lần cập nhật thành công chuyển sang phiên bản mới.

Áp dụng [TREK-BR-003](br.md). Chi tiết đầu vào, đầu ra tại [TREK-FR-003](fr.md).

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
