---
id: TREK-TC-029
kind: TC
module: TREK
feature: match-results
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-006
---

# TREK-TC-029 — Tính điểm ghép, phân loại và xếp hạng

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-006](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-029 | [TREK-AC-006](ac.md) | 1. Cùng chiều, ngược chiều và một điểm | phân đúng nhóm và số điểm, mỗi cặp đúng nhãn và theo thứ tự truy vấn, kết quả ngược chiều giữ chỉ số gốc phía bài | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-030 | [TREK-AC-006](ac.md) | 2. Hòa hai chiều và điểm lặp | trường hợp đầu chọn cùng chiều với 2 cặp, trường hợp sau chỉ dùng vị trí A của bài một lần | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-031 | [TREK-AC-006](ac.md) | 3. So khớp Place ID và tọa độ | cùng Place ID khớp, trùng tên đơn thuần không khớp, 99 m và 100 m khớp, 101 m không khớp | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-032 | [TREK-AC-006](ac.md) | 4. Điểm chỉ có Place ID gặp ghim thủ công | lần đầu không khớp, lần sau khớp theo khoảng cách | BE/API | Validation | Must | Chưa hiện thực |  |
| TREK-TC-033 | [TREK-AC-006](ac.md) | 5. Xếp hạng trước khi cắt trang | kết quả toàn cục tuân đúng các khóa ưu tiên, không bỏ bài do nằm ở batch sau và tổng số đúng | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-034 | [TREK-AC-006](ac.md) | 6. Một điểm có nhiều cặp tương ứng | bộ đầu chọn postPosition gốc nhỏ nhất trong hai vị trí A, bộ sau chọn queryPosition nhỏ nhất trong hai vị trí A | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-035 | [TREK-AC-006](ac.md) | 7. Địa điểm lặp tại hai vị trí | chọn cùng chiều với hai cặp A sử dụng hai vị trí khác nhau ở mỗi tuyến | BE/API | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
