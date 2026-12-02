---
version: 0.1.0
status: draft
---

# Trekking

Trekking giúp người có tuyến và lịch đi tìm người đồng hành. Khách khám phá bài và tự tìm tuyến. Thành viên đăng bài, bình luận công khai và trao đổi riêng theo bài.

- [Phạm vi, tác nhân, quyền theo trạng thái và nghiệm thu MVP](../_shared/brd/14-trekking-mvp.md)
- [Các quyết định nghiệp vụ và nội dung chuyển sang thiết kế](decisions.md)
- [Nguồn nghiệp vụ và màn hình](../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- [Nguồn quy tắc ghép tuyến](../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)

## Danh mục tính năng

| Mốc nguồn | Nghiệp vụ | Quy tắc | Use case | Chức năng | Nghiệm thu | Kiểm thử |
| --- | --- | --- | --- | --- | --- | --- |
| M0 | Tài khoản và phiên làm việc | [BR](account/br.md) | [UC](account/uc.md) | [FR](account/fr.md) | [AC](account/ac.md) | [TC](account/tc.md) |
| M1 | Xem bài công khai và bài của tôi | [BR](post-discovery/br.md) | [UC](post-discovery/uc.md) | [FR](post-discovery/fr.md) | [AC](post-discovery/ac.md) | [TC](post-discovery/tc.md) |
| M1 | Tạo và sửa bài với hành trình có thứ tự | [BR](post-authoring/br.md) | [UC](post-authoring/uc.md) | [FR](post-authoring/fr.md) | [AC](post-authoring/ac.md) | [TC](post-authoring/tc.md) |
| M1 | Đóng bài và duy trì lịch sử | [BR](post-closure/br.md) | [UC](post-closure/uc.md) | [FR](post-closure/fr.md) | [AC](post-closure/ac.md) | [TC](post-closure/tc.md) |
| M2 | Nhập tuyến và lọc ứng viên ghép | [BR](match-query/br.md) | [UC](match-query/uc.md) | [FR](match-query/fr.md) | [AC](match-query/ac.md) | [TC](match-query/tc.md) |
| M2 | Tính điểm ghép, phân loại và xếp hạng | [BR](match-results/br.md) | [UC](match-results/uc.md) | [FR](match-results/fr.md) | [AC](match-results/ac.md) | [TC](match-results/tc.md) |
| M3 | Đọc và đăng bình luận công khai | [BR](comments/br.md) | [UC](comments/uc.md) | [FR](comments/fr.md) | [AC](comments/ac.md) | [TC](comments/tc.md) |
| M3 | Mở hội thoại riêng và xem inbox | [BR](conversations/br.md) | [UC](conversations/uc.md) | [FR](conversations/fr.md) | [AC](conversations/ac.md) | [TC](conversations/tc.md) |
| M3 | Đọc và gửi tin nhắn riêng | [BR](messages/br.md) | [UC](messages/uc.md) | [FR](messages/fr.md) | [AC](messages/ac.md) | [TC](messages/tc.md) |
| M1, M4 | Nhập điểm thủ công và hiển thị bản đồ | [BR](route-map/br.md) | [UC](route-map/uc.md) | [FR](route-map/fr.md) | [AC](route-map/ac.md) | [TC](route-map/tc.md) |

## Quy ước truy vết

Mã module là `TREK`. Mỗi tính năng có một chuỗi BR → UC → FR → AC. Mỗi kịch bản trong AC có một dòng TC cùng thứ tự trong catalog. Các TC là thiết kế kiểm thử. Kết quả chạy và đường dẫn tự động hóa bổ sung khi triển khai.

Các đường dẫn API trong tài liệu nguồn là dữ liệu tham chiếu để thiết kế hợp đồng. Repo đích dùng JWT Bearer, `ApiResponse<T>`, quy ước API theo tài nguyên và `PagedResult<T>` cho danh sách có phân trang. Các màn hình trong nguồn phục vụ việc truy vết hành trình người dùng. Xem [quy ước repo](../../PROJECT_RULES.md#9-api-endpoint-conventions) và [API hiện có](../_shared/api/04-danh-muc-endpoint.md).
