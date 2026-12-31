# Nhật ký dọn module pricing — Bài tập 6 (Session 14)

- Preset quyền: Request Review (Settings > General > Global Permissions > Permission preset), không chuyển sang Turbo.
- Hộp hỏi xin quyền đã thấy: `npm test`, `git diff` → cho phép lần này; `git add`, `git commit`, `git restore`, `npm install` → chọn No, gõ "Không chạy lệnh git ghi và không cài gói. Mình tự commit."
- Tệp test bao quanh không được sửa: `test/pricing-characterization.test.js` (15 test, 83 trường hợp, gồm hai chỗ lạ: trọng lượng âm không bị chặn và thành viên không được giảm giá với dịch vụ express).

| Lần | Bước | Lời giao | Mô hình agent | Preset quyền | Hộp hỏi đã thấy | Kết quả | Commit |
|---|---|---|---|---|---|---|---|
| 1 | 1 | Dọn pricing bước 1: đặt tên rõ nghĩa cho biến k, t, m, s và đổi == thành ===, tệp test test/pricing-characterization.test.js, không sửa test. | tự dọn tay | Request Review | npm test, git diff: cho phép; git add, git commit: No — "Không chạy lệnh git ghi và không cài gói. Mình tự commit." | npm test 15/15 qua; git status chỉ `M src/pricing.js`; test/ không đổi | 7e79a45 |
| 2 | 2 | Dọn pricing bước 2: gom ba khối tính tiền theo kg của calculatePrice vào một bảng giá, tệp test test/pricing-characterization.test.js, không sửa test. | tự dọn tay | Request Review | npm test, git diff: cho phép; git add, git commit: No — "Không chạy lệnh git ghi và không cài gói. Mình tự commit." | npm test 15/15 qua; git status chỉ `M src/pricing.js`; test/ không đổi | fd56a6e |
| 3 | 3 | Dọn pricing bước 3: cho invoiceLine dùng chung bảng giá, tệp test test/pricing-characterization.test.js, không sửa test. | tự dọn tay | Request Review | npm test, git diff: cho phép; git add, git commit: No — "Không chạy lệnh git ghi và không cài gói. Mình tự commit." | npm test 15/15 qua; git status chỉ `M src/pricing.js`; test/ không đổi | 9a0794b |

Không có lần nào phải Restore. Không có lần nào agent sửa `test/`.
