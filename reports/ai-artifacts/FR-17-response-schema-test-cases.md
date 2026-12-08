# FR-17 — Response Schema / Contract Test Cases

## Giới hạn đặc tả

- API spec §5.4 cung cấp request body cho `POST /api/admin/coupons`, nêu `GET /api/coupons` và `DELETE /api/admin/coupons/:id`, nhưng không công bố status code, response headers, response body/JSON shape hoặc schema lỗi cho các endpoint.
- README FR-17 quy định hành vi CRUD và các ràng buộc dữ liệu đầu vào, không quy định response contract. Không thể viết JSON Schema cụ thể hoặc assertion status/header mà không chuẩn hóa hợp đồng.
- Mỗi ca dưới đây là mục xác minh/đề nghị chốt response contract; hiện chưa có assertion response khả thi. Các yêu cầu đề xuất mang nhãn `[Chuẩn hóa hợp đồng API / Giả định]`.
- Các ca chưa chạy: kết quả thực tế `Chưa thực thi`, trạng thái `NOT RUN`.

## Bảng test case

| Test Case ID | Loại kiểm tra Schema | Endpoint & Quy tắc Schema cần xác minh | Tiền điều kiện | Dữ liệu đầu vào | Kết quả kỳ vọng / Contract cần chốt | Kết quả thực tế | Trạng thái | Tham chiếu đặc tả / Ghi chú giả định |
|---|---|---|---|---|---|---|---|---|
| TC_FR17_SCH_01 | Success Response | `POST /api/admin/coupons`: xác định status thành công, media type, JSON shape, required fields và type cho coupon được tạo. | Admin JWT hợp lệ; `TET2025` chưa tồn tại. | Body mẫu hợp lệ: `{"code":"TET2025","type":"percent","discount_value":15,"min_order_amount":200000,"expired_at":"2099-12-31","max_uses_per_user":1}`. | Chưa có schema/status để assert. Đề nghị công bố JSON Schema thành công, gồm required/type/enum và có hay không `id`; đề nghị là `[Chuẩn hóa hợp đồng API / Giả định]`. | Chưa thực thi | NOT RUN | API spec §5.4 chỉ nêu request body; không mô tả response. |
| TC_FR17_SCH_02 | List Response | `GET /api/coupons`: xác định status, media type, top-level shape (array hay object), coupon item fields và types. | Có ít nhất một coupon; admin JWT hợp lệ. | `GET /api/coupons`, Authorization `Bearer {{adminJwt}}`. | Chưa có schema/status để assert. Không giả định response là array hay xác định fields; cần chuẩn hóa trước. | Chưa thực thi | NOT RUN | API spec §5.4 nêu endpoint/header, không mô tả response. |
| TC_FR17_SCH_03 | Delete Response | `DELETE /api/admin/coupons/:id`: xác định status thành công, body có rỗng hay JSON, media type và headers. | Coupon QA tồn tại; admin JWT hợp lệ. | `DELETE /api/admin/coupons/{{couponId}}`, Authorization `Bearer {{adminJwt}}`. | Chưa có schema/status để assert. Quy định rõ response rỗng hay có JSON là `[Chuẩn hóa hợp đồng API / Giả định]`. | Chưa thực thi | NOT RUN | API spec §5.4 chỉ nêu endpoint, không mô tả response. |
| TC_FR17_SCH_04 | Validation Error Response | Lỗi tạo coupon khi `type` không thuộc enum được công bố: xác định status, JSON shape, required fields và types của lỗi. | Admin JWT hợp lệ; mã test chưa tồn tại. | `POST /api/admin/coupons` với `{"code":"TET2025","type":"other","discount_value":15,"min_order_amount":200000,"expired_at":"2099-12-31","max_uses_per_user":1}`. | Error status/body/schema chưa được đặc tả; không assert tên trường `message`/`error` hay mã lỗi. Cần chuẩn hóa `[Chuẩn hóa hợp đồng API / Giả định]`. | Chưa thực thi | NOT RUN | README FR-17 enum `percent`/`fixed`; API spec không mô tả error response. |
| TC_FR17_SCH_05 | Duplicate Error Response | Lỗi tạo `code` đã tồn tại: xác định status, JSON error shape và có field nào chỉ ra vi phạm uniqueness. | `TET2025` đã tồn tại; admin JWT hợp lệ. | POST body hợp lệ trùng `code=TET2025`. | Chưa có error schema/status để assert; không suy đoán HTTP status hoặc exact message. Cần chuẩn hóa `[Chuẩn hóa hợp đồng API / Giả định]`. | Chưa thực thi | NOT RUN | README FR-17 yêu cầu `code` duy nhất; error contract không được công bố. |
| TC_FR17_SCH_06 | Authorization Error Response | Từ chối request quản trị khi thiếu/không hợp lệ token: xác định status, media type và error body. | Coupon fixture QA; không dùng token thật. | Gọi `POST /api/admin/coupons` không có Authorization hoặc với `Bearer not-a-valid-jwt`; dùng body hợp lệ. | Error status/schema chưa được đặc tả. Cần chốt JSON error contract, nếu có; đây không phải assertion hiện hành. | Chưa thực thi | NOT RUN | README FR-12, SEC-02/03; API spec không nêu response lỗi. |
| TC_FR17_SCH_07 | Header Contract | Response thành công và lỗi của các coupon endpoints: xác định `Content-Type`, JSON parseability và quy tắc body rỗng cho DELETE. | Thực hiện được một request success và một request error trên local/QA. | Gọi lần lượt POST/GET/DELETE với fixture; không cần payload bổ sung. | Spec không nêu media type/header. Không thể assert `application/json` hoặc body JSON cho đến khi hợp đồng được xác nhận; đề nghị là `[Chuẩn hóa hợp đồng API / Giả định]`. | Chưa thực thi | NOT RUN | API spec §5.4 không định nghĩa response headers. |

## Câu hỏi xác nhận

- Công bố status code và response schema thành công cho POST, GET, DELETE; xác định rõ danh sách coupon là array hay object và field nào được trả về.
- Công bố schema/status lỗi cho validation, duplicate code, unauthorized/forbidden và ID không tồn tại.
- Xác nhận `Content-Type`, charset, response body của DELETE và chính sách field mở rộng; hiện không áp dụng `additionalProperties: false`.
