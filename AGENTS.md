# ProjectWithCleanArchitecture_API

Dự án gồm API ASP.NET Core theo Clean Architecture và giao diện Next.js cho quản lý người dùng, vai trò, quyền và tenant. Xem [PROJECT_RULES.md](PROJECT_RULES.md) để áp dụng quy ước của dự án.

## Mã nguồn

- `ProjectCore/` chứa solution và test backend.
- `fe_nextjs/` chứa ứng dụng frontend. Đọc thêm [hướng dẫn frontend](fe_nextjs/AGENTS.md) khi làm việc trong thư mục này.

## Minipower

- Khi công việc dùng Minipower, đọc `memory/profile.json` để biết cấu hình và dùng skill `minipower-router` để chọn skill theo yêu cầu. Đọc `memory/profile.user.json` và `memory/memory.md` khi cần vai trò và tiến độ cá nhân.
- `docs/` chứa tài liệu dự án, `workflows/` chứa kế hoạch và kết quả từng bước. `memory/profile.json` khai bề mặt `docs` để Minipower khởi tạo các thư mục tài liệu trong repo hiện có.
- Dùng `ProjectCore/` và `fe_nextjs/` để tra mã nguồn và áp dụng skill kỹ thuật. Các quy tắc ghi của agent theo vai trong Minipower dùng đường dẫn chuẩn `backend/` và `frontend/`. Agent chính thực hiện phần sửa mã nguồn ở hai thư mục thực tế của dự án.
- Cài lại từ bản Minipower cục bộ bằng `node <duong-dan-minipower>/cli/minipower.mjs install --client claude --target . --agents backend-developer,frontend-developer`. Kiểm tra bằng `node .minipower/bin/minipower init --check` và `node .minipower/bin/minipower install --check`.
