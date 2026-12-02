---
version: 0.1.1
status: draft
---

# API hiện có cho User, Role và multi-tenant

## Quy ước phản hồi và phạm vi

- Action trả các trường `success`, `data`, `message`, `errors` qua ApiResponse. Model binding lỗi trả 400 với danh sách lỗi. Middleware ánh xạ lỗi nghiệp vụ sang HTTP status. Kiểm tra HTTP status trước khi đọc dữ liệu, đặc biệt ở lỗi 401/403 từ xác thực hoặc scope.
- Gửi JWT Bearer cho endpoint yêu cầu xác thực. Nếu gửi `X-Tenant-Id` trên request đã xác thực, giá trị phải trùng tenant trong JWT. Endpoint Workspace organization cần `X-Org-Id` hợp lệ. FE bỏ header organization cho thao tác quản trị tenant.

## Xác thực và phiên

| Method và path | Input | Kết quả |
| --- | --- | --- |
| `POST /api/auth/login` | `userNameOrEmail, password, tenantId?` | 200 với `accessToken, refreshToken, user`. 401 khi thông tin đăng nhập sai. 403 khi thiếu membership cần thiết hoặc chọn sai tenant. 409 có `data` là mảng `{id, name}` và `success=true` khi cần chọn tenant. |
| `POST /api/auth/refresh` | `accessToken, refreshToken` | 200 với cặp token mới. 401 khi token, session hoặc scope không còn hợp lệ. |
| `GET /api/auth/me` | Bearer | 200 với `id, userName, email, permissions, tenantId, isSystemAdmin, isTenantAdmin` từ claim. |
| `POST /api/auth/logout` | Bearer và `refreshToken?` | 200. Token refresh được xóa khi thuộc cùng session. |

## Host Admin

| Method và path | Input | Kết quả |
| --- | --- | --- |
| `GET /api/users` | Query `keyword, userName, email, fullName, gender, sortBy, sortDescending, page, pageSize` | 200 với `items, totalCount, pageIndex, pageSize, totalPages, hasPreviousPage, hasNextPage`. |
| `GET /api/users/{id}` | ID tài khoản | 200 với hồ sơ hoặc 404. |
| `POST /api/users` | `userName, email, password` | 201 với `{id}`. Dữ liệu không hợp lệ trả 400, trùng trả 409. |
| `PUT /api/users/{id}` | `fullName, phoneNumber, gender, dateOfBirth, address, avatarUrl` | 200 sau khi cập nhật hồ sơ, 404 khi vắng tài khoản. |
| `DELETE /api/users/{id}` | ID tài khoản | 200, 404, hoặc 409 nếu còn membership. |
| `GET /api/host/tenants` | Bearer Host | 200 với mảng `{id, name, isIsolated}` sắp theo tên. |
| `POST /api/host/tenants` | `name, adminEmail, connectionString?` | 201 với `{id, name, isIsolated}`. 400 nếu input hoặc chuỗi kết nối sai, 404 nếu thiếu tài khoản Active. |
| `POST /api/permissions/scan` | Bearer Host | 200 sau khi bổ sung permission còn thiếu. |

## Tenant Admin

| Method và path | Input | Kết quả |
| --- | --- | --- |
| `GET /api/tenant/roles` | Bearer tenant | 200 với mảng `{id, name, description, permissionIds}`. |
| `GET /api/tenant/roles/{id}` | Role ID | 200 với cùng cấu trúc hoặc 404. |
| `GET /api/tenant/roles/permissions` | Bearer tenant | 200 với mảng quyền Active `{id, code, description}`. |
| `POST /api/tenant/roles` | `roleName, description?, permissionIds?` | 201 với role. 400 khi validation hoặc permission sai. 409 khi trùng tên. |
| `PUT /api/tenant/roles/{id}` | `name?, description?, permissionIds?` | 200 với role. Có thể trả 400, 404 hoặc 409 tùy điều kiện. Null và danh sách rỗng có ý nghĩa khác nhau. |
| `DELETE /api/tenant/roles/{id}` | Role ID | 200, 404 hoặc 409 khi role đang gán. |
| `GET /api/tenant/members` | Bearer tenant | 200 với mảng `{id, userName, email, isTenantAdmin}`. |
| `POST /api/tenant/members` | `email` | 200 khi thêm thành công hoặc đã Active, 404 nếu thiếu tài khoản Active, 409 nếu membership cũ inactive. |
| `GET /api/tenant/members/{userId}/access` | User ID | 200 với `{roleIds, orgIds, defaultOrgId}` hoặc 404. |
| `PUT /api/tenant/members/{userId}/roles` | `roleIds` | 200 sau khi thay tập role. Role ngoài phạm vi trả 400, thiếu membership trả 404. |
| `POST /api/tenant/organizations` | `name, parentId?` | 201 với `{id, name, parentId, level}`. Parent không hợp lệ trả 404, root trùng trả 409. |
| `PUT /api/tenant/organizations/members/{userId}` | `orgIds, defaultOrgId?` | 200 sau khi ghi. Organization không hợp lệ hoặc mặc định ngoài tập gán trả 400. Thiếu membership trả 404. |

## Workspace và danh sách organization

| Method và path | Điều kiện | Kết quả |
| --- | --- | --- |
| `GET /api/tenant/organizations` | Membership Active | 200 với `{organizations, defaultOrgId}`. Mỗi item chứa ID, tên, parent ID, level. |
| `GET /api/tenant/workspace` | Tenant Admin hoặc quyền `TENANTWORKSPACE.SUMMARY` | 200 với `{id, name, canEdit}` của tenant, 403 nếu thiếu quyền. |
| `GET /api/tenant/workspace/organization` | Org scope hợp lệ và Tenant Admin hoặc quyền `TENANTWORKSPACE.ORGANIZATION` | 200 với `{id, name, canEdit}`. `canEdit` phản ánh quyền rename. |
| `PATCH /api/tenant/workspace/organization` | Org scope hợp lệ và Tenant Admin hoặc quyền `TENANTWORKSPACE.RENAMEORGANIZATION`. Body `{name}`. | 200 với trạng thái mới. Tên phải có nội dung và tối đa 200 ký tự theo request model. |
