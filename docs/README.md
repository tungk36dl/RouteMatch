# Hồ sơ tài liệu dự án

Bộ tài liệu mô tả cách quản lý tài khoản, phân quyền và vận hành nhiều tenant. Người dùng có thể bắt đầu từ cột **Luồng thao tác**. Tester có thể dùng **Tiêu chí** và **Kiểm thử** để đối chiếu trên giao diện hoặc qua API.

## User, Role và multi-tenant

| Nghiệp vụ | Quy tắc | Luồng thao tác | Chức năng | Tiêu chí | Kiểm thử |
| --- | --- | --- | --- | --- | --- |
| User | [BR](iam/users/br.md) | [UC](iam/users/uc.md) | [FR](iam/users/fr.md) | [AC](iam/users/ac.md) | [TC](iam/users/tc.md) |
| Role và Permission | [BR](iam/roles/br.md) | [UC](iam/roles/uc.md) | [FR](iam/roles/fr.md) | [AC](iam/roles/ac.md) | [TC](iam/roles/tc.md) |
| Tenant, membership và organization | [BR](tenancy/tenant-access/br.md) | [UC](tenancy/tenant-access/uc.md) | [FR](tenancy/tenant-access/fr.md) | [AC](tenancy/tenant-access/ac.md) | [TC](tenancy/tenant-access/tc.md) |

- [Kiến trúc và phạm vi Host/Tenant](_shared/sad/04-cac-goc-nhin-kien-truc.md)
- [Danh mục endpoint và payload](_shared/api/04-danh-muc-endpoint.md)
- [Mô hình dữ liệu Master, Shared và Isolated](_shared/db/03-mo-hinh-logic-du-lieu-mau.md)
- [Hướng dẫn khởi tạo và kiểm tra tenant](_shared/runbook/01-seed-migration-tenant.md)

**Tenant** là không gian làm việc riêng trong hệ thống. **Thành viên** là tài khoản được đưa vào tenant. Trong mỗi tenant, **vai trò (Role)** là tập quyền được gán cho thành viên, còn **đơn vị tổ chức (Organization)** xác định nhánh mà thành viên có thể truy cập.

## Trekking MVP

- [Phạm vi, tác nhân và quyền theo trạng thái](_shared/brd/14-trekking-mvp.md)
- [Danh mục tính năng và bộ BR, UC, FR, AC, TC](trekking/README.md)
- [Các quyết định nghiệp vụ](trekking/decisions.md)

## Cấu trúc

Frontmatter dùng ID và quan hệ truy vết theo Docgraph.

```text
docs/
├── _shared/                  # tài liệu dùng chung — PM nắm đầu mục, các vai viết nội dung
│   ├── vision/ · stakeholder/ · brd/            # DOC-01 · 02 · 03
│   ├── sad/ · integration/ · db/ · api/ · nfr/  # DOC-08 · 10 · 11 · 12 · 13
│   ├── wbs/ · project-plan/                     # DOC-14 · 15
│   ├── deploy/ · runbook/                       # DOC-17 · vận hành
│   ├── guide/user-guide/ · guide/admin-guide/   # hướng dẫn bàn giao
│   ├── adr/ · changes/ · incidents/ · presales/ # mỗi mục một file, không cần _index
│   └── doc-registry.md                          # bảng tổng — sinh tự động từ các _index.md
├── _governance/              # quy tắc riêng dự án: lessons · business-glossary · doc-versioning
├── _template/feature/        # khuôn một feature: br · uc · fr · ac · nfr · sad · tc
└── {module}/                 # mỗi module một folder (không bắt đầu bằng `_`)
    └── {feature}/            # copy từ _template/feature/
        └── br.md · uc.md · fr.md · ac.md · nfr.md · sad.md · tc.md
```

| Folder | Nội dung | Ai ghi |
|--------|----------|--------|
| `_shared/<tài liệu>/` | Mỗi tài liệu một folder, mỗi mục một file `NN-slug.md`; đầu mục ở `_index.md` (khuôn `TPL-doc-index`) | `_index.md`: PM · file mục: vai được giao, chưa giao thì `writer_default` |
| `_shared/doc-registry.md` | Bảng tổng mọi tài liệu — **không ghi tay** | máy (sinh từ `_index.md`) |
| `_governance/` | [Sổ bài học](_governance/lessons.md) · [business glossary](_governance/business-glossary.md) · [doc versioning](_governance/doc-versioning.md) · `*-convention.md` riêng dự án | người (agent đề xuất) |
| `{module}/{feature}/` | Artifact theo feature, frontmatter `id` · `kind` · `module` · `feature` · `version` · `status` · `traces` | theo `kind`: BA (br/uc/fr/ac/nfr) · SA (sad) · QC (tc) |

DOC-NN sống ở đâu: `rules.json → doc_paths` (vd DOC-06 → `docs/{module}/*/fr.md`, DOC-03 → `docs/_shared/brd/`). Prototype (DOC-19) ở `design/{module}/`, ngoài `docs/`.

## Cách dùng

1. **Tạo module** — tạo folder `docs/{module}/` (viết thường, không tiền tố). Mã module viết hoa (`{MOD}`, 3–6 ký tự) dùng trong ID.
2. **Tạo feature** — copy `_template/feature/` → `docs/{module}/{feature}/`, chỉ giữ file cần dùng.
3. **Quy ước ID** — `{MOD}-{BR|UC|FR|AC|NFR|CMP|TC}-NNN`; sau khi sửa file gọi `docgraph_index` để index lại.
4. **Tài liệu dùng chung** — PM thêm / gán mục trong `_index.md`; vai được giao viết file mục cạnh nó.

## Thay đổi

Sửa tại chỗ: cập nhật nội dung, tăng `version` trong frontmatter, `docgraph_impact` để báo các vai bị kéo theo. CR (`_shared/changes/`) chỉ mở khi người yêu cầu.
