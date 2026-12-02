---
id: TREK-BR-001
kind: BR
module: TREK
feature: account
version: 0.1.0
status: draft
---

# TREK-BR-001 — Tài khoản và phiên làm việc

## Mục đích

Tạo tài khoản, đăng nhập để thực hiện thao tác của thành viên và kết thúc phiên khi đăng xuất.

## Quy tắc nghiệp vụ

1. Khách đăng ký bằng email, mật khẩu và tên hiển thị. Email là duy nhất theo mô hình tài khoản của nguồn. Đăng ký thành công và đăng nhập là hai thao tác riêng.
2. Danh tính dùng cho thao tác nghiệp vụ đến từ phiên hiện tại. Tác giả bài, tác giả bình luận và người gửi tin được xác định từ danh tính này.
3. Thao tác của thành viên đòi hỏi phiên hợp lệ. Đọc bài công khai, đọc bình luận công khai và tìm bằng tuyến nhập trực tiếp phục vụ cả khách.
4. Dùng JWT Bearer và chuẩn API của repository đích cho Trekking. Cách liên kết danh tính, đăng ký và phân vùng trong IAM hiện có được chốt ở bước thiết kế.

## Nguồn đối chiếu

- Người dùng và hành trình chính. [01-product.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/01-product.md)
- Các API /auth và hợp đồng lỗi. [04-api.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/04-api.md)
- Bàn giao M0. [05-codex-plan.md](../../../../Documents/chatGPT/trekking-codex/trekking-codex/docs/05-codex-plan.md)

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q04](../decisions.md#trek-q04)
