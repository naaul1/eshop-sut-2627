---
name: api-testing
description: 'Phân tích README.md và api_specification.md để thiết kế bộ API test case theo Equivalence Partitioning/BVA, State Transition, Security và Response Schema; xuất các bảng Markdown riêng và workbook Excel có cột Audit, Reason để trống.'
argument-hint: 'Cung cấp đường dẫn README.md, api_specification.md, mã FR/API trong phạm vi (nếu muốn giới hạn), số lượng test case hoặc định dạng đầu ra bổ sung.'
user-invocable: true
---

# API Testing

## Mục tiêu

Từ `README.md` và `api_specification.md`, tạo bộ test case API có thể rà soát và chuyển thành Postman/Newman checks. Tách bốn nhóm kỹ thuật thành các file Markdown độc lập và tạo một workbook `.xlsx` với mỗi file trong một sheet cùng hai cột trống `Audit`, `Reason`.

## Đầu vào

- `README.md`: yêu cầu chức năng, yêu cầu bảo mật (ví dụ `SEC-01`–`SEC-07`), phạm vi và quy tắc nghiệp vụ.
- `api_specification.md`: endpoint, method, path/query/header/body, kiểu dữ liệu, ràng buộc, phản hồi/status code được công bố.
- Nếu người dùng không giới hạn chức năng, xem xét toàn bộ APIs và các yêu cầu áp dụng. Khi repository không có các file ở thư mục gốc, tìm đúng file tương ứng trong workspace; nếu có nhiều ứng viên hoặc phạm vi không xác định, hỏi người dùng trước khi sinh bộ lớn.
- Có thể nhận thêm yêu cầu về mã FR, endpoint, số lượng ca, ngôn ngữ, hoặc kỹ thuật. Tuân thủ giới hạn người dùng nêu; không tạo ca giả chỉ để đạt số lượng.

## Nguyên tắc bắt buộc

1. Đọc cả hai tài liệu trước khi sinh test. Tạo traceability giữa từng ca và endpoint/điều khoản nguồn.
2. Không bịa tham số, kiểu dữ liệu, enum, giới hạn, tiền điều kiện, hành vi, HTTP status, response body, security control hoặc thông báo lỗi. Đánh dấu `[Giả định]` hoặc `[Chuẩn hóa hợp đồng API / Giả định]` tại tham chiếu khi cần thể hiện kỳ vọng ngoài tài liệu.
3. Nếu yêu cầu từ README và API spec mâu thuẫn, ghi rõ mâu thuẫn và đặt câu hỏi mở; không ưu tiên ngầm một nguồn.
4. Phân biệt test design với test execution. Khi chưa chạy trên SUT, ghi kết quả thực tế là `Chưa thực thi`/`—` và trạng thái `NOT RUN`; không ghi PASS/FAIL hay suy ra kết quả runtime.
5. Giữ các bước độc lập, đầu vào cụ thể, tiền điều kiện có thể chuẩn bị và expected result có căn cứ. Mặc định dùng one-factor-at-a-time với dữ liệu chuẩn hợp lệ cho các biến còn lại, trừ khi yêu cầu có chủ đích kiểm tra kết hợp hoặc state transition.
6. Với security test design, chỉ nhắm môi trường local/QA được cho phép. Không thực thi test, không tạo vòng lặp tấn công, không cung cấp quy trình vét cạn hay payload khai thác có thể gây hại. Dùng kiểm tra cấu hình, code/config review hoặc canary không thực thi; giới hạn thử nghiệm có thể ảnh hưởng hệ thống và ghi điều kiện dừng. Không yêu cầu người dùng tiết lộ token/credential thật.
7. Không đưa dữ liệu cá nhân, mật khẩu thật, token thật hoặc bí mật vào file/artifact. Dùng dữ liệu test giả và placeholder động như `{{token}}`.

## Quy trình

### 1. Khảo sát requirement và API contract

- Đọc toàn bộ `README.md` và `api_specification.md`, không chỉ đoạn trích trong prompt.
- Xác định mã FR, user/system state, yêu cầu SEC, các endpoint liên quan và method.
- Lập danh sách đầu vào theo vị trí: path, query, header, từng trường body; xác định kiểu/constraint chỉ khi nguồn nêu.
- Lập danh sách response success/error và headers chỉ từ contract được ghi rõ.
- Ghi những điểm thiếu (required/null/empty, giới hạn, token lifetime, mã lỗi, schema, auth) thành câu hỏi hoặc giả định; không lấp bằng quy ước cá nhân.

### 2. Thiết kế Equivalence Partitioning và Boundary Value Analysis

Tạo một file cho từng nhóm:

`reports/ai-artifacts/<FR>-data-partition-boundary-test-cases.md`

- Bao phủ valid/invalid partitions cho mọi đầu vào được khai báo: missing, `null`, empty, whitespace-only, sai kiểu/structure, format, enum và quan hệ giữa biến khi thích hợp.
- Bao phủ biên chỉ khi giới hạn được nguồn xác định. Với min/max được nêu, chọn min/max hợp lệ và các điểm lân cận phù hợp (`min-1`, `min`, `min+1`, `max-1`, `max`, `max+1`). Không tự đặt độ dài, giá trị số hoặc format.
- Không có ngưỡng thì ghi “không thể thiết kế BVA cụ thể vì spec chưa nêu giới hạn”; không dùng một con số tùy ý.
- Không thêm path/query/header test nếu API không khai báo tham số ở vị trí đó.
- Tránh trùng ý tưởng; mỗi lớp xác định được có đại diện hoặc ghi rõ vì sao chưa tạo được.
- Số lượng test case mong muốn: 12 đến 15

### 3. Thiết kế State Transition test cases

Tạo:

`reports/ai-artifacts/<FR>-state-transition-test-cases.md`

- Dựng state machine chỉ từ luồng và trạng thái trong README/spec hoặc yêu cầu trực tiếp của người dùng.
- Bao phủ các chuyển tiếp hợp lệ, chuyển tiếp bị cấm, nhảy cóc, lặp/replay, thay thế/ghi đè, liên kết giữa identity và token/record, cùng hiệu ứng sau chuyển trạng thái khi có căn cứ.
- Mỗi ca nhiều bước phải ghi thứ tự request, body cụ thể, dữ liệu response cần lưu bằng placeholder và trạng thái ban đầu.
- Expected status/body của chuyển tiếp chưa đặc tả phải ghi rõ giả định; không đoán status code.
- Nếu không có luồng trạng thái trong phạm vi, không tự dựng state machine; ghi lý do/coverage rỗng trong file.
- Số lượng test case mong muốn: 8 đến 10

### 4. Thiết kế Security test cases

Tạo:

`reports/ai-artifacts/<FR>-security-test-cases.md`

- Đối chiếu từng security requirement có trong README với endpoint/behavior phù hợp. Ghi rõ các SEC không áp dụng trực tiếp và API cần test riêng nếu xác định được.
- Bao phủ rủi ro liên quan như authentication/authorization boundary, enumeration, sensitive data exposure, rate limiting, credential/token lifecycle, injection handling, password storage/policy và output encoding khi liên quan.
- Chỉ tạo test design không phá hoại. Với các nội dung yêu cầu exploit/vét cạn, chuyển thành kiểm tra phòng thủ có giới hạn, kiểm tra code/config hoặc canary vô hại; nêu điều kiện môi trường/giới hạn và không tự chạy.
- Đánh dấu mọi expected behavior chưa có trong tài liệu bằng `[Suy luận bảo mật - Cần kiểm chứng trên SUT]`. Không biến một khuyến nghị bảo mật thành khẳng định rằng SUT hiện có hoặc thiếu control nếu chưa có bằng chứng.
- Tách rõ kiểm thử API với kiểm tra UI, database, config hoặc code review; nêu khi API test đơn thuần không đủ chứng minh requirement.
- Số lượng test case mong muốn: 10 đến 12

### 5. Thiết kế Response Schema / Contract test cases

Tạo:

`reports/ai-artifacts/<FR>-response-schema-test-cases.md`

- Xác định status, header, JSON shape, required fields, types, constants/enums và nested objects chỉ từ contract đã công bố.
- Mô tả JSON Schema fragments đủ rõ để triển khai assertion trong Postman/Newman; phân biệt `required`, `type`, `const`/`enum`, min/max khi nguồn có quy định.
- Kiểm tra error response, media type, không lộ field nhạy cảm hoặc stack trace khi đó là contract/yêu cầu đã nêu.
- Contract chưa tồn tại (đặc biệt error body, reset success body, Content-Type) phải ghi `[Chuẩn hóa hợp đồng API / Giả định]`, không trình bày như spec hiện hành.
- Nếu endpoint không mô tả response, ghi rõ phần schema chưa thể kiểm chứng thay vì tự tạo response “chuẩn”.
- Số lượng test case mong muốn: 6 đến 8

### 6. Quy tắc ID và bảng Markdown

- Dùng prefix ổn định theo mã FR và kỹ thuật: `TC_<FR>_DP_`, `TC_<FR>_ST_`, `TC_<FR>_SEC_`, `TC_<FR>_SCH_`; đánh số tăng dần, không trùng trong file.
- Nếu FR không có mã, dùng mã tạm `FR00` có ghi chú, không tự nhận là mã chính thức.
- Mỗi file có tiêu đề, phạm vi/giả định ngắn, bảng test case và coverage/câu hỏi còn mở.
- Giữ tiêu đề cột nhất quán trong cùng nhóm. Mỗi row phải có cùng số cột; escape dấu `|` trong nội dung bảng.
- Nội dung tối thiểu từng ca: ID, kỹ thuật/loại, mục tiêu/điều kiện, tiền điều kiện, request cụ thể, expected result, tham chiếu/giả định. Thêm cột theo yêu cầu cụ thể.
- Với test chưa chạy, không điền kết quả thực tế, trạng thái PASS/FAIL, hoặc mã lỗi quan sát được.

### 7. Tạo workbook tổng hợp

Tạo:

`reports/ai-artifacts/<FR>-api-test-cases.xlsx`

- Mỗi một trong bốn file Markdown tương ứng đúng một worksheet: `EP-BVA`, `State-Transition`, `Security`, `Response-Schema`.
- Mỗi sheet lấy bảng test case chính từ file Markdown, giữ nguyên thứ tự cột, ID và nội dung. Không nhập phần narrative/coverage thành testcase giả.
- Thêm đúng hai cột cuối `Audit` và `Reason`; để trống toàn bộ cell dữ liệu của hai cột này để người rà soát điền sau.
- Đặt tên sheet hợp lệ với Excel (tối đa 31 ký tự, không chứa `[]:*?/\\`); nếu đổi tên, ghi mapping trong phần xác nhận đầu ra.
- Ưu tiên `openpyxl` nếu đã có sẵn. Nếu thiếu, dùng công cụ/project convention sẵn có; chỉ cài dependency sau khi xác nhận cần thiết theo workflow của repository. Không thay đổi manifest chỉ để xuất một workbook tạm thời.
- Workbook phải giữ Unicode, wrap text, header dễ đọc và có freeze pane/filter nếu phù hợp. Không thêm dữ liệu nhạy cảm hoặc kết quả chạy giả.

### 8. Kiểm tra trước khi hoàn tất

- Có bốn file Markdown và một `.xlsx` trong `reports/ai-artifacts/`; không tạo thư mục trùng hoặc sửa/xóa artifact người dùng không liên quan.
- Mỗi Markdown có bảng parse được và số cột đồng nhất; IDs tăng dần, không trùng.
- Workbook mở lại được; đúng bốn sheet, đúng số case/cột so với các Markdown; mỗi sheet kết thúc bằng `Audit`, `Reason`; tất cả cell dữ liệu ở hai cột này rỗng.
- Kiểm tra các điểm traceability: không có status/error/constraint tự bịa; mọi phần chưa đặc tả có nhãn; security test ở mức an toàn và đúng phạm vi.
- Tóm tắt các file đã tạo, số ca mỗi nhóm, giả định còn mở và giới hạn chưa thể kiểm thử.
- Trong repository coursework này, sau khi hoàn tất artifact, cập nhật một dòng AI Audit Report theo skill `ai-audit-log`: giữ nguyên prompt người dùng, timestamp local ISO 8601, tham chiếu artifact, các cột Verdict/Reason/SV edit để trống; không sửa các dòng audit khác.

## Đầu ra mặc định

1. `<FR>-data-partition-boundary-test-cases.md`
2. `<FR>-state-transition-test-cases.md`
3. `<FR>-security-test-cases.md`
4. `<FR>-response-schema-test-cases.md`
5. `<FR>-api-test-cases.xlsx` với bốn sheet và hai cột trống `Audit`, `Reason` trên từng sheet.

Nếu một kỹ thuật không áp dụng cho API/spec đầu vào, vẫn tạo file tương ứng với lý do và điểm cần xác nhận; không tạo test case giả để lấp file.
