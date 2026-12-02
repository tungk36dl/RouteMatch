---
version: 0.1.0
status: draft
---

# Quyết định nghiệp vụ Trekking

Các mục dưới đây ghi nhận câu trả lời của người yêu cầu ngày 02/12/2026. Chúng bổ sung hoặc điều chỉnh bộ nguồn khi chuẩn hóa [phạm vi Trekking](../_shared/brd/14-trekking-mvp.md).

## TREK-Q01

**Phạm vi IAM và tenant · chuyển sang thiết kế.** Giai đoạn này chuẩn hóa nghiệp vụ Trekking. Giai đoạn thiết kế xác định liên kết tài khoản, cơ chế đăng ký, phạm vi công khai, cách định tuyến tenant nếu có và phạm vi dữ liệu của bài, tìm kiếm và hội thoại. [Tài khoản](account/br.md)

## TREK-Q02

**Bài còn mở sau ngày kết thúc · đã chốt.** Bài hết hạn rời danh sách công khai và tìm kiếm. Khi vẫn `open`, chi tiết còn công khai, thành viên có thể bình luận và thành viên khác chủ bài có thể mở hội thoại như với bài còn trong hạn. [Trạng thái và quyền](../_shared/brd/14-trekking-mvp.md#5-vòng-đời-bài-và-quyền-thao-tác)

## TREK-Q03

**Điểm nhập thủ công · đã chốt.** Từng điểm của bài hoặc truy vấn phải có một cặp tọa độ hợp lệ hoặc Place ID. Nếu Maps lỗi và chưa có Place ID, nhập cặp tọa độ. [Quy tắc nhập điểm](post-authoring/br.md)

## TREK-Q04

**Chuẩn xác thực và API · đã chốt.** Dùng JWT và chuẩn API repo đích. Hợp đồng đích dùng các quy ước JWT Bearer, `ApiResponse<T>` và phân trang của repo. Ánh xạ route, trường đăng ký, token, scope và payload từ tài liệu nguồn thực hiện ở bước thiết kế, cùng quyết định kiến trúc IAM tại TREK-Q01. [Chuẩn API](../../PROJECT_RULES.md#9-api-endpoint-conventions)

## TREK-Q05

**Khóa sắp danh sách · đã chốt.** Danh sách công khai ưu tiên ngày khởi hành theo TREK-Q10 đến TREK-Q12. Bài của tôi xếp bài mới trước theo thời điểm đăng rồi ID giảm dần. [Xem bài](post-discovery/br.md)

## TREK-Q06

**Đóng bài đồng thời với tạo tương tác · hoãn khỏi đặc tả MVP.** Thao tác tới sau khi trạng thái đã đóng được đọc áp dụng quyền của bài đóng. Cách phân xử khi hai yêu cầu chồng lấn thời gian chưa là tiêu chí nghiệm thu MVP. Các yêu cầu đồng thời về sửa bài, tạo trùng hội thoại và gửi lại tin vẫn có tiêu chí riêng. [Đóng bài](post-closure/br.md)

## TREK-Q07

**Chọn cặp khi chỉ ghép được một điểm · đã chốt.** Chọn cặp có vị trí nhỏ nhất trên tuyến tìm. Nếu hòa, chọn vị trí gốc nhỏ nhất trên tuyến bài. [Kết quả ghép](match-results/br.md)

## TREK-Q08

**Hội thoại chưa có tin nhắn · đã chốt.** Khi `lastMessageAtUtc` là null, xếp inbox theo thời điểm tạo của hội thoại. [Hội thoại](conversations/br.md)

## TREK-Q09

**Đếm vị trí lặp · đã chốt.** Dùng mỗi vị trí một lần trong một kết quả. Hai vị trí cùng địa điểm vẫn đếm được cả hai nếu có hai vị trí tương ứng trong chuỗi đã chọn. [Kết quả ghép](match-results/br.md)

## TREK-Q10

**Bài linh hoạt và các khóa phụ · đã chốt.** Bài có ngày đi đứng trước bài linh hoạt. Cùng ngày thì bài đăng mới đứng trước, sau đó ID giảm dần. Bài của tôi dùng thời điểm đăng rồi ID giảm dần. [Xem bài](post-discovery/br.md)

## TREK-Q11

**Bài đang diễn ra · đã chốt.** Bài sắp khởi hành được ưu tiên trước bài đã khởi hành và còn trong hạn. [Xem bài](post-discovery/br.md)

## TREK-Q12

**Mốc hôm nay và thứ tự bài đang diễn ra · đã chốt.** Bài khởi hành hôm nay xếp trước bài ngày mai. Trong nhóm đang diễn ra, ngày khởi hành gần hôm nay hơn đứng trước. [Xem bài](post-discovery/br.md)
