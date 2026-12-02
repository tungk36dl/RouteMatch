---
id: TREK-AC-008
kind: AC
module: TREK
feature: conversations
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-008
---

# TREK-AC-008 — Mở hội thoại riêng và xem inbox

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-008 | [TREK-FR-008](fr.md) | [TREK-UC-008](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Mở hội thoại và truy cập inbox

- **Given** A có bài đang mở, B và C là hai thành viên khác.
- **When** B mở hai lần cùng bài và C tải inbox của mình.
- **Then** B nhận cùng ID hội thoại, A và B thấy hội thoại trong inbox của mình, C không thấy.

### 2. Mở đồng thời

- **Given** A có bài mở chưa có hội thoại với B.
- **When** B gửi hai yêu cầu mở đồng thời.
- **Then** Chỉ có một bản ghi cho cặp bài và B, hai phản hồi chỉ về cùng ID.

### 3. Bài đóng và quyền tự liên hệ

- **Given** A là chủ bài đã đóng có hội thoại với B, chưa có với C.
- **When** A thử tự mở, B lấy lại hội thoại, C thử mở.
- **Then** A và C không tạo được hội thoại, B nhận hội thoại đã có.

### 4. Xếp hội thoại đã có tin

- **Given** B có các hội thoại đã có tin với thời điểm cuối khác nhau và có một cặp hòa.
- **When** B mở inbox.
- **Then** Hội thoại có hoạt động mới hơn đứng trước, cặp hòa có thứ tự ổn định theo ID.

### 5. Mở hội thoại trên bài còn mở đã qua ngày

- **Given** Bài fixed của A còn open, endDate đã qua theo múi giờ Trekking và B chưa có hội thoại.
- **When** B mở hội thoại từ chi tiết công khai.
- **Then** B mở được một hội thoại riêng với A.

### 6. Inbox có hội thoại chưa gửi tin

- **Given** B có hội thoại mới tạo lúc 10:00 chưa có tin và các hội thoại có tin cuối lúc 09:00 và 11:00.
- **When** B mở inbox.
- **Then** Thứ tự các mốc là 11:00, 10:00 lấy từ thời điểm tạo, rồi 09:00.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q02](../decisions.md#trek-q02) · [TREK-Q06](../decisions.md#trek-q06) · [TREK-Q08](../decisions.md#trek-q08)
