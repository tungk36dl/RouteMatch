---
version: 0.1.1
status: draft
---

# Kiến trúc User, Role và multi-tenant hiện tại

## Thành phần và ranh giới

| Thành phần | Trách nhiệm trong luồng hiện tại |
| --- | --- |
| Next.js | Trang login và dashboard. Sidebar chọn menu theo phiên. Service gọi API qua Axios. Zustand giữ auth và organization đang chọn, còn phiên theo tab giữ organization trong `sessionStorage`. |
| ASP.NET Core API | Xác thực JWT, kiểm tra header tenant, tải membership và scope organization, chạy authorization và vào controller. Host kiểm policy `HostAdmin`. Tenant Admin được kiểm tra bằng membership hiện hành. |
| Application và Domain | User/Auth dùng các handler MediatR và value object. Seed dùng transaction qua unit of work. Controller tenant thao tác EF qua Master context hoặc tenant context do router mở. |
| Master DB | Chứa danh tính người dùng, tenant, membership, danh mục quyền. Host Admin là cờ trên User. Tenant Admin là cờ trên UserTenant. |
| Tenant DB | Chứa Role, RolePermission, UserRole, cây Organization và UserOrg. Context giữ TenantId, lọc truy vấn, gắn TenantId cho role và gán role, kiểm tra scope khi ghi. |

```mermaid
flowchart LR
    FE["Next.js"] --> API["ASP.NET Core API"]
    API --> Host["Host scope"]
    API --> Tenant["Tenant scope theo JWT và membership"]
    Host --> M["Master context"]
    Tenant --> M
    Tenant --> R["TenantDatabaseRouter"]
    R --> S["Tenant DB Shared"]
    R --> I["Tenant DB Isolated"]
    M --> MDB["Users, Tenants, UserTenants, Permissions"]
    S --> T["Roles, RolePermissions, UserRoles, Organizations, UserOrgs"]
    I --> T
```

## Luồng liên tầng

- **Tạo tài khoản** FE → `UsersController` → `CreateUserHandler` → repository + unit of work → Master `Users`. FE quay về danh sách sau thành công.
- **Bootstrap** API chạy lần lượt Master, Shared và các kết nối Isolated đang hoạt động nếu bật tùy chọn migration. Sau đó có thể seed danh mục quyền và cờ Host Admin trong Master.
- **Đăng ký tenant** Host tạo tenant và gán người quản trị trong Master. Database riêng mới được xét để migration trong lần khởi động kế tiếp.
- **Tạo Role và gán quyền** FE chọn danh sách Permission IDs → API kiểm tra danh mục Active ở Master → ghi dữ liệu scoped trong tenant. Tập role của thành viên nằm trong UserRoles.
- **Dùng Workspace** JWT xác định membership. Middleware kiểm organization khi có header. Workspace kiểm tra mã quyền theo dữ liệu tenant hiện tại, rồi đọc hoặc đổi tên organization hợp lệ.

## Phạm vi phiên và giao diện

| Phiên | Điều kiện phía API | Điểm vào giao diện |
| --- | --- | --- |
| Host Admin | Claim admin hệ thống, phiên Host. JWT phát hành không có tenant ID khi đăng nhập ở phạm vi này. | **Dashboard**, **Users**, **Tenants**. Đồng bộ permission catalog qua API Host. |
| Tenant Admin | Membership Active có `IsTenantAdmin` trong tenant hiện tại. | **Dashboard**, **Tenant Administration** với Organizations, Roles, Members. |
| Thành viên tenant | Membership Active, permission và organization phù hợp với thao tác. | **Dashboard**, workspace và lựa chọn organization được phép. |

