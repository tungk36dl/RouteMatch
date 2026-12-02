---
version: 0.1.1
status: draft
---

# Mô hình dữ liệu User, Role và tenant

## Master và tenant

| Context | Kết nối | Phạm vi dữ liệu |
| --- | --- | --- |
| `ApplicationDbContext` | `ConnectionStrings:DefaultConnection` | `Users`, `Tenants`, `UserTenants`, `Permissions`. |
| `TenantDbContext` Shared | `ConnectionStrings:SharedTenantConnection` | Chung schema tenant, phân vùng theo `TenantId`. Có thể dùng cùng database vật lý với Master khi cấu hình cùng đích. |
| `TenantDbContext` Isolated | `Tenants.ConnectionString` | Cùng schema tenant trên đích kết nối riêng. TenantId vẫn được ghi và kiểm tra. |

## Bảng và ràng buộc chính

| Bảng | Khóa, quan hệ và nội dung liên quan |
| --- | --- |
| `Users` | PK `Id`. Lưu username, email, hash mật khẩu, hồ sơ và `IsSystemAdmin`. EF dùng bộ lọc Active và chỉ mục email unique. Kiểm tra username trùng nằm trong handler tạo User. |
| `Tenants` | PK `Id`. Có tên, trạng thái và chuỗi kết nối nullable. Null xác định Shared. |
| `UserTenants` | PK `(UserId, TenantId)`, FK sang Users và Tenants với Delete Restrict. Cờ `IsActive`, `IsTenantAdmin` theo từng dòng. |
| `Permissions` | PK `Id`. Mã từ module/action, mô tả, trạng thái và trường audit. Danh mục Active được đọc từ Master. |
| `Roles` | PK `(TenantId, Id)`. Unique `(TenantId, Name)`. `Name` dài tối đa 100 ở SQL, domain áp giới hạn 50. Mô tả nullable tối đa 500 ở SQL. |
| `RolePermissions` | PK `(TenantId, RoleId, PermissionId)`. FK `(TenantId, RoleId)` sang Roles, cascade khi xóa role. PermissionId tham chiếu danh mục Master qua ứng dụng. |
| `UserRoles` | PK `(TenantId, UserId, RoleId)`. FK `(TenantId, RoleId)` sang Roles, delete restrict. UserId liên kết định danh Master qua ứng dụng. |
| `Organizations` | PK `(TenantId, Id)`. FK cha `(TenantId, ParentId)`. Unique index có điều kiện cho root mỗi tenant. `TreePath`, `Level` phục vụ giới hạn truy cập nhánh. |
| `UserOrgs` | PK `(TenantId, UserId, OrgId)`. FK `(TenantId, OrgId)` sang Organizations. Chỉ mục có điều kiện giới hạn một `IsDefault=1` mỗi user–tenant. |

**Ví dụ dữ liệu giả** Cùng tài khoản U có membership ở A và B. Role tên `Kế toán` ở A có khóa `(A, RA)`, role cùng tên ở B có khóa `(B, RB)`. Nếu gán cả hai, UserRoles ghi `(A, U, RA)` và `(B, U, RB)`. Query trong context của A lấy bản ghi A. FK TenantId và RoleId bảo toàn liên kết role trong cùng tenant.

## Lịch sử schema

- Master từng có bảng Role toàn hệ thống. Migration `20261125143223_RemoveLegacyHostRoles` xóa RolePermissions, UserRoles và Roles cũ. Phần `Up` thực hiện các lệnh drop bảng.
- Migration tenant `20261125140050_InitialTenantSchema` tạo Roles, RolePermissions, UserRoles, Organizations, UserOrgs. Migration `20261125141058_EnforceTenantOrganizationRoot` bổ sung ràng buộc root và đổi FK UserRoles sang restrict.
- Kiểm tra `dbo.__EFMigrationsHistory` tại đúng đích kết nối. Nếu Master và Shared cùng database, lịch sử của hai context xuất hiện cùng nơi trong cấu hình hiện tại.
