---
version: 0.1.1
status: draft
---

# Khởi tạo, migration và kiểm tra tenant

## Cấu hình

| Cấu hình | Giá trị cần khai báo |
| --- | --- |
| `ConnectionStrings:DefaultConnection` | Kết nối SQL Server tới Master DB. |
| `ConnectionStrings:SharedTenantConnection` | Kết nối phục vụ tenant Shared. Có thể trỏ đến cùng đích SQL Server với Master hoặc một database riêng dùng chung. |
| `DatabaseMigration:RunOnStartup` | Đặt `true` để áp migration lúc API khởi động. Khi giá trị cấu hình hiệu lực không có, mã dùng `IsDevelopment()` làm mặc định. |
| `AdminSeed:RunOnStartup` | Đặt `true` để seed Host Admin và catalog quyền. |
| `AdminSeed:UserName`, `Email`, `Password`, `FullName` | Có thể dùng biến `ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_FULLNAME` tương ứng. FullName tùy chọn. |
| `JwtSettings`, `NEXT_PUBLIC_API_URL` | Cấu hình ký/kiểm JWT ở API và URL API ở FE theo môi trường. |

## Khởi tạo và xác nhận

1. Cấu hình kết nối Master và Shared nếu sử dụng Shared. Bật migration và seed cho lần khởi tạo. API migrate Master → Shared nếu có cấu hình → Isolated của các tenant Active, sau đó seed chạy nếu được bật. Startup chờ các bước này hoàn tất trước khi chạy pipeline.
2. Seed thực hiện trong transaction. Seed thêm permission còn thiếu, tạo tài khoản Host Admin hoặc đánh dấu admin trên user active có username và email khớp cấu hình. Nếu tài khoản đã tồn tại thì nhánh seed giữ hash mật khẩu hiện tại. Nếu email không khớp, seed báo lỗi và rollback.
3. Đăng nhập bằng Host Admin. Dùng **Users** tạo tài khoản người phụ trách rồi vào **Tenants** để tạo tenant. Sau khi đăng ký Isolated, khởi động lại API với migration bật để kết nối mới được đưa vào tập đích. Đăng nhập bằng Tenant Admin, tạo organization hoặc role từ **Tenant Administration**.
4. Đối chiếu log startup `Applying Master DB migrations`, `Applying Shared Tenant DB migrations` hoặc `Applying Isolated Tenant DB migrations for tenant {TenantId}` theo cấu hình. Seed thành công ghi `Host Admin and permission catalog initialized`.

## Chẩn đoán theo triệu chứng

| Triệu chứng | Đối chiếu |
| --- | --- |
| Host Admin thấy Users và Tenants | Sidebar đọc cờ Host. Dùng tài khoản có membership Tenant Admin trong tenant để mở mục **Tenant Administration**. |
| Master thiếu bảng Roles | Đối chiếu đích của `TenantDbContext` và lịch sử migration xóa Role Host cũ. Với Isolated, xem database trong kết nối tenant. Với Shared, xem đích của cấu hình Shared. |
| Isolated mới có trong danh sách, database còn trống | POST chỉ ghi Master. Đối chiếu lần khởi động chạy migration kế tiếp và bảng lịch sử ở đích Isolated. |
| API báo thiếu Shared connection | Gán `SharedTenantConnection` đúng môi trường và áp schema tenant cho đích đó. |
| Đăng nhập có nhiều tenant | Chọn tenant trong biểu mẫu và gửi lại. Khi cần quản lý role, kiểm tra membership của tenant đã chọn có cờ quản trị. |
| Refresh thất bại sau khi restart | Refresh token nằm trong bộ nhớ tiến trình. Đăng nhập lại để cấp phiên mới. |

Chạy truy vấn chỉ đọc trong database đang kiểm tra.

```sql
SELECT DB_NAME() AS DatabaseName;
SELECT SCHEMA_NAME(schema_id) AS SchemaName, name AS TableName
FROM sys.tables
ORDER BY SchemaName, TableName;

IF OBJECT_ID(N'dbo.__EFMigrationsHistory', N'U') IS NOT NULL
    SELECT MigrationId, ProductVersion
    FROM dbo.__EFMigrationsHistory
    ORDER BY MigrationId;
```

## Kiểm thử

Để bắt đầu kiểm thử, chuẩn bị URL cổng quản trị, URL API và tài khoản mẫu cho các phiên Host Admin, Tenant Admin, thành viên. Dùng tenant mẫu và database kiểm thử cho các bước tạo, đổi tên hoặc xóa.

1. Dùng Host Admin tạo tài khoản mẫu và đăng ký tenant. Kiểm tra bằng [kịch bản User](../../iam/users/tc.md).
2. Dùng Tenant Admin tạo vai trò, gán quyền và thử với một thành viên. Kiểm tra bằng [kịch bản Role](../../iam/roles/tc.md).
3. Kiểm tra việc chọn tenant khi đăng nhập, chọn đơn vị giữa hai tab và cô lập dữ liệu giữa các tenant. Nếu có quyền đọc SQL Server, dùng truy vấn ở trên để đối chiếu schema tại đích Shared và Isolated. Xem [kịch bản multi-tenant](../../tenancy/tenant-access/tc.md).
