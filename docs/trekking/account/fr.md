---
id: TREK-FR-001
kind: FR
module: TREK
feature: account
version: 0.1.0
status: draft
traces:
  refines:
    - TREK-UC-001
---

# TREK-FR-001 — Tài khoản và phiên làm việc

## Mô tả tổng quan

| FR ID | Yêu cầu chức năng | Người hưởng lợi | Priority | Nguồn | Cách xác minh |
| --- | --- | --- | --- | --- | --- |
| TREK-FR-001 | Tạo tài khoản, đăng nhập để thực hiện thao tác của thành viên và kết thúc phiên khi đăng xuất. | Khách, thành viên | Must | [TREK-UC-001](uc.md) · [TREK-BR-001](br.md) | Kiểm thử theo [TREK-AC-001](ac.md) |

## Hành vi và dữ liệu

- Cung cấp `/register`, `/login`, thông tin tài khoản hiện tại và thao tác đăng xuất.
- Đọc và ghi theo đúng quyền của khách hoặc thành viên. Dữ liệu tài khoản hiện tại bao gồm ID, tên hiển thị và email theo hợp đồng nguồn.
- Giữ luồng công khai khả dụng khi chưa đăng nhập. Với thao tác cần xác thực, dùng JWT Bearer và chuẩn API đích. Phạm vi liên kết IAM và tenant chờ thiết kế.

## Giao diện và hợp đồng nguồn

Màn hình `/register`, `/login` và thao tác đọc tài khoản hiện tại, đăng xuất là yêu cầu nghiệp vụ. Xem [hợp đồng xác thực hiện có](../../_shared/api/04-danh-muc-endpoint.md#xác-thực-và-phiên). Ánh xạ trường đăng ký và tên hiển thị khi thiết kế tích hợp IAM.

## Mốc nguồn và phê duyệt

Mốc M0. Yêu cầu đang ở trạng thái bản nháp để rà soát nghiệp vụ.

## Quyết định liên quan

[TREK-Q01](../decisions.md#trek-q01) · [TREK-Q04](../decisions.md#trek-q04)
