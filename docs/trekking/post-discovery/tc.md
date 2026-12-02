---
id: TREK-TC-006
kind: TC
module: TREK
feature: post-discovery
version: 0.1.0
status: draft
traces:
  tests:
    - TREK-AC-002
---

# TREK-TC-006 — Xem bài công khai và bài của tôi

## Danh mục kiểm thử dự kiến

Tiền điều kiện, thao tác và kết quả chi tiết đi theo thứ tự kịch bản trong [TREK-AC-002](ac.md). Cột trạng thái để trống khi chưa có lần chạy.

| TC ID | AC | Mô tả | Kết quả mong muốn | Layer | Path | Priority | Test tự động | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TREK-TC-006 | [TREK-AC-002](ac.md) | 1. Lọc bài công khai | chỉ trả bài đang mở thuộc loại yêu cầu, trong hạn nếu có lịch cố định | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-007 | [TREK-AC-002](ac.md) | 2. So sánh theo ngày địa phương | A bị loại, B và C xuất hiện nếu đều đang mở và thỏa bộ lọc | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-008 | [TREK-AC-002](ac.md) | 3. Đọc bài đã đóng | trang vẫn hiển thị chi tiết và trạng thái đã đóng, cùng bài không còn trong danh sách | E2E | Happy | Must | Chưa hiện thực |  |
| TREK-TC-009 | [TREK-AC-002](ac.md) | 4. Cô lập bài của tôi | A nhận đúng các bài của A, khách bị yêu cầu đăng nhập | BE/API | Unhappy | Must | Chưa hiện thực |  |
| TREK-TC-010 | [TREK-AC-002](ac.md) | 5. Bài mở đã qua hạn | cả hai vẫn thấy bài với trạng thái đang mở, trong khi danh sách công khai không trả bài | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-011 | [TREK-AC-002](ac.md) | 6. Ưu tiên nhóm và khóa xếp bài công khai | nhóm ngày 02/12 rồi 03/12 đứng trước, tiếp theo nhóm ngày 01/12 rồi 28/11 và cuối cùng là bài linh hoạt. Các bài hòa ngày hoặc linh hoạt theo thời điểm đăng mới trước rồi ID giảm dần qua các trang | BE/API | Happy | Must | Chưa hiện thực |  |
| TREK-TC-012 | [TREK-AC-002](ac.md) | 7. Thứ tự bài của tôi | xếp thời điểm đăng giảm dần rồi ID giảm dần, không ưu tiên nhóm lịch | BE/API | Happy | Must | Chưa hiện thực |  |

## Dữ liệu và môi trường

Dùng tài khoản, lịch, tuyến và nội dung mẫu theo từng kịch bản. Cố định ngày theo múi giờ Trekking cho ca hết hạn và dùng nguồn dữ liệu kiểm soát được cho ca cạnh tranh, phân trang hoặc nhà cung cấp bản đồ.
