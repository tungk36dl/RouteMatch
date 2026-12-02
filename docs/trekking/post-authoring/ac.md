---
id: TREK-AC-003
kind: AC
module: TREK
feature: post-authoring
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-003
---

# TREK-AC-003 — Tạo và sửa bài với hành trình có thứ tự

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-003 | [TREK-FR-003](fr.md) | [TREK-UC-003](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Một tài khoản đăng hai loại bài

- **Given** Một thành viên và hai bộ dữ liệu hợp lệ.
- **When** Lần lượt đăng một bài tìm thêm thành viên và một bài cá nhân tìm nhóm.
- **Then** Cả hai bài được tạo đúng loại và cùng tác giả.

### 2. Biên dữ liệu lịch và tuyến

- **Given** Có bộ hợp lệ với 2 điểm hoặc 30 điểm, và bộ sai với 1 hoặc 31 điểm, lịch đảo ngày, thiếu ngày fixed hoặc flexible có ngày.
- **When** Gửi từng bộ dữ liệu.
- **Then** Chấp nhận biên hợp lệ, gồm lịch fixed một ngày và flexible hai ngày null, từ chối từng bộ sai trước khi lưu.

### 3. Dữ liệu văn bản và số chỗ

- **Given** Form có tiêu đề, mô tả, ghi chú, nhãn và số chỗ ở biên giới hạn đã nêu.
- **When** Gửi dữ liệu hợp lệ rồi thử vượt giới hạn, tiêu đề chỉ khoảng trắng, số chỗ âm hoặc có phần thập phân.
- **Then** Bộ hợp lệ được lưu, bộ sai bị từ chối, số 0 và null được chấp nhận.

### 4. Giữ thứ tự điểm và kiểm soát cạnh tranh

- **Given** Chủ bài mở hai bản sửa với cùng phiên bản.
- **When** Bản thứ nhất chỉ đổi thứ tự điểm rồi lưu, bản thứ hai gửi phiên bản cũ.
- **Then** Thứ tự mới còn nguyên sau tải lại, bản thứ hai gặp xung đột và không thay dữ liệu.

### 5. Sửa bài của người khác

- **Given** B có phiên nhưng bài thuộc A.
- **When** B gửi yêu cầu sửa bài của A.
- **Then** Yêu cầu bị từ chối vì sai quyền và nội dung bài nguyên vẹn.

### 6. Bài đã đóng chỉ đọc

- **Given** Chủ bài mở một bài đã đóng và có phiên bản hiện tại.
- **When** Gửi một yêu cầu sửa hợp lệ về dữ liệu.
- **Then** Thao tác bị từ chối và bài, tuyến, trạng thái giữ nguyên.

### 7. Định danh điểm

- **Given** Có điểm chỉ có tên, điểm có một thành phần tọa độ, điểm có tọa độ ngoài phạm vi, điểm có đủ tọa độ và điểm chỉ có Place ID.
- **When** Gửi lần lượt mỗi bộ ở một bài hợp lệ về các trường còn lại.
- **Then** Từ chối ba trường hợp đầu và chấp nhận hai trường hợp sau.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q03](../decisions.md#trek-q03) · [TREK-Q04](../decisions.md#trek-q04)
