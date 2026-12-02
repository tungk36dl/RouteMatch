---
id: TREK-AC-004
kind: AC
module: TREK
feature: post-closure
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-004
---

# TREK-AC-004 — Đóng bài và duy trì lịch sử

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-004 | [TREK-FR-004](fr.md) | [TREK-UC-004](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Đóng bài xuyên suốt

- **Given** A có bài mở đang xuất hiện trong tìm kiếm và đã có bình luận, hội thoại với B.
- **When** A đóng bài bằng phiên bản hợp lệ.
- **Then** Bài rời danh sách công khai và tìm kiếm, còn chi tiết và bình luận đã có, A vẫn thấy bài trong bài của tôi, B vẫn gửi được tin riêng.

### 2. Đóng lặp

- **Given** A đã đóng bài của mình.
- **When** A thực hiện lại yêu cầu đóng bài với payload hợp lệ.
- **Then** Yêu cầu thành công và bài vẫn đóng.

### 3. Sai quyền hoặc sai phiên bản khi đóng

- **Given** Bài còn mở, B không phải chủ bài, A giữ một phiên bản đã cũ.
- **When** B thử đóng, rồi A thử đóng bằng phiên bản cũ.
- **Then** Cả hai yêu cầu bị từ chối và bài vẫn mở.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q04](../decisions.md#trek-q04) · [TREK-Q06](../decisions.md#trek-q06)
