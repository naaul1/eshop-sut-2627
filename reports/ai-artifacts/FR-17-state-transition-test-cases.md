# FR-17 — State Transition Test Cases

## Phạm vi và giả định

- Mô hình tối thiểu có căn cứ từ FR-17 CRUD: `Không tồn tại` → `Tồn tại` khi thêm; `Tồn tại` → `Không tồn tại` khi xóa; có thể xem danh sách qua `GET /api/coupons`.
- FR-17 không mô tả cập nhật coupon, sử dụng coupon, hủy xóa, hay status/body phản hồi. Không dựng các trạng thái này; mọi kỳ vọng chưa nêu được đánh dấu `[Giả định]` hoặc ghi là cần xác nhận.
- Dùng admin JWT giả lập `{{adminJwt}}`, mã `TET2025` chưa tồn tại và `SAVE10` là fixture độc lập. Chạy riêng từng ca trên local/QA, không dùng dữ liệu production.
- Các ca chưa chạy: kết quả thực tế `Chưa thực thi`, trạng thái `NOT RUN`.

## Bảng test case

| Test Case ID | Loại chuyển trạng thái | Trạng thái & Mục tiêu | Tiền điều kiện | Chuỗi bước & Dữ liệu đầu vào (Request Steps / Body) | Kết quả kỳ vọng | Kết quả thực tế | Trạng thái | Tham chiếu đặc tả / Giả định |
|---|---|---|---|---|---|---|---|---|
| TC_FR17_ST_01 | Valid State Transition | Không tồn tại → Tồn tại; thêm coupon mới. | Admin JWT hợp lệ; `TET2025` chưa tồn tại. | 1. `POST /api/admin/coupons`, Authorization `Bearer {{adminJwt}}`.<br>Body `{"code":"TET2025","type":"percent","discount_value":15,"min_order_amount":200000,"expired_at":"2099-12-31","max_uses_per_user":1}` | Coupon được tạo. Status và response body chưa được đặc tả. | Chưa thực thi | NOT RUN | README FR-17; API spec §5.4. |
| TC_FR17_ST_02 | Valid State Transition | Tồn tại → Tồn tại; xem danh sách có coupon mới. | TC_FR17_ST_01 đã tạo coupon; admin JWT hợp lệ. | 1. `GET /api/coupons`, Authorization `Bearer {{adminJwt}}`. | Danh sách có coupon `TET2025`; cấu trúc response chưa được đặc tả. Kỳ vọng hiển thị sau tạo là `[Giả định]` từ yêu cầu CRUD. | Chưa thực thi | NOT RUN | README FR-17: Admin có thể xem; API spec §5.4. |
| TC_FR17_ST_03 | Invalid State Transition | Tồn tại → Tồn tại; thử tạo mã trùng. | Coupon `TET2025` đã tồn tại; admin JWT hợp lệ. | 1. Gửi lại `POST /api/admin/coupons` với body `{"code":"TET2025","type":"percent","discount_value":15,"min_order_amount":200000,"expired_at":"2099-12-31","max_uses_per_user":1}`. | Không tạo bản ghi có `code` trùng; phản hồi lỗi/status chưa được đặc tả. | Chưa thực thi | NOT RUN | README FR-17 yêu cầu `code` duy nhất; lỗi cụ thể chưa nêu. |
| TC_FR17_ST_04 | Valid State Transition | Tồn tại → Không tồn tại; xóa coupon. | `TET2025` tồn tại; xác định `{{couponId}}` từ dữ liệu fixture/response thực tế; admin JWT hợp lệ. | 1. `DELETE /api/admin/coupons/{{couponId}}`, Authorization `Bearer {{adminJwt}}`. | Coupon bị xóa; status/body chưa được đặc tả. | Chưa thực thi | NOT RUN | README FR-17; API spec §5.4. |
| TC_FR17_ST_05 | Valid State Transition | Không tồn tại sau xóa; xác nhận coupon không còn trong danh sách. | TC_FR17_ST_04 đã xóa `TET2025`; admin JWT hợp lệ. | 1. `GET /api/coupons`, Authorization `Bearer {{adminJwt}}`. | Danh sách không còn `TET2025`; dạng response chưa được đặc tả. Kỳ vọng hiệu lực xóa là `[Giả định]`. | Chưa thực thi | NOT RUN | README FR-17: Admin có thể xóa/xem; API spec §5.4. |
| TC_FR17_ST_06 | Invalid State Transition | Không tồn tại → Không tồn tại; thử xóa lại cùng ID. | TC_FR17_ST_04 đã xóa coupon; giữ lại `{{couponId}}`; admin JWT hợp lệ. | 1. Gửi lại `DELETE /api/admin/coupons/{{couponId}}`, Authorization `Bearer {{adminJwt}}`. | Không tạo coupon mới; quy tắc idempotency, status và error body chưa được nêu, cần xác nhận trước khi đặt assertion. | Chưa thực thi | NOT RUN | API spec §5.4 chỉ nêu endpoint xóa; hành vi xóa ID không tồn tại chưa đặc tả. |
| TC_FR17_ST_07 | Valid State Transition | Không tồn tại → Tồn tại; tạo lại mã đã xóa. | `TET2025` đã bị xóa; admin JWT hợp lệ. | 1. `POST /api/admin/coupons`, Authorization `Bearer {{adminJwt}}`.<br>Body `{"code":"TET2025","type":"fixed","discount_value":50,"min_order_amount":0,"expired_at":"2099-12-31","max_uses_per_user":1}` | Kết quả phụ thuộc định nghĩa “duy nhất” sau xóa (unique trên bản ghi hiện hành hay lịch sử); chưa thể kết luận, cần làm rõ trước khi assert. | Chưa thực thi | NOT RUN | README FR-17 nói `code` duy nhất; phạm vi uniqueness sau xóa chưa nêu. |
| TC_FR17_ST_08 | Valid State Transition | Xóa một coupon không làm thay đổi coupon khác. | `TET2025` và `SAVE10` đều tồn tại; admin JWT hợp lệ; xác định ID của `TET2025`. | 1. `DELETE /api/admin/coupons/{{tetCouponId}}`, Authorization `Bearer {{adminJwt}}`.<br>2. `GET /api/coupons`, Authorization `Bearer {{adminJwt}}`. | `TET2025` không còn và `SAVE10` vẫn còn. Tính cô lập theo ID là `[Giả định]`; response schema chưa được nêu. | Chưa thực thi | NOT RUN | README FR-17 cho phép xóa coupon; tính không ảnh hưởng coupon khác cần xác nhận. |

## Coverage và câu hỏi mở

- Bao phủ tạo, xem sau tạo, chặn mã trùng, xóa, xem sau xóa, xóa lặp, tạo lại mã sau xóa và ảnh hưởng tới coupon không liên quan.
- State machine chỉ phản ánh vòng đời tạo/xóa được công bố. Không có API cập nhật coupon trong FR-17; API spec cũng không nêu trạng thái sử dụng/khóa coupon.
- Cần xác nhận tính duy nhất có áp dụng cho coupon đã xóa không, semantics khi xóa ID không tồn tại, status/body cho từng chuyển tiếp, và schema danh sách.
