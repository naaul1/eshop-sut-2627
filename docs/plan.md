# Kế hoạch cải thiện bộ kiểm thử Playwright

Mục tiêu: giảm hardcode trong test, gọn kết quả trên terminal, bổ sung quy trình đo flaky và viết lại phần lý thuyết trong `docs/report.md` cho người mới.

## 1. Tách dữ liệu và hardcode khỏi spec

- Tạo `tests/data/users.json`: mật khẩu dùng chung, mật khẩu sai, email sai, tài khoản admin.
- Tạo `tests/data/products.json`: danh sách sản phẩm mẫu kèm id, tên, giá.
- Tạo `tests/data/coupons.json`: các case coupon, thông báo mong đợi và tổng tiền mong đợi.
- Tạo `tests/data/test-data.ts`: đọc các file JSON, tính tổng giỏ hàng, tổng sau giảm giá, URL API/admin, timeout, payload XSS, địa chỉ giao hàng và hàm định dạng tiền.
- Thêm `uniqueEmail(prefix)` vào `tests/support/auth.ts` để không lặp công thức tạo email trong từng spec.
- Thêm `applyThrottleFromEnv(page, fallbackMs)` vào `tests/support/throttle.ts` để gom logic đọc `THROTTLE_MS`.
- Cập nhật các spec `login`, `lockout`, `add-to-cart`, `checkout`, `sc01`, `sc02`, `sc03` để dùng dữ liệu từ `tests/data` thay cho literal.
- Giữ nguyên số lượng test và kết quả pass/fail có chủ đích của các test `FIND-*`.
- Chạy lại một số spec để xác nhận dữ liệu mới không làm đổi hành vi.

## 2. Terminal chỉ in tổng quan theo file

- Thêm reporter `tests/support/file-summary-reporter.ts`.
- Reporter tổng hợp kết quả cuối của từng test theo file, in số pass, fail, skip và thời gian chạy.
- Không in stack trace, vị trí assertion hay attachment.
- Cấu hình `playwright.config.ts` dùng reporter này cùng reporter HTML.
- Ẩn log khởi động của `webServer` bằng `stdout: 'ignore'`, vẫn giữ `stderr` để thấy lỗi khởi động.
- Chạy thử một test pass và một test fail để kiểm tra terminal chỉ còn tổng quan; chi tiết nằm trong `playwright-report/index.html`.

## 3. Bổ sung quy trình kiểm tra flaky test

- Kiểm tra hiện trạng: `retries` đang là 0, chưa có lệnh chạy lặp và chưa có tài liệu riêng về flaky.
- Cho phép bật retry qua biến môi trường `PLAYWRIGHT_RETRIES`, mặc định vẫn là 0 để không che lỗi của SUT.
- Cho phép đổi số worker qua `PLAYWRIGHT_WORKERS` khi cần đo tranh chấp dữ liệu.
- Thêm script `npm run test:flaky` dùng `--repeat-each=3 --retries=2`.
- Ghi vào `docs/report.md`: định nghĩa flaky, nguyên nhân thường gặp, cách phát hiện và cách xử lý bằng Playwright (auto-wait, web-first assertion, retry, repeat-each, trace, video, worker, timeout).
- Ghi rõ cách chạy cho một spec hoặc một nhóm test cụ thể, tránh chạy lặp toàn bộ các test `FIND-*`.

## 4. Thêm phần lý thuyết chung sau Quy trình thực hiện

- Thêm mục `Các nội dung của kiểm thử tự động` sau mục `Quy trình thực hiện`.
- Trình bày: locator và thứ tự ưu tiên, POM và trách nhiệm từng lớp, fixture và vòng đời, data-driven testing, flaky test, các nguyên tắc viết test độc lập và dễ bảo trì.
- Viết cho sinh viên mới học kiểm thử: giải thích ngắn, có ví dụ, tránh thuật ngữ không cần thiết.
- Phần nào chỉ có thể giải thích bằng Playwright thì đặt sau mục `Cách cài đặt` của Playwright.

## 5. Bổ sung và biên tập phần lý thuyết từ N3

- Dùng `docs/N3 - Slide.md` để bổ sung mô hình kim tự tháp kiểm thử, V-model, tiêu chí nên và không nên tự động hóa.
- Làm rõ quy trình 9 bước, vai trò của E2E trong tổng thể các tầng test.
- Giữ bảng keyword nhưng giải thích dễ hiểu hơn, thêm ví dụ gắn với EShop.
- Rà lại bảng so sánh công cụ, sửa lỗi chính tả và câu tối nghĩa.
- Cập nhật mục lục, số thứ tự và liên kết neo sau khi thêm mục mới.

## 6. Chuẩn hóa văn phong cho `docs/report.md`

- Dùng tiếng Việt có dấu, câu ngắn, hạn chế từ chuyên môn khi không cần thiết.
- Bỏ ký tự trang trí không có trên bàn phím: mũi tên, em dash, bullet đặc biệt, emoji.
- Dùng dấu gạch ngang thường và dấu ba chấm thông thường.
- Kiểm tra lại toàn bộ mục mới, không để lặp ý hoặc lan man.

## Thứ tự commit

1. `add: plan for test data, reporter and theory updates`
2. `update: move Playwright test data out of specs`
3. `update: print only per-file Playwright summary`
4. `update: add flaky test workflow`
5. `update: expand report theory and Playwright guide`
