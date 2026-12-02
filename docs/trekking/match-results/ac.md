---
id: TREK-AC-006
kind: AC
module: TREK
feature: match-results
version: 0.1.0
status: draft
traces:
  satisfies:
    - TREK-FR-006
---

# TREK-AC-006 — Tính điểm ghép, phân loại và xếp hạng

## Danh mục tiêu chí

| AC ID | FR | UC | Priority |
| --- | --- | --- | --- |
| TREK-AC-006 | [TREK-FR-006](fr.md) | [TREK-UC-006](uc.md) | Must |

## Kịch bản nghiệm thu

### 1. Cùng chiều, ngược chiều và một điểm

- **Given** Có các tuyến đại diện trong bảng quyết định.
- **When** Tìm theo từng tuyến.
- **Then** Phân đúng nhóm và số điểm, mỗi cặp đúng nhãn và theo thứ tự truy vấn, kết quả ngược chiều giữ chỉ số gốc phía bài.

### 2. Hòa hai chiều và điểm lặp

- **Given** Có bài A C B cho tuyến tìm A B C và bài X A Y cho tuyến tìm A B A.
- **When** Tính kết quả.
- **Then** Trường hợp đầu chọn cùng chiều với 2 cặp, trường hợp sau chỉ dùng vị trí A của bài một lần.

### 3. So khớp Place ID và tọa độ

- **Given** Có các cặp cùng Place ID, trùng tên nhưng không cùng ID hoặc tọa độ, và các cặp có khoảng cách kiểm soát 99 m, 100 m, 101 m.
- **When** Kiểm tra các cặp điểm tương ứng với bán kính mặc định.
- **Then** Cùng Place ID khớp, trùng tên đơn thuần không khớp, 99 m và 100 m khớp, 101 m không khớp.

### 4. Điểm chỉ có Place ID gặp ghim thủ công

- **Given** Một điểm chỉ có Place ID và phía kia chỉ có tọa độ.
- **When** So khớp rồi bổ sung tọa độ trực tiếp đủ gần cho điểm có Place ID và thử lại.
- **Then** Lần đầu không khớp, lần sau khớp theo khoảng cách.

### 5. Xếp hạng trước khi cắt trang

- **Given** Có đủ ba nhóm và các bài cùng nhóm khác số điểm, lịch, thời gian hoặc ID, ứng viên đứng đầu nằm ngoài batch đầu.
- **When** Tìm với kích thước trang nhỏ và đọc lần lượt các trang.
- **Then** Kết quả toàn cục tuân đúng các khóa ưu tiên, không bỏ bài do nằm ở batch sau và tổng số đúng.

### 6. Một điểm có nhiều cặp tương ứng

- **Given** Hai bộ tuyến X A Y với A B A và A B A với X A Y, chỉ các vị trí A tương ứng.
- **When** Tính hai kết quả singlePoint.
- **Then** Bộ đầu chọn postPosition gốc nhỏ nhất trong hai vị trí A, bộ sau chọn queryPosition nhỏ nhất trong hai vị trí A.

### 7. Địa điểm lặp tại hai vị trí

- **Given** Tuyến tìm A B A và tuyến bài A X A, chỉ vị trí có cùng Place ID A tương ứng.
- **When** Tính kết quả.
- **Then** Chọn cùng chiều với hai cặp A sử dụng hai vị trí khác nhau ở mỗi tuyến.

Các ca kiểm thử đối chiếu trong [TC](tc.md).

## Quyết định liên quan

[TREK-Q07](../decisions.md#trek-q07) · [TREK-Q09](../decisions.md#trek-q09)
