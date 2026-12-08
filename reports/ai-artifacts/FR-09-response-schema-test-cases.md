# FR-09 — Response Schema / Contract Test Cases

## Giới hạn đặc tả

- API spec §5.1 chỉ nói response là JSON có `discount_amount` và `final_amount`; không nêu status code, kiểu cụ thể, required fields, error schema, Content-Type hoặc rounding.
- README định nghĩa công thức phần trăm/fixed. Kiểu numeric là giả định phù hợp với giá trị tiền và phép tính, cần xác nhận bằng API contract.
- Tất cả schema/error/header expectations ngoài mô tả §5.1 được gắn `[Chuẩn hóa hợp đồng API / Giả định]`.

## Bảng test case

| Test Case ID | Loại kiểm tra Schema | Endpoint & Quy tắc Schema cần xác minh | Tiền điều kiện | Dữ liệu đầu vào | Cấu trúc phản hồi kỳ vọng | Tham chiếu đặc tả / Ghi chú giả định |
|---|---|---|---|---|---|---|
| TC_FR09_SCH_01 | Success Schema | `POST /api/apply-coupon` với coupon percent; JSON object có `discount_amount`, `final_amount`. Schema đề xuất: `{"type":"object","required":["discount_amount","final_amount"],"properties":{"discount_amount":{"type":"number"},"final_amount":{"type":"number"}}}`. | JWT hợp lệ; SAVE10 active/còn hạn, user còn lượt. | Header `Authorization: Bearer {{userJwt}}`<br>Body `{"code":"SAVE10","total_amount":300000,"user_id":1}` | Success status chưa nêu. Body JSON object có hai trường numeric; dự kiến 30000 và 270000 theo formula. | API spec §5.1 nêu hai trường; kiểu `number` và `required` là `[Chuẩn hóa hợp đồng API / Giả định]`; công thức ở README FR-09. |
| TC_FR09_SCH_02 | Success Schema | `POST /api/apply-coupon` với coupon fixed; cùng schema success `discount_amount` và `final_amount` kiểu number. | JWT hợp lệ; BIGBUY active/còn hạn, user còn lượt. | Header `Authorization: Bearer {{userJwt}}`<br>Body `{"code":"BIGBUY","total_amount":500000,"user_id":1}` | Success status chưa nêu; response là JSON object có hai trường numeric; dự kiến 50000 và 450000. | API spec §5.1; required/type/status là `[Chuẩn hóa hợp đồng API / Giả định]`; formula fixed theo README FR-09. |
| TC_FR09_SCH_03 | Error Schema | Coupon không tồn tại: xác định error response contract có cấu trúc JSON object với `message` hoặc `error` là string. | JWT hợp lệ; code không tồn tại. | Body `{"code":"NO_SUCH_CODE","total_amount":300000,"user_id":1}`. | Error status/schema không được spec định nghĩa. Contract đề xuất: JSON object có `message` hoặc `error` kiểu string; không assert mã cụ thể. | `[Chuẩn hóa hợp đồng API / Giả định]`; API spec §5.1 chỉ mô tả response có discount fields. |
| TC_FR09_SCH_04 | Error Schema | Coupon hết hạn hoặc dưới min: kiểm tra body lỗi không phải HTML/plain text và không lộ raw exception. | JWT hợp lệ; dùng `EXPIRED` hoặc SAVE10 dưới min; request độc lập. | Body `{"code":"EXPIRED","total_amount":100000,"user_id":1}`. | Status cụ thể chưa nêu. Nếu contract chuẩn hóa lỗi JSON, response cần JSON object và thông báo string; không assert exact message. | `[Chuẩn hóa hợp đồng API / Giả định]`; lỗi không được mô tả trong API spec §5.1. |
| TC_FR09_SCH_05 | Header Contract | Response thành công của `POST /api/apply-coupon` có `Content-Type` media type `application/json` (cho phép charset). | Có thể thực hiện apply coupon thành công trong QA. | Header JWT hợp lệ; body `{"code":"SAVE10","total_amount":300000,"user_id":1}`. | Assert `Content-Type` chứa `application/json`; parse body thành JSON object. Success status chưa được spec nêu. | API spec §5.1 nói trả cấu trúc JSON nhưng không nêu HTTP header. Header expectation là `[Chuẩn hóa hợp đồng API / Giả định]`. |
| TC_FR09_SCH_06 | Header Contract | Response lỗi của `POST /api/apply-coupon` vẫn có `Content-Type: application/json`, không trả HTML error page. | QA; gửi code không tồn tại hoặc JWT thiếu; xác nhận request đi vào error path. | Body `{"code":"NO_SUCH_CODE","total_amount":300000,"user_id":1}` (hoặc không gửi JWT). | Header chứa `application/json`; body parse được thành JSON object theo error contract nếu đã được thống nhất; status cụ thể chưa nêu. | Error header/body chưa có trong API spec; `[Chuẩn hóa hợp đồng API / Giả định]`. |

## Câu hỏi xác nhận

- Xác nhận status success/error, JSON error shape, Content-Type và kiểu dữ liệu tiền trong response.
- Xác nhận rounding/precision cho percent discount.
- API spec nói response “chứa” hai trường, không cấm trường bổ sung; không áp dụng `additionalProperties: false` khi chưa có contract.
