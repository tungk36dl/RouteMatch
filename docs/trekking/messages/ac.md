---
id: TREK-AC-009
kind: AC
module: TREK
feature: messages
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-009
---

# TREK-AC-009 — Đọc và gửi tin nhắn riêng

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-009 | [TREK-FR-009](fr.md) | [TREK-UC-009](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Gửi nhận giữa hai người

- **Given** A và B tham gia hội thoại.
- **When** A gửi một tin hợp lệ, B mở hội thoại, chủ bài đóng bài và B gửi tiếp.
- **Then** Mỗi người thấy tin của người kia và quyền gửi tiếp còn hiệu lực sau khi đóng bài.

### 2. Hội thoại riêng

- **Given** C có phiên nhưng không tham gia hội thoại A–B, C biết ID.
- **When** C gọi đọc rồi gửi tin.
- **Then** Cả hai yêu cầu nhận 404 và không có tin mới.

### 3. Độ dài tin và văn bản thuần

- **Given** Người tham gia có nội dung đúng 2.000 ký tự, quá giới hạn, rỗng và một nội dung có markup.
- **When** Gửi từng nội dung.
- **Then** Biên hợp lệ được lưu, nội dung quá dài và rỗng bị từ chối, markup được hiển thị như văn bản.

### 4. Retry cùng khóa

- **Given** A có một mã client đã dùng trong hội thoại.
- **When** Retry cùng nội dung rồi đổi nội dung với đúng mã đó.
- **Then** Lần đầu retry trả 200 và tin gốc, lần đổi trả 409, chỉ có một dòng tin cho khóa.

### 5. Thứ tự cursor và gửi đồng thời

- **Given** Hội thoại có nhiều tin, gồm các tin trùng mốc tạo và hai tin được gửi đồng thời.
- **When** Đọc nhóm gần nhất, tải trước và sau bằng cursor, rồi kiểm tra inbox.
- **Then** Tin không bị lặp hoặc bỏ qua quanh mốc, mỗi nhóm trả tăng dần và hoạt động cuối không lùi.

### 6. Polling và quay lại tab

- **Given** A mở hội thoại, đưa tab ra nền và B gửi tin.
- **When** Kiểm tra việc gọi tải tin trong lúc ẩn, sau đó quay lại.
- **Then** Dừng polling khi ẩn và khi mở lại thì lấy tin mới, tiếp tục vòng khoảng 5 giây.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04)
