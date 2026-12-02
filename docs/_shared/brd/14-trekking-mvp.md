---
version: 0.1.0
status: draft
---

# DOC-03 — Phạm vi và yêu cầu nghiệp vụ Trekking MVP

## 1. Mục tiêu

Người có kế hoạch trekking tìm được bài của nhóm hoặc cá nhân có điểm đi chung và lịch phù hợp. Người tìm hiểu được ứng viên trùng ở đâu, đi theo chiều nào và có thể liên hệ để tự thỏa thuận. Mốc nghiệm thu là các hành vi có thể quan sát trong mục 7. Bộ nguồn chưa đưa ra chỉ tiêu tăng trưởng, số lượng chuyến hoặc thời gian phản hồi định lượng.

## 2. Tác nhân và phạm vi quyền

| Tác nhân | Quyền trong Trekking MVP |
| --- | --- |
| Khách | Xem danh sách và chi tiết công khai, đọc bình luận, tìm bằng tuyến và lịch nhập trực tiếp. |
| Thành viên | Có quyền của khách, thêm đăng bài, đọc bài của mình, nạp tuyến từ bài của mình, bình luận hợp lệ và mở hội thoại riêng từ bài của người khác. |
| Chủ bài | Thành viên sở hữu bài cụ thể. Chủ bài sửa hoặc đóng bài theo trạng thái và phiên bản, đồng thời tham gia hội thoại đã mở với mình. |
| Người liên hệ | Thành viên khác chủ bài, mở hoặc lấy lại hội thoại của chính mình trên bài. |
| Người tham gia hội thoại | Một trong hai người thuộc hội thoại. Được xem hội thoại trong inbox, đọc và gửi tin. |
| Google Maps và Places | Phụ thuộc tùy cấu hình cho ghim, tra điểm và minh họa tuyến. Luồng thủ công vẫn hoạt động khi phụ thuộc này lỗi. |

Tác nhân trong bảng là vai trò theo từng thao tác và từng tài nguyên. Một tài khoản có thể vừa là chủ bài ở bài này, vừa là người liên hệ ở bài khác. Phân vùng Host, Tenant và Organization cùng quan hệ danh tính với IAM hiện có được chuyển sang bước thiết kế. Xem [TREK-Q01](../../trekking/decisions.md#trek-q01).

## 3. Phạm vi MVP

| Năng lực | Kết quả cần có | Chi tiết |
| --- | --- | --- |
| Tài khoản | Đăng ký, đăng nhập, giữ phiên khi tải lại và đăng xuất. | [Tài khoản](../../trekking/account/fr.md) |
| Bài đăng | Tạo được bài nhóm tìm thêm người và bài cá nhân tìm nhóm. Mỗi bài có một tuyến 2–30 điểm có thứ tự, một lịch và thông tin tùy chọn. Xem công khai, xem bài của mình, sửa hoặc đóng theo quyền. | [Khám phá](../../trekking/post-discovery/fr.md), [Soạn bài](../../trekking/post-authoring/fr.md), [Đóng bài](../../trekking/post-closure/fr.md) |
| Tìm hành trình | Nhập tuyến hoặc dùng bài của mình, lọc theo tư cách người gọi, ngày và loại bài, tìm ít nhất một điểm tương ứng và hiển thị nhóm cùng cặp điểm. | [Truy vấn](../../trekking/match-query/fr.md), [Kết quả](../../trekking/match-results/fr.md) |
| Trao đổi | Bình luận công khai và hội thoại riêng hai người gắn với bài. Giữ lịch sử và hỗ trợ retry gửi tin. | [Bình luận](../../trekking/comments/fr.md), [Hội thoại](../../trekking/conversations/fr.md), [Tin nhắn](../../trekking/messages/fr.md) |
| Điểm và bản đồ | Nhập tọa độ thủ công, ghim và Places theo cấu hình, xem đường nối minh họa theo thứ tự điểm. | [Bản đồ](../../trekking/route-map/fr.md) |

Ngoài MVP theo nguồn gồm duyệt thành viên, giữ chỗ, thanh toán, theo dõi GPS, chiều dài và phần trùng của đường mòn, thông báo realtime. Số chỗ và chia chi phí là thông tin của người đăng.

## 4. Luồng nghiệp vụ đầu cuối

1. Khách mở `/treks` và đọc bài, hoặc nhập tuyến và lịch tại `/matches`.
2. Thành viên A đăng bài nhóm tìm thêm người. Thành viên B đăng bài cá nhân tìm nhóm. Mỗi người có thể đổi thứ tự điểm trước khi lưu.
3. B tìm theo hành trình của mình. Hệ thống lọc ngày, trạng thái, loại và bài của B, tính hướng và điểm trùng, rồi xếp hạng toàn bộ tập phù hợp trước khi phân trang.
4. B đọc lý do ghép, mở bài A và có thể bình luận công khai hoặc mở hội thoại riêng với A. Khi đọc cùng một cuộc hội thoại, mỗi người chỉ thấy tin thuộc hội thoại của mình.
5. A có thể sửa bài khi còn mở hoặc đóng bài. Khi đóng, bài rời danh sách và kết quả ghép, chi tiết và bình luận cũ vẫn hiển thị, A và B tiếp tục nhắn tin.

## 5. Vòng đời bài và quyền thao tác

`open` và `closed` là trạng thái bài. Một bài `fixed` quá ngày khi ngày hiện tại theo múi giờ Trekking lớn hơn `endDate`. Bài còn mở qua ngày vẫn mang trạng thái `open`.

| Thao tác | Mở, linh hoạt hoặc trong hạn | Mở, lịch fixed đã qua ngày | Đã đóng |
| --- | --- | --- | --- |
| Danh sách công khai | Có, theo bộ lọc và thứ tự | Không | Không |
| Kết quả tìm | Có thể, sau các bộ lọc và kiểm tra điểm | Không | Không |
| Chi tiết và đọc bình luận công khai | Có | Có | Có |
| Bài của tôi | Có, với chủ bài | Có, với chủ bài | Có, với chủ bài |
| Sửa hoặc đóng | Có, với chủ bài và phiên bản hợp lệ | Có, với chủ bài và phiên bản hợp lệ | Chỉ đọc. Chủ bài có thể gọi đóng lại thành công |
| Bình luận mới | Có, với thành viên | Có, với thành viên | Không |
| Tạo hội thoại mới | Có, với thành viên khác chủ bài | Có, với thành viên khác chủ bài | Không |
| Tiếp tục hội thoại đã có | Có, với hai người tham gia | Có, với hai người tham gia | Có, với hai người tham gia |

Thứ tự công khai dùng ngày Trekking. Bài khởi hành hôm nay hoặc sắp khởi hành đứng trước, theo ngày khởi hành tăng dần. Bài đang diễn ra đứng tiếp, theo ngày khởi hành giảm dần. Bài lịch linh hoạt đứng cuối. Các bài hòa ngày và các bài linh hoạt dùng thời điểm đăng giảm dần rồi ID giảm dần. Bài của tôi dùng thời điểm đăng giảm dần rồi ID giảm dần.

## 6. Dữ liệu, quyền và phụ thuộc

- Một bài có một tác giả và một danh sách điểm. Lịch có dạng cố định với hai ngày hoặc linh hoạt với hai ngày null. Ngày lịch dùng ngày địa phương chưa có giờ, còn thời điểm tạo, cập nhật và tin nhắn dùng UTC.
- Một vị trí là một phần tử trong danh sách tuyến. Nhiều vị trí có thể mang cùng một địa điểm. Mỗi vị trí yêu cầu cặp tọa độ trực tiếp hợp lệ hoặc Place ID. Nhãn phục vụ hiển thị.
- Bình luận công khai thuộc một bài và một tác giả. Hội thoại thuộc một bài và có đúng hai người. Tin nhắn thuộc một hội thoại, có người gửi và mã yêu cầu phía client. Các kiểm tra sở hữu và thành viên hội thoại dựa trên danh tính lấy từ JWT đã xác thực.
- Bài và tuyến cập nhật cùng giao dịch, dùng phiên bản bài để phát hiện ghi cũ. Mở đồng thời cho cùng người liên hệ và bài giữ một hội thoại. Tin nhắn retry cùng khóa giữ một bản ghi, tin và ngày hoạt động cập nhật cùng nhau.
- Tích hợp theo chuẩn JWT và API của repo đích. Ánh xạ payload, lỗi, thông tin phân trang và danh tính cụ thể ở bước thiết kế. Nguyên tắc nguồn gồm kiểm tra quyền ở máy chủ, giới hạn tần suất thao tác đăng nhập, bình luận, gửi tin và tìm tuyến, cùng hiển thị nội dung người dùng dạng văn bản thuần. Nguồn chưa nêu ngưỡng giới hạn tần suất.
- Bản đồ và Places cần cấu hình phù hợp. Luồng tay dùng nhãn và cặp tọa độ người dùng cung cấp. Chính sách lưu mặc định là giữ ID địa điểm và dữ liệu do người dùng cung cấp, để nội dung và tọa độ từ Places ngoài bản ghi bền vững.

## 7. Điều kiện nghiệm thu MVP

| Kịch bản | Dấu hiệu đạt | Ca chi tiết |
| --- | --- | --- |
| Tài khoản và bài đăng | Hai tài khoản đăng được hai loại bài. Tải lại giữ đúng tác giả, lịch và thứ tự điểm. | [Tài khoản](../../trekking/account/ac.md), [Soạn bài](../../trekking/post-authoring/ac.md) |
| Tìm tuyến | Giao ngày và chạm mút được tính. Lệch lịch bị loại. Lịch linh hoạt còn xuất hiện với nhãn. Ba nhóm cùng chiều, ngược chiều, gặp tại điểm có số điểm và cặp điểm đúng. | [Lọc](../../trekking/match-query/ac.md), [Xếp hạng](../../trekking/match-results/ac.md) |
| Cộng tác | B bình luận và nhắn tin từ bài A. A đọc và trả lời. C có tài khoản riêng và bị từ chối nếu thử đọc hoặc gửi trong hội thoại A–B. | [Bình luận](../../trekking/comments/ac.md), [Hội thoại](../../trekking/conversations/ac.md), [Tin nhắn](../../trekking/messages/ac.md) |
| Quyền và thay đổi | B không sửa được bài A. Cập nhật cũ bị từ chối. Khi A đóng bài, chi tiết công khai và hội thoại A–B còn truy cập theo quyền. | [Soạn bài](../../trekking/post-authoring/ac.md), [Đóng bài](../../trekking/post-closure/ac.md) |
| Phụ thuộc bản đồ | Thiếu key hoặc Maps lỗi vẫn hoàn thành bài với các điểm nhập tay. Có cấu hình thì kiểm tra ghim và tải lại chi tiết. | [Bản đồ](../../trekking/route-map/ac.md) |

## 8. Nguồn và phê duyệt

Tài liệu mô tả quy trình dự kiến của MVP. Bộ nguồn chưa cung cấp số liệu quy trình hiện tại, danh sách sponsor hoặc thông tin ký duyệt. Các quyết định người dùng đã trả lời được ghi tại [sổ quyết định Trekking](../../trekking/decisions.md). Chi tiết BR, UC, FR, AC và TC truy cập từ [danh mục tính năng](../../trekking/README.md).

- Phạm vi, hành trình sử dụng và nghiệm thu. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Mô hình dữ liệu, ràng buộc giao dịch và tích hợp. [02-architecture.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/02-architecture.md)
- Lịch, điểm ghép, xếp hạng và bản đồ. [03-matching.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/03-matching.md)
- Hợp đồng nguồn dùng để đối chiếu hành vi. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Trình tự và điều kiện bàn giao M0–M4. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)
