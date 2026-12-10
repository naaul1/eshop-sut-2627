**CS423 - CSC15003 - Software Testing (AI-augmented, 2026)**

# BÁO CÁO SEMINAR

**Topic: T2_Web_Automation_Testing**

## Mục lục

- [I. Thông tin chung](#i-thông-tin-chung)
  - [Nhóm thực hiện](#nhóm-thực-hiện)
  - [Giảng viên hướng dẫn](#giảng-viên-hướng-dẫn)
- [II. Nội dung lý thuyết](#ii-nội-dung-lý-thuyết)
  - [1. Định nghĩa và vai trò](#1-định-nghĩa-và-vai-trò)
  - [2. Từ khóa](#2-từ-khóa)
  - [3. Quy trình thực hiện](#3-quy-trình-thực-hiện)
  - [4. Các nội dung của kiểm thử tự động](#4-các-nội-dung-của-kiểm-thử-tự-động)
    - [4.1 Locator](#41-locator)
    - [4.2 POM](#42-pom-page-object-model)
    - [4.3 Fixture](#43-fixture)
    - [4.4 Data-driven testing](#44-data-driven-testing)
    - [4.5 Flaky test](#45-flaky-test)
    - [4.6 Nguyên tắc viết test dễ bảo trì](#46-nguyên-tắc-viết-test-dễ-bảo-trì)
  - [5. Khảo sát các công cụ](#5-khảo-sát-các-công-cụ)
    - [Danh sách](#danh-sách)
    - [Ma trận so sánh](#ma-trận-so-sánh)
    - [Lựa chọn](#lựa-chọn)
- [III. Nội dung demo](#iii-nội-dung-demo)
  - [1. Playwright](#1-playwright)
    - [Giới thiệu](#giới-thiệu)
    - [Cách cài đặt](#cách-cài-đặt)
    - [Các nội dung của Playwright](#các-nội-dung-của-playwright)
    - [Config và API quan trọng](#config-và-api-quan-trọng)
    - [Kịch bản demo](#kịch-bản-demo)
      - [Chuẩn bị](#chuẩn-bị)
      - [Coverage E2E](#coverage-e2e)
      - [Kịch bản #1: Xem sản phẩm và thêm vào giỏ](#kịch-bản-1-xem-sản-phẩm-và-thêm-vào-giỏ)
      - [Kịch bản #2: Mua hàng và xử lý đơn](#kịch-bản-2-mua-hàng-và-xử-lý-đơn)
      - [Kịch bản #3: Ma trận coupon](#kịch-bản-3-ma-trận-coupon)
  - [2. WebdriverIO](#2-webdriverio)
    - [Giới thiệu](#giới-thiệu-1)
    - [Cách cài đặt](#cách-cài-đặt-1)
    - [Config và API quan trọng](#config-và-api-quan-trọng-1)
    - [Kịch bản demo](#kịch-bản-demo-1)
      - [Chuẩn bị](#chuẩn-bị-1)
      - [Coverage E2E](#coverage-e2e-1)
      - [Kịch bản #2: Mua hàng và xử lý đơn](#kịch-bản-2-mua-hàng-và-xử-lý-đơn-1)
      - [Kịch bản #3: Ma trận coupon](#kịch-bản-3-ma-trận-coupon)
- [IV. Tài liệu tham khảo](#iv-tài-liệu-tham-khảo)

## I. Thông tin chung

### Nhóm thực hiện

Mã nhóm: 3

Thành viên thực hiện:**
  - 23120059: Trần Đình Luân
  - 23120064: Nguyễn Thiện Nhân	
  - 23120066: Võ Thiện Nhân

### Giảng viên hướng dẫn

Giảng viên lý thuyết: Lâm Quang Vũ

Giảng viên thực hành: Trương Phước Lộc 

## II. Nội dung lý thuyết

### 1. Định nghĩa và vai trò

Web Automation Testing là dùng script hoặc công cụ để điều khiển trình duyệt, thực hiện các thao tác giống người dùng và kiểm tra kết quả. Mục tiêu là giảm thao tác tay lặp lại, chạy nhanh hơn, chạy được nhiều môi trường và đưa vào quy trình CI/CD.

Nên tự động hóa khi:

- Cần chạy regression test hoặc smoke test nhiều lần.
- Cần kiểm tra trên nhiều trình duyệt, nhiều môi trường.
- Luồng test lặp lại, tốn công nhập dữ liệu hoặc dễ sai khi làm tay.
- Cần chạy test tự động sau mỗi lần thay đổi mã nguồn.

Không nên tự động hóa khi:

- Tính năng còn thay đổi liên tục, giao diện chưa ổn định.
- Test chỉ cần chạy một vài lần.
- Phần cần kiểm tra khó tự động hóa, ví dụ captcha hoặc OTP từ thiết bị thật.
- Chi phí viết và bảo trì test lớn hơn giá trị thu được.

**Vị trí trong quy trình phát triển**

Mô hình V (V-model) ghép mỗi giai đoạn phát triển với một mức kiểm thử. Yêu cầu được kiểm tra ở mức chấp nhận, thiết kế được kiểm tra ở mức tích hợp, mã nguồn được kiểm tra ở mức đơn vị. E2E nằm ở cuối quy trình, kiểm tra một luồng nghiệp vụ hoàn chỉnh.

| Mức kiểm thử | Câu hỏi chính | Ví dụ trong EShop |
|---|---|---|
| Unit test | Một hàm hoặc một module có đúng không? | Hàm tính tổng tiền, hàm kiểm tra mật khẩu mạnh |
| Integration test | Các module ghép với nhau có đúng không? | API checkout ghi đơn vào cơ sở dữ liệu |
| E2E test | Người dùng thực hiện một luồng có thành công không? | Đăng nhập, thêm vào giỏ, áp coupon, thanh toán |

**Kim tự tháp kiểm thử**

| Tầng | Số lượng test | Tốc độ | Chi phí bảo trì | Nên dùng cho |
|---|---|---|---|---|
| Unit | Nhiều nhất | Nhanh nhất | Thấp nhất | Logic, tính toán, kiểm tra dữ liệu |
| Integration | Vừa phải | Trung bình | Trung bình | API, cơ sở dữ liệu, ghép module |
| E2E | Ít nhất | Chậm nhất | Cao nhất | Các luồng nghiệp vụ quan trọng |

Nên làm tầng dưới trước. Nếu bỏ qua unit test, lỗi bị phát hiện muộn, test E2E chạy lâu và phải sửa lại từ module. E2E chỉ nên phủ các luồng sống còn, không cố kiểm tra mọi giá trị biên.

### 2. Từ khóa

| # | Từ khóa | Giải thích chung |
|---|---|---|
| 1 | DOM | Cấu trúc cây biểu diễn trang web. Mọi thao tác tự động đều dựa trên việc tìm và tương tác với các node trong cây này. |
| 2 | Locator / Selector | Cách chỉ đường để công cụ tìm ra phần tử cần bấm hoặc nhập, ví dụ tìm theo vai trò, tên hiển thị hoặc class. |
| 3 | Đồng bộ và chờ | Trang web cần thời gian để tải, còn công cụ chạy rất nhanh. Cần chờ đúng trạng thái trước khi thao tác để tránh bấm hụt. |
| 4 | Assertion | Câu lệnh so sánh kết quả thực tế với kỳ vọng và quyết định test pass hay fail. |
| 5 | Test Data | Dữ liệu chuẩn bị sẵn để chạy test, ví dụ tài khoản mẫu, sản phẩm mẫu hoặc giỏ hàng mẫu. |
| 6 | Test Environment | Môi trường chạy test gồm trình duyệt, hệ điều hành, cấu hình mạng và hạ tầng, tách biệt với môi trường thật. |
| 7 | POM (Page Object Model) | Cách gói mỗi trang web thành một class, ghi sẵn locator và thao tác. Test chỉ gọi class đó, khi giao diện đổi chỉ cần sửa một chỗ. |
| 8 | Browser Context | Phiên trình duyệt độc lập, có cookie và storage riêng. Dùng để chạy nhiều vai trò mà không lẫn phiên đăng nhập. |
| 9 | Test Configuration (Project) | Một cấu hình chạy, quy định trình duyệt, kích thước màn hình và môi trường. Một lệnh có thể chạy lại bộ test trên nhiều cấu hình. |
| 10 | Headed / Headless | Hai chế độ chạy trình duyệt: hiện giao diện để quan sát, hoặc chạy ngầm để nhanh hơn trên CI. |
| 11 | Slow-motion (slowMo) | Tùy chọn chèn độ trễ giữa các thao tác để mắt người theo kịp khi demo. |
| 12 | Retrying Assertion | Assertion tự thử lại nhiều lần đến khi hết thời gian chờ, giúp test bớt chập chờn khi trang tải chậm. |
| 13 | Data-driven Testing | Một luồng test chạy lặp với bảng dữ liệu nhiều dòng, mỗi dòng là một case. |
| 14 | Fixture | Tài nguyên dùng chung do công cụ cấp hoặc tự viết, có thể dựng môi trường trước và dọn dẹp sau mỗi test. |
| 15 | Network Intercept | Chặn và chỉnh sửa request hoặc response giữa frontend và backend để kiểm thử logic, bảo mật mà không sửa server. |
| 16 | State Machine | Mô hình trạng thái và các chuyển đổi hợp lệ của một đối tượng. Test phải phủ cả đường đúng và đường bị cấm. |
| 17 | Flaky Test | Test lúc pass lúc fail trên cùng một mã nguồn và cùng dữ liệu, thường do thời gian chờ, dữ liệu dùng chung hoặc môi trường không ổn định. |

### 3. Quy trình thực hiện

1. **Xác định luồng cốt lõi.** Chọn việc lặp lại nhiều, ít thay đổi như đăng nhập, tìm kiếm, giỏ hàng, thanh toán hoặc quản trị. Chức năng mới làm lần đầu nên kiểm thử tay trước.
2. **Chọn công cụ và công nghệ.** Dựa trên phí bản quyền, độ khó, mức phù hợp với hệ thống, cộng đồng và khả năng tích hợp CI.
3. **Thiết kế kịch bản test.** Viết test case rõ ràng từ yêu cầu, dùng các kỹ thuật như phân vùng tương đương hoặc giá trị biên. E2E chỉ chọn vài case tiêu biểu, không phủ mọi giá trị.
4. **Thiết kế khung test.** Tách thư mục test, page object, dữ liệu và tiện ích. Quản lý secret và token riêng, không đưa vào mã nguồn.
5. **Viết script.** Thực hiện theo thứ tự: mở trang, tìm phần tử bằng locator, thao tác, chờ trạng thái, kiểm tra bằng assertion. Có thể dùng record and playback để tạo bản nháp rồi sửa lại.
6. **Chạy test.** Chạy local để sửa lỗi, sau đó chạy headless và chạy song song. Khi fail, xem screenshot, video, trace và log để tìm nguyên nhân.
7. **Báo cáo.** Phân loại lỗi, ghi các bước tái hiện, đính kèm bằng chứng và tổng hợp tỷ lệ pass/fail, thời gian chạy.
8. **Tích hợp CI/CD.** Chạy test khi có pull request, khi merge hoặc theo lịch. Lỗi ở luồng quan trọng nên chặn triển khai.
9. **Bảo trì.** Khi giao diện đổi, sửa locator và page object trước, chỉ viết lại test khi luồng nghiệp vụ thay đổi.

### 4. Các nội dung của kiểm thử tự động

Phần này trình bày các khái niệm dùng chung cho nhiều công cụ. Playwright chỉ là một cách hiện thực các ý tưởng bên dưới.

#### 4.1 Locator

Locator là công thức tìm phần tử, không phải bản thân phần tử. Mỗi lần thao tác, công cụ mới dùng công thức đó để tìm lại phần tử trên trang. Vì vậy locator tốt phải dựa trên thứ người dùng nhìn thấy hoặc thứ dành riêng cho test, không dựa vào cấu trúc HTML dễ thay đổi.

Thứ tự ưu tiên:

1. Tìm theo vai trò và tên hiển thị, ví dụ nút có tên "Đăng nhập".
2. Tìm theo nhãn của ô nhập.
3. Tìm theo nội dung văn bản.
4. Tìm theo thuộc tính dành riêng cho test như `data-testid`.
5. Tìm bằng CSS hoặc XPath, chỉ dùng khi các cách trên không đủ.

Một locator tốt cần rõ phạm vi. Nếu có nhiều phần tử trùng nhau, thu hẹp theo vùng chứa hoặc chọn đúng vị trí bằng `nth`. Tránh dùng class sinh tự động, XPath dài hoặc phụ thuộc thứ tự cột.

#### 4.2 POM (Page Object Model)

POM gói locator và thao tác của một trang vào một class. Test chỉ mô tả nghiệp vụ, không biết chi tiết HTML. Khi giao diện đổi, chỉ sửa page object.

Quy ước nên giữ:

- Mỗi trang hoặc mỗi vùng chức năng lớn có một class.
- Class giữ locator và hàm thao tác như `goto`, `login`, `addToCart`.
- Assertion đặt trong test, không đặt trong page object.
- Không nhồi dữ liệu test vào page object.
- Không tạo một class quá lớn cho toàn bộ ứng dụng.

#### 4.3 Fixture

Fixture là cơ chế dựng môi trường trước khi test chạy và dọn dẹp sau khi test xong. Fixture giúp mỗi test nhận một môi trường sạch, không bị dữ liệu của test trước làm ảnh hưởng.

Có hai loại thường gặp:

- Fixture có sẵn do công cụ cấp, ví dụ trang trắng, trình duyệt hoặc client gọi API.
- Fixture tự viết để tạo tài khoản, đăng nhập, chuẩn bị giỏ hàng hoặc xóa dữ liệu sau test.

Fixture tốt phải có thời gian sống rõ ràng. Dữ liệu dùng chung cho cả bộ test khác với dữ liệu chỉ dùng trong một test. Nếu fixture không dọn dẹp, test sau có thể fail vì dữ liệu cũ.

#### 4.4 Data-driven testing

Data-driven testing tách dữ liệu khỏi luồng test. Một luồng được viết một lần, sau đó chạy với nhiều dòng dữ liệu. Mỗi dòng gồm đầu vào, điều kiện và kết quả mong đợi.

Ví dụ với coupon:

| Dữ liệu | Kỳ vọng |
|---|---|
| Mã hợp lệ, đơn đủ ngưỡng | Giảm giá thành công |
| Mã hết hạn | Bị từ chối |
| Mã không tồn tại | Bị từ chối |
| Mã dưới ngưỡng tối thiểu | Bị từ chối |
| Dùng lại mã quá số lần | Bị từ chối |

Dữ liệu nên đặt trong file riêng như JSON, CSV hoặc module dữ liệu. Không nên rải literal khắp spec. Với tài khoản dùng để đăng ký, nên sinh email duy nhất cho mỗi lần chạy để tránh trùng dữ liệu.

#### 4.5 Flaky test

Flaky test là test lúc pass lúc fail trên cùng một mã nguồn. Nguyên nhân thường gặp:

- Chờ bằng thời gian cố định thay vì chờ trạng thái thật.
- Dữ liệu dùng chung giữa các test hoặc giữa các lần chạy.
- Mạng chậm, API trả về chậm hoặc không ổn định.
- Animation, popup hoặc phần tử chưa sẵn sàng.
- Test phụ thuộc thứ tự chạy hoặc phụ thuộc máy chạy.

Cách xử lý gồm ba bước:

1. Phòng ngừa: dùng locator ổn định, chờ theo trạng thái, tách dữ liệu, chạy worker phù hợp.
2. Phát hiện: chạy lặp nhiều lần, bật retry có kiểm soát, lưu trace và video khi fail.
3. Xử lý: tìm nguyên nhân gốc. Không dùng retry để che lỗi thật của sản phẩm.

#### 4.6 Nguyên tắc viết test dễ bảo trì

- Mỗi test kiểm tra một mục tiêu rõ ràng.
- Test không phụ thuộc vào test khác.
- Không dùng thời gian chờ cố định nếu có thể chờ theo điều kiện.
- Dùng dữ liệu riêng cho từng test.
- Assertion phải kiểm tra đúng yêu cầu, không chỉ kiểm tra phần tử tồn tại.
- Giữ số lượng E2E nhỏ, tập trung vào luồng quan trọng.
- Chạy lại test local trước khi đưa lên CI.

### 5. Khảo sát các công cụ

#### Danh sách

**Công cụ truyền thống:** Playwright, Selenium 4, Cypress, WebdriverIO.

**Công cụ có hỗ trợ AI:** Mabl, Testim AI.

#### Ma trận so sánh

| Tiêu chí | Playwright | Mabl | Cypress | Selenium 4 | Testim AI | WebdriverIO |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Phí bản quyền** | Miễn phí, mã nguồn mở (Apache 2.0) | Trả phí theo gói | Miễn phí khi chạy local (MIT), trả phí trên cloud | Miễn phí, mã nguồn mở (Apache 2.0) | Trả phí, có bản dùng thử | Miễn phí, mã nguồn mở (MIT) |
| **2. Độ khó** | Trung bình, cần biết JS/TS, Python, Java hoặc .NET | Dễ, thiên về low-code | Trung bình, cần biết JS/TS | Khó, cần kinh nghiệm và tự quản lý chờ | Dễ, thiên về low-code | Trung bình, cần biết JS/TS |
| **3. Phù hợp với EShop** | Rất tốt cho web và admin, mạnh về API, không hỗ trợ mobile native | Tốt cho web, mobile và API, mạnh về visual test | Tốt cho web, không hỗ trợ mobile native | Tốt cho web, có thể ghép Appium cho mobile | Tốt cho web và mobile, mạnh về mô phỏng mạng | Rất tốt cho web, admin và mobile |
| **4. Khả năng AI** | Không có sẵn, cần tích hợp qua MCP | Mạnh, có auto-healing và visual test | Có AI Studio, auto-healing và trợ lý AI | Không có sẵn | Mạnh, có auto-healing và sinh dữ liệu test | Không có sẵn, có MCP cho AI Agent |
| **5. Cộng đồng** | Lớn, tài liệu tốt, được Microsoft hỗ trợ | Nhỏ, hệ sinh thái đóng | Lớn, nhiều plugin và tài liệu | Lớn nhất, nhiều tài liệu cũ và mới lẫn lộn | Trung bình, phụ thuộc nhà cung cấp | Lớn trong hệ Node.js, nhiều plugin |

#### Lựa chọn

**Playwright (chính)**

- Miễn phí, mã nguồn mở, phù hợp với sinh viên.
- Mạnh về kiểm thử web: nhiều trình duyệt, nhiều context độc lập, chặn và sửa request API.
- Có thể kiểm thử cả giao diện và API trong cùng một bộ test.
- Cộng đồng lớn, tài liệu tốt, có MCP hỗ trợ AI Agent.

**WebdriverIO**

- Miễn phí, chạy trên Node.js, đồng nhất với stack React và Vite của EShop.
- Cấu hình nhẹ hơn Selenium 4, có WebDriver, BiDi và CDP.
- Hỗ trợ web, admin và mobile qua Appium.
- Cộng đồng Node.js lớn, có MCP hỗ trợ AI Agent.

## III. Nội dung demo

### 1. Playwright

#### Giới thiệu

Playwright là framework kiểm thử tự động end-to-end (E2E) mã nguồn mở do Microsoft phát triển, phát hành theo giấy phép Apache 2.0. Công cụ điều khiển ba nhân trình duyệt Chromium, Firefox và WebKit qua một API duy nhất, hỗ trợ TypeScript/JavaScript, Python, Java và .NET. Gói `@playwright/test` là test runner chính thức, quản lý vòng đời test, fixture, assertion, reporter và chế độ chạy song song. Phiên bản đang dùng trong repo là 1.64.1.

Trong vòng đời phát triển phần mềm, Playwright nằm ở tầng kiểm thử E2E và giao diện của kim tự tháp kiểm thử. Unit test kiểm tra từng hàm, integration test kiểm tra sự phối hợp giữa các module, còn Playwright kiểm tra một luồng nghiệp vụ hoàn chỉnh trên trình duyệt thật, giao diện thật và backend thật. Vì vậy công cụ này phù hợp với regression test, smoke test, kiểm thử cross-browser và chạy tự động trong CI/CD. Playwright bổ sung cho unit test chứ không thay thế.

Về kiến trúc, script dùng `@playwright/test` chạy trong Node.js và gửi lệnh đến Playwright server qua WebSocket dưới dạng JSON. Server điều khiển trình duyệt thật và trả kết quả về cho test runner. Cách tách này giúp cùng một script chạy được trên Chromium, Firefox và WebKit, đồng thời hỗ trợ chạy song song nhiều context độc lập.

Với EShop, Playwright được chọn làm công cụ chính vì hệ thống là ứng dụng web React + Vite giao tiếp với backend Express qua API. Các luồng cần kiểm thử trải qua nhiều vai trò User và Admin, cần nhiều phiên đăng nhập độc lập và có tình huống phải can thiệp vào dữ liệu gửi lên server. Browser context, network interception và chế độ chạy headed của Playwright đáp ứng trực tiếp các yêu cầu này. Cấu hình trong repo chỉ khai báo một project Chromium để tập trung vào luồng nghiệp vụ thay vì cross-browser.

#### Cách cài đặt

**Yêu cầu môi trường**

- Node.js 20 trở lên, khuyến nghị bản LTS. npm đi kèm Node.js.
- Các lệnh chạy từ thư mục gốc của repo.

**Cài đặt**

Cách 1: Tạo mới dự án bằng wizard:

```bash
npm init playwright@latest
```

Wizard hỏi lần lượt: 
- Dùng TypeScript hay JavaScript
- Đặt test trong thư mục nào (mặc định `tests/`)
- Có thêm GitHub Actions workflow hay không
- Và có cài nhân trình duyệt ngay hay không (nếu chọn có, wizard sẽ tải Chromium, Firefox và Webkit). 
 
Sau khi chạy, nó tạo `playwright.config.ts`, thư mục test mẫu, thêm các script chạy test vào `package.json` và có thể tải browser về máy. Repo EShop đã có sẵn phần scaffold nên không cần chạy lại bước này.

Cách 2, phù hợp với repo hiện tại:

```bash
npm install
npx playwright install chromium
```
Giải thích:

- `npm install` cài các dependency đã khai báo trong `package.json`, gồm `@playwright/test` và `@types/node`.
- `npx playwright install chromium` tải nhân trình duyệt Chromium. Nếu bỏ tên browser, Playwright tải cả Chromium, Firefox và WebKit.

**Nhân trình duyệt (browser core) từ `npx playwright install`**

Playwright không điều khiển trình duyệt có sẵn của hệ điều hành. Mỗi phiên bản Playwright đi kèm một bản build trình duyệt đã được vá và ghim phiên bản, sau đó tải về thư mục cache.

Cách làm này giúp test chạy giống nhau trên máy cá nhân, máy đồng đội và CI vì tất cả dùng đúng một bản Chromium. Khi nâng cấp Playwright, cần chạy lại `npx playwright install chromium` để tải bản browser tương ứng. Kiểm tra phiên bản và danh sách browser đã cài:

```bash
npx playwright --version
npx playwright install --list
```

**Chạy SUT và chạy test**

Playwright cần ứng dụng đang chạy. Với EShop, cần mở các process:

| Process | URL |
|---|---|
| Backend API | `http://localhost:3000` |
| Frontend Web | `http://localhost:5173` |
| Web Admin    | `http://localhost:5174` |

Tuy nhiên, `webServer` của Playwright (sẽ được đề cập ở [Config](#config-và-api-quan-trọng)) đã tự khởi động cả ba server trên và tự dùng lại nếu server đã chạy. Do đó không cần mở server thủ công khi test.

Các lệnh thường dùng:

```bash
npm test                                         # chạy toàn bộ test (mặc định headless)
npx playwright test tests/auth                   # chạy một nhóm test
npx playwright test tests/scenario/sc01.spec.ts  # chạy một file
npm run test:headed                              # hiện trình duyệt
npm run test:flaky -- tests/auth/login.spec.ts -g "Test 1"  # chạy lặp để đo flaky
npm run report                                   # mở báo cáo HTML
```

Lần chạy đầu nên dùng `npm run test:headed` để chắc chắn browser mở được và ứng dụng truy cập đúng địa chỉ. Khi test fail, Playwright lưu trace, screenshot và video vào `test-results`, đồng thời tạo báo cáo HTML trong `playwright-report`.

Có thể dùng `npx playwright codegen http://localhost:5173` để ghi lại thao tác và tạo bản nháp locator. Bản nháp cần được rút gọn, đổi sang locator theo vai trò và đưa assertion vào spec trước khi dùng chính thức.

#### Các nội dung của Playwright

Phần này chỉ trình bày các cơ chế riêng của Playwright. Các khái niệm chung như locator, POM, fixture, data-driven và flaky đã được giải thích ở mục II.4.

**Locator trong Playwright**

Playwright tạo locator bằng các hàm như `page.getByRole`, `page.getByLabel`, `page.getByText`, `page.getByPlaceholder`, `page.getByTestId` hoặc `page.locator`. Locator không giữ phần tử cố định mà tìm lại mỗi lần thao tác. Vì vậy locator vẫn đúng khi trang tải lại hoặc danh sách sản phẩm thay đổi.

Thứ tự ưu tiên trong repo:

1. `getByRole` với tên hiển thị.
2. `getByLabel` hoặc `getByPlaceholder`.
3. `getByText`.
4. `getByTestId`.
5. `locator` với CSS hoặc XPath, chỉ dùng cho trường hợp đặc biệt.

Playwright tự chờ phần tử xuất hiện, nhưng không tự hiểu nghiệp vụ. Vẫn phải chờ đúng trạng thái, ví dụ chờ link "Chào" xuất hiện trước khi bấm thanh toán. Khi có nhiều phần tử trùng, dùng `nth` hoặc `filter` để thu hẹp.

Repo có một số locator phải xử lý riêng vì SUT có lỗi giao diện:

- Ô đăng nhập không gắn nhãn với input, nên dùng `getByRole('textbox')` và `input[type="password"]`.
- Thẻ sản phẩm là phần tử cha của tiêu đề cấp 2, nên dùng `heading.locator('..')`.
- Ảnh có `alt` rỗng sẽ bị ẩn khỏi cây accessibility, nên kiểm tra `alt` phải dùng `locator('img')`.

**POM trong Playwright**

Page object nhận `page` trong hàm khởi tạo, giữ locator và các hàm thao tác. Test chỉ gọi hàm nghiệp vụ. Assertion vẫn đặt trong spec để test đọc được kỳ vọng.

```ts
export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
  }

  async login(email: string, password: string) {
    await this.page.getByRole('textbox').nth(0).fill(email);
    await this.page.locator('input[type="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }
}
```

Trong repo, `tests/pages` chứa các page object. Các hàm như `HomePage.search` còn chờ response API để tránh đọc danh sách sản phẩm khi dữ liệu chưa cập nhật.

**Fixture trong Playwright**

Playwright cấp sẵn một số fixture:

| Fixture | Công dụng |
|---|---|
| `page` | Một tab trình duyệt sạch, dùng để tương tác giao diện. |
| `context` | Phiên cách ly, có cookie và localStorage riêng. |
| `browser` | Trình duyệt, dùng để tạo thêm context độc lập. |
| `request` | Client gọi API trực tiếp, không qua giao diện. |

`test.beforeEach` dùng để chuẩn bị dữ liệu cho từng test. Repo dùng `registerViaAPI`, `loginViaAPI` và `seedAuthToken` để tạo user riêng và ghi JWT vào localStorage trước khi trang tải. Cách này nhanh hơn thao tác form và không làm khóa tài khoản dùng chung.

Có thể tạo fixture riêng bằng `test.extend`. Fixture tự viết phải dọn dẹp tài nguyên sau khi test xong, đặc biệt khi tạo file, user hoặc context.

**Data-driven trong Playwright**

Playwright không có một hàm riêng cho data-driven, nhưng có thể dùng vòng lặp để sinh test từ mảng dữ liệu:

```ts
for (const couponCase of COUPON_CASES) {
  test(`Coupon ${couponCase.code}`, async ({ page }) => {
    await applyCoupon(page, couponCase.code);
    await expect(page.getByText(couponCase.expectedMessage)).toBeVisible();
  });
}
```

Repo đặt dữ liệu trong `tests/data`: `users.json`, `products.json`, `coupons.json` và `test-data.ts`. Các file này chứa tài khoản mẫu, sản phẩm, coupon, tổng tiền mong đợi, timeout và payload XSS. Spec chỉ đọc dữ liệu, không lặp literal.

Với dữ liệu cần duy nhất, ví dụ email đăng ký, dùng `uniqueEmail` để sinh email mới cho mỗi lần chạy. Với dữ liệu nhạy cảm, đọc từ biến môi trường thay vì đưa vào file.

**Flaky trong Playwright**

Trước khi bổ sung, repo chỉ đặt `retries: 0` và có helper tạo độ trễ API, chưa có lệnh chạy lặp để đo flaky. Phần dưới mô tả cách đã cài đặt và cách sử dụng.

Playwright giảm flaky bằng auto-wait và web-first assertion. Các assertion như `toBeVisible`, `toHaveURL`, `toHaveText` tự thử lại đến khi hết timeout. Vì vậy không cần `waitForTimeout` cho việc chờ giao diện.

Các cơ chế đo và xử lý flaky:

| Cơ chế | Cách dùng | Ghi chú |
|---|---|---|
| `retries` | `retries: 2` hoặc `PLAYWRIGHT_RETRIES=2` | Chạy lại test fail. Mặc định repo để 0 để lỗi SUT không bị che. |
| `--repeat-each` | `npx playwright test --repeat-each=10` | Chạy lặp một test nhiều lần để đo độ ổn định. |
| `--workers` | `PLAYWRIGHT_WORKERS=2` | Tăng số worker để phát hiện tranh chấp dữ liệu. |
| `THROTTLE_MS` | `THROTTLE_MS=1000 npx playwright test ...` | Thêm độ trễ vào mọi request API để mô phỏng mạng chậm. |
| `trace`, `video`, `screenshot` | Cấu hình trong `use` | Lưu bằng chứng khi fail. Xem bằng `npx playwright show-trace`. |
| `test.slow()` | Gọi trong test dài | Tăng timeout cho một test cụ thể. |

Lệnh kiểm tra flaky cho một test cụ thể:

```bash
npm run test:flaky -- tests/auth/login.spec.ts -g "Test 1"
PLAYWRIGHT_RETRIES=2 npx playwright test tests/auth/login.spec.ts -g "Test 1"
THROTTLE_MS=1000 npx playwright test tests/auth/login.spec.ts -g "Test 1" --repeat-each=10
```

Lưu ý: các test `FIND-*` được giữ fail có chủ đích để phản ánh lỗi SUT. Không dùng retry, `test.fail()` hoặc skip để biến chúng thành pass. Chỉ dùng retry và repeat-each để đo flaky trên các test ổn định hoặc để tìm lỗi thời gian chờ.

**Báo cáo trên terminal và trong HTML**

Repo dùng reporter tự viết `tests/support/file-summary-reporter.ts`. Reporter chỉ in kết quả tổng quan theo từng file: số pass, fail, skip và thời gian chạy. Stack trace, vị trí assertion, screenshot và trace không in ra terminal.

Chi tiết từng assertion nằm trong báo cáo HTML:

```bash
npm run report
```

Mở `playwright-report/index.html` để xem lỗi, ảnh chụp, video và trace. Cách này giữ terminal gọn khi chạy nhiều test, nhưng vẫn đủ bằng chứng khi cần điều tra.

#### Config và API quan trọng

Playwright được điều khiển qua hai lớp: file `playwright.config.ts` quy định môi trường chạy, và API trong file test quy định cách tương tác với trang cùng cách kiểm tra kết quả. Phần dưới trình bày các thiết lập và API quan trọng, kèm cách chúng được dùng trong repo EShop.

**Config trong `playwright.config.ts`**

| Config | Giá trị trong repo | Tác dụng |
|---|---|---|
| `testDir` | `./tests` | Thư mục chứa test; mọi file `*.spec.ts` bên trong được thu thập. |
| `timeout`, `expect.timeout` | `60_000`, `3_000` | Thời gian tối đa cho một test và cho một assertion tự retry, tính bằng mili giây. |
| `retries` | `0` mặc định, đọc từ `PLAYWRIGHT_RETRIES` | Không chạy lại test fail; chỉ bật khi đo flaky để lỗi SUT không bị che. |
| `workers` | `1` mặc định, đọc từ `PLAYWRIGHT_WORKERS` | Chạy tuần tự để tránh tranh chấp dữ liệu dùng chung. |
| `reporter` | file summary tự viết, `html` | Terminal chỉ in tổng quan theo file; chi tiết nằm trong báo cáo HTML. |
| `use.baseURL` | `http://localhost:5173` | Ghép vào đường dẫn tương đối, ví dụ `page.goto('/login')`. |
| `use.locale`, `use.timezoneId` | `vi-VN`, `Asia/Ho_Chi_Minh` | Cố định định dạng số, tiền tệ và múi giờ để test không phụ thuộc máy chạy. |
| `use.headless` | `true` | Chạy ngầm mặc định; `--headed` ghi đè khi cần quan sát. |
| `use.trace`, `use.screenshot`, `use.video` | `retain-on-failure`, `only-on-failure`, `retain-on-failure` | Thu thập bằng chứng khi test fail để điều tra. |
| `launchOptions.slowMo` | `100` | Chèn 100 mili giây trước mỗi thao tác, phục vụ demo. |
| `projects` | `chromium` | Chỉ chạy trên Chromium với profile `Desktop Chrome`. |
| `webServer` | backend, frontend-web, frontend-admin | Tự khởi động ba tiến trình và chờ URL sẵn sàng. Log khởi động bị ẩn để terminal gọn. |

**API và fixture**

| API / fixture | Công dụng | Cách dùng trong repo |
|---|---|---|
| `test`, `expect` | Khai báo test và assertion. | Có trong mọi file spec. |
| `page` | Đại diện một tab trình duyệt, nơi tạo locator và thực hiện thao tác. | Tham số `{ page }` trong test. |
| `context`, `browser` | Context là phiên cách ly có cookie và localStorage riêng; browser dùng để tạo thêm context độc lập. | Kịch bản 2 tạo context User và Admin từ cùng browser. |
| `request` | Client HTTP gọi API trực tiếp, không qua UI. | `tests/support/auth.ts` đăng nhập và đăng ký qua API. |
| `test.step`, `test.beforeEach` | Chia test thành các bước có tên; chạy phần chuẩn bị trước mỗi test. | `tests/scenario/sc01.spec.ts` và hook gắn throttle API. |
| `getByRole`, `getByPlaceholder`, `locator` | Tìm phần tử theo vai trò, placeholder hoặc CSS/DOM. | Tìm nút `Tìm`, ô `Tìm kiếm...`, input trong form. |
| Web-first assertion | `toBeVisible`, `toHaveURL`, `toHaveText`, `toHaveCount`, tự retry đến hết timeout. | Kiểm tra URL, giá, số dòng trong giỏ hàng. |
| `expect.soft` | Ghi nhận nhiều lỗi trong cùng một test thay vì dừng ở lỗi đầu. | Kiểm tra từng sản phẩm, từng dòng giỏ hàng. |
| `page.goto` | Mở URL; dùng `waitUntil: 'domcontentloaded'` để không chờ ảnh ngoài. | `LoginPage.goto` và các test điều hướng. |
| `page.addInitScript` | Chèn script trước khi trang tải. | `seedAuthToken` ghi JWT vào localStorage. |
| `page.route` | Chặn request/response để thêm delay hoặc sửa dữ liệu. | `tests/support/throttle.ts`; kịch bản 2 dùng để sửa `total_amount`. |
| POM | Đóng gói locator và thao tác của một trang vào class. | `tests/pages/LoginPage.ts`, `tests/pages/CheckoutPage.ts`. |

**Ví dụ cách dùng**

```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login (happy path)', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('user@example.com', 'Test1234!');
  await expect(page).toHaveURL('/');
});
```

Đoạn code trên cho thấy cách các thành phần phối hợp: fixture `page` được truyền vào test, POM đóng gói thao tác, `baseURL` rút gọn đường dẫn, và assertion tự retry để chờ điều hướng hoàn tất.

**Cấu trúc folder**

- `tests/pages`: class POM, mỗi method tương ứng một thao tác người dùng; assertion đặt trong spec.
- `tests/data`: dữ liệu test trong `users.json`, `products.json`, `coupons.json` và các giá trị tính sẵn trong `test-data.ts`.
- `tests/support/auth.ts`: đăng nhập, đăng ký qua API, tạo email duy nhất và seed JWT bằng `addInitScript`.
- `tests/support/throttle.ts`: dùng `page.route` thêm delay cho mọi request `/api/**`, phục vụ đo flakiness.
- `tests/support/file-summary-reporter.ts`: reporter in tổng quan theo file.
- `tests/auth`, `tests/cart`, `tests/checkout`, `tests/scenario`: các file spec thực tế.

#### Kịch bản demo

##### Chuẩn bị

- Chạy Playwright trên Chromium, tuần tự với `workers: 1`.
- `webServer` tự mở các server backend :3000, web :5173, admin :5174. Nếu backend được khởi động mới, database tự seed; nếu server đã chạy, Playwright dùng lại.
- Các test cần đăng nhập dùng user riêng; `sc02` dùng thêm phiên admin seed với mật khẩu đúng.

##### Coverage E2E

Bảng dưới tổng hợp 25 test auth, cart và checkout: **9 pass, 16 fail**. `Fail` là finding của SUT, được giữ đỏ có chủ đích, không dùng `test.fail()` hay skip.

| Nhóm | Test case | FR | Kết quả | Ghi chú |
|---|---|---|---|---|
| Auth, `login.spec.ts` | Test 1: Login (happy path) | FR-02 | Pass | Đăng nhập hợp lệ vào được trang chủ. |
| Auth, `login.spec.ts` | Test 2: Login with invalid email | FR-02 | Pass | Hiển thị lỗi khi email sai. |
| Auth, `login.spec.ts` | Test 3: Login with invalid password | FR-02 | Pass | Hiển thị lỗi khi mật khẩu sai. |
| Auth, `login.spec.ts` | Test 4: FIND-A1 Password field should be masked | FR-22 | Fail | FIND-A1: SUT dùng `type="text"` thay vì `type="password"`. |
| Auth, `login.spec.ts` | Test 5: FIND-C2 Checkout without login | FR-08 | Fail | FIND-C2: SUT vẫn mở `/checkout` khi chưa đăng nhập; trùng với Checkout Test 4. |
| Auth, `lockout.spec.ts` | Test 1: Lockout after 3 failed login attempts | FR-02 | Pass | Pass vì test chỉ assert có lỗi; hành vi khóa sớm được bắt ở Test 3 (FIND-A3). |
| Auth, `lockout.spec.ts` | Test 2: FIND-A2 Lockout duration and reset | FR-02 | Fail | FIND-A2: SUT khóa 180 giây thay vì 30 giây. |
| Auth, `lockout.spec.ts` | Test 3: FIND-A3 Login succeeds with in 3 retries | FR-02 | Fail | FIND-A3: SUT khóa ngay sau lần sai thứ 2. |
| Cart, `add-to-cart.spec.ts` | Test 1: Add one product to the cart from the catalog | FR-07 | Pass | Thêm một sản phẩm từ catalog. |
| Cart, `add-to-cart.spec.ts` | Test 2: Add two different products to the cart | FR-07 | Pass | Hai sản phẩm khác nhau nằm ở hai dòng. |
| Cart, `add-to-cart.spec.ts` | Test 3: Add a product from its detail page | FR-06, FR-07 | Pass | Thêm từ trang chi tiết với số lượng 2. |
| Cart, `add-to-cart.spec.ts` | Test 4: FIND-B1 adding the same product twice merges into one row | FR-07 | Fail | FIND-B1: SUT tạo hai dòng thay vì gộp. |
| Cart, `add-to-cart.spec.ts` | Test 5: FIND-B2 cart quantity controls update quantity and total | FR-07 | Fail | FIND-B2: thiếu nút tăng và giảm số lượng. |
| Cart, `add-to-cart.spec.ts` | Test 6: FIND-B3 removing a product requires confirmation | FR-07, FR-24 | Fail | FIND-B3: xóa không có hộp thoại xác nhận. |
| Cart, `add-to-cart.spec.ts` | Test 7: FIND-B4 cart total and continue-shopping labels match the specification | FR-07 | Fail | FIND-B4: sai nhãn tổng tiền và nút mua tiếp. |
| Cart, `add-to-cart.spec.ts` | Test 8: FIND-B5 empty cart includes an illustration and message | FR-07, FR-24 | Fail | FIND-B5: giỏ trống chỉ có chữ, thiếu minh họa. |
| Cart, `add-to-cart.spec.ts` | Test 9: FIND-B6 the cart navigation link shows the item-count badge | FR-23, FR-24 | Fail | FIND-B6: không có badge số lượng. |
| Cart, `add-to-cart.spec.ts` | Test 10: FIND-B7 catalog product images have descriptive alt text | FR-05, FR-24 | Fail | FIND-B7: ảnh catalog có `alt` rỗng. |
| Checkout, `checkout.spec.ts` | Test 1: User places an order that the backend stores correctly (happy path) | FR-08 | Pass | Đơn mới có status `pending`, đúng tổng và đúng user. |
| Checkout, `checkout.spec.ts` | Test 2: Checkout shows the cart line and the cart total before confirming | FR-08 | Pass | Hiển thị đúng dòng sản phẩm và tổng tiền. |
| Checkout, `checkout.spec.ts` | Test 3: FIND-C1 The total amount must not be editable by the user | FR-08 | Fail | FIND-C1: ô tổng tiền cho phép chỉnh sửa. |
| Checkout, `checkout.spec.ts` | Test 4: FIND-C2 Unauthenticated visitor must be sent from /checkout to /login | FR-08 | Fail | FIND-C2: khách chưa đăng nhập vẫn vào được `/checkout`. |
| Checkout, `checkout.spec.ts` | Test 5: FIND-C3 The cart must be cleared after a successful checkout | FR-08 | Fail | FIND-C3: giỏ không được xóa sau khi đặt hàng. |
| Checkout, `checkout.spec.ts` | Test 6: FIND-C4 Backend must ignore a client-sent total_amount | FR-08 | Fail | FIND-C4: backend lưu `total_amount` do client gửi. |
| Checkout, `checkout.spec.ts` | Test 7: FIND-C5 The checkout page must have exactly one h1 | FR-21 | Fail | FIND-C5: trang checkout không có thẻ `h1`. |

Mã finding: `FIND-A1`...`A3` cho auth, `B1`...`B7` cho cart, `C1`...`C5` cho checkout. Auth Test 5 và Checkout Test 4 cùng một lỗi nên dùng chung `FIND-C2`.

Các test auth, checkout và `sc01` dùng user riêng khi cần đăng nhập; `sc02` dùng user riêng cùng phiên admin seed, chỉ đăng nhập với mật khẩu đúng.

Ngoài bảng trên, `sc01` fail ở 4 nhóm lỗi giao diện/tìm kiếm và ở tính năng add to cart từ màn hình chi tiết sản phẩm, `sc02` fail ở 6 nhóm lỗi coupon, tổng tiền, hủy đơn và doanh thu. Hai scenario này được trình bày kỹ hơn ở phần dưới.

Toàn bộ test đã chạy: **34 test, 14 pass, 20 fail**. Kết quả này gồm 25 test auth, cart, checkout và 9 test scenario.

Scenario 3 là spec Playwright riêng gồm 7 test. Kết quả chạy spec này được ghi riêng bên dưới.

##### Kịch bản #1: Xem sản phẩm và thêm vào giỏ

**Mục đích:** kiểm tra luồng cơ bản của người mua trên SUT thật: đăng nhập, xem catalog, tìm kiếm, xem chi tiết và thêm vào giỏ.

**Các bước:**
1. Tạo tài khoản mới và đăng nhập bằng tài khoản đó.
2. Kiểm tra trang chủ chỉ có một tiêu đề chính (`h1`).
3. Kiểm tra mỗi sản phẩm có ảnh, tên, giá và mô tả ảnh.
4. Tìm `iPhone`; kiểm tra kết quả đều chứa `iPhone`.
5. Nhập một đoạn HTML vào ô tìm kiếm; kiểm tra trang hiển thị đúng chuỗi đã nhập và không chạy HTML.
6. Mở chi tiết sản phẩm đầu tiên, thêm 1 sản phẩm vào giỏ (bấm hai lần theo hành vi SUT).
7. Mở giỏ bằng link trên header; kiểm tra đúng 1 dòng, đúng tên, giá, số lượng và thành tiền.

**Kết quả:** Fail, nhưng test chạy hết flow. Các lỗi:
- Trang chủ có 2 tiêu đề chính (`h1`) thay vì 1.
- Ảnh sản phẩm không có mô tả.
- Giá dùng `VND` thay vì `₫`.
- Ô tìm kiếm hiển thị HTML thay vì văn bản thường, nên thẻ `<img>` được render.
- Sản phẩm không được thêm vào giỏ hàng nếu chỉ nhấn nút Thêm vào giỏ hàng một lần ở màn hình Chi tiết sản phẩm .

##### Kịch bản #2: Mua hàng và xử lý đơn

**Mục đích:** kiểm tra luồng mua hàng có coupon, admin xác nhận/giao đơn, người dùng hủy đơn và doanh thu trên dashboard.

**Chuẩn bị:** dùng user riêng và phiên admin seed. Giỏ có iPhone 15 Pro Max (30.000.000 ₫) và Tai nghe AirPods Pro 2 (6.000.000 ₫); tổng 36.000.000 ₫, coupon `SAVE10` giảm còn 32.400.000 ₫.

**Các bước:**
1. User thêm 2 sản phẩm vào giỏ và mở trang thanh toán.
2. Áp coupon `SAVE10`; kiểm tra tổng tiền giảm 10%.
3. Đặt hàng; thử sửa tổng tiền gửi lên server, rồi kiểm tra đơn được tạo với tổng tiền đúng.
4. Admin xác nhận và giao đơn; user thấy trạng thái `Đang giao`.
5. User hủy đơn; kiểm tra hệ thống từ chối hủy.
6. Admin mở lại đơn; kiểm tra không còn nút chuyển sang `Đã giao`.
7. Admin xem dashboard; kiểm tra doanh thu tăng đúng 32.400.000 ₫.

**Kết quả:** Fail, nhưng test chạy hết flow. Các lỗi:
- Coupon `SAVE10` tính sai: UI hiển thị 360.000.000 ₫ thay vì 32.400.000 ₫.
- Dữ liệu gửi lên server vẫn là 360.000.000 ₫.
- Backend lưu tổng tiền do client sửa thành 1 ₫.
- Hủy đơn đang giao vẫn thành công và đơn chuyển `Đã hủy`.
- Đơn `Đã hủy` vẫn có nút `Đánh dấu Đã giao` và chuyển được sang `Đã giao`.
- Doanh thu dashboard tăng 2 ₫ thay vì 32.400.000 ₫.

##### Kịch bản #3: Ma trận coupon

**Mục đích:** kiểm tra các điều kiện coupon theo FR-09 và xác minh người chưa đăng nhập không thể truy cập bước checkout.

**Chuẩn bị:** mỗi test có user riêng được đăng ký và đăng nhập qua API, sau đó seed JWT vào trình duyệt. Các case coupon tạo giỏ bằng cách thêm iPhone 15 Pro Max (30.000.000 ₫) và AirPods Pro 2 (6.000.000 ₫) qua giao diện. Case giới hạn lượt sử dụng giữ cùng user, hoàn tất checkout lần đầu rồi áp mã lại.

**Các bước và kết quả:**
1. Áp `SAVE10` trên giỏ 36.000.000 ₫; kỳ vọng tổng còn 32.400.000 ₫. **Fail.**
2. Áp `BIGBUY` trên giỏ đủ ngưỡng; kỳ vọng giảm 50.000 ₫. **Pass.**
3. Áp mã `EXPIRED`; kiểm tra thông báo hết hạn. **Pass.**
4. Áp mã không tồn tại; kiểm tra thông báo bị từ chối. **Pass.**
5. Chỉnh tổng đơn thành 400.000 ₫ rồi áp `BIGBUY`; kiểm tra thông báo chưa đạt ngưỡng 500.000 ₫. **Pass.**
6. Hoàn tất checkout với `SAVE10`, tạo giỏ mới cho cùng user rồi áp mã lần hai; kiểm tra bị từ chối do hết lượt. **Pass.**
7. Truy cập `/checkout` khi chưa đăng nhập; kỳ vọng chuyển về `/login`. **Fail.**

**Kết quả chạy:** 7 test, 5 pass và 2 fail. Các lỗi
- **1.** UI hiển thị 360.000.000 ₫ thay vì 32.400.000 ₫.
- **7.** Trang vẫn ở `/checkout`, không bị đẩy về login.

### 2. WebdriverIO

#### Giới thiệu

WebdriverIO là thư viện tự động hóa kiểm thử end-to-end cho ứng dụng web, mobile và desktop. Repo sử dụng WebdriverIO 10 cùng framework Mocha và `expect-webdriverio` để điều khiển Chrome, kiểm tra giao diện người dùng và xác minh kết quả từ API của EShop.

Các file kiểm thử nằm trong `test/specs/` và tuân theo mẫu `*.e2e.ts`. WebdriverIO triển khai Scenario 2 về checkout và xử lý đơn, cùng Scenario 3 về ma trận kiểm tra coupon.

#### Cách cài đặt

**Yêu cầu môi trường**

- Node.js 20 trở lên và npm.
- Chrome hoặc Chromium tương thích với ChromeDriver.
- Backend, frontend-web và frontend-admin chạy lần lượt tại port `3000`, `5173`, `5174`.

**Cài đặt**

```bash
npm install
cd backend && npm install
cd ../frontend-web && npm install
cd ../frontend-admin && npm install
```

**Chạy SUT**

```bash
# Terminal 1
cd backend && node server.js

# Terminal 2
cd frontend-web && npm run dev

# Terminal 3
cd frontend-admin && npm run dev
```

**Chạy test**

```bash
npm run wdio
npx wdio run ./wdio.conf.ts --spec ./test/specs/sc02.e2e.ts
```

#### Config và API quan trọng

| Config/API | Giá trị hoặc cách dùng | Tác dụng |
|---|---|---|
| `runner` | `local` | Chạy test trên máy hiện tại. |
| `specs` | `./test/specs/**/*.e2e.ts` | Thu thập các spec WebdriverIO. |
| `capabilities` | `browserName: 'chrome'` | Chạy test trên Chrome. |
| `framework` | `mocha` | Cung cấp `describe` và `it`. |
| `browser`, `$`, `$$` | API điều khiển session và element | Điều hướng, tìm và thao tác với UI. |
| `expect-webdriverio` | `toBeDisplayed`, `toHaveText`, `toHaveUrl` | Assertion có auto-wait. |
| `browser.execute` | Chạy JavaScript trong trang | Intercept `XMLHttpRequest` và kiểm tra local state. |
| `fetch` | Gọi API trực tiếp | Tạo user và kiểm tra order/backend. |
| `softExpect` | Helper tích lũy lỗi | Mô phỏng hành vi `expect.soft` của Playwright. |

**Ví dụ cách dùng**

```ts
import { $, browser } from '@wdio/globals';
import { expect } from 'expect-webdriverio';

it('Login (happy path)', async () => {
  await browser.url('http://localhost:5173/login');
  await $('input[type="text"]').setValue('user@example.com');
  await $('input[type="password"]').setValue('Test1234!');
  await $('button=Sign In').click();
  await expect($('a[href="/profile"]')).toBeDisplayed();
});
```

**Cấu trúc folder**

- `test/specs`: các spec WebdriverIO.
- `test/pageobjects`: page object mẫu.
- `wdio.conf.ts`: cấu hình runner, Chrome, Mocha và reporter.
- `tsconfig.e2e.json`: cấu hình TypeScript cho test E2E.

#### Kịch bản demo

##### Chuẩn bị

- Khởi động ba process tại port `3000`, `5173`, `5174`.
- Test tạo user riêng qua API.
- Admin sử dụng tài khoản seed `admin@eshop.com`.

##### Coverage E2E

| Nhóm | Spec | Nội dung | Kết quả |
|---|---|---|---|
| Scenario | `test/specs/sc02.e2e.ts` | Checkout, coupon, order lifecycle và revenue | Fail khi SUT vi phạm đặc tả |
| Scenario | `test/specs/sc03.e2e.ts` | Ma trận coupon và chặn checkout khi chưa đăng nhập (6 test) | 4 pass, 2 fail; hai lỗi SUT |

Scenario 2 gom các kiểm tra mềm bằng `softExpect`; Scenario 3 dùng assertion cứng để mỗi test báo kết quả độc lập.

##### Kịch bản #2: Mua hàng và xử lý đơn

**Mục đích:** chạy lại Scenario 2 của Playwright bằng WebdriverIO với cùng điều kiện kiểm tra.

**Các bước:**
1. User đăng nhập, thêm hai sản phẩm vào giỏ và mở checkout.
2. Áp coupon `SAVE10`; kiểm tra tổng tiền.
3. Intercept checkout để gửi `total_amount: 1`; kiểm tra client payload và tổng tiền backend.
4. Admin xác nhận, giao đơn; user kiểm tra trạng thái `Đang giao`.
5. User hủy đơn; kiểm tra lỗi và trạng thái không đổi.
6. Admin kiểm tra trạng thái hủy và nút chuyển delivered.
7. Kiểm tra doanh thu dashboard.

**Kết quả:** test giữ trạng thái fail khi phát hiện lỗi SUT và gom các lỗi soft assertion để đối chiếu với Playwright.

##### Kịch bản #3: Ma trận coupon

**Mục đích:** kiểm tra các điều kiện áp dụng coupon theo FR-09 và xác minh route checkout yêu cầu đăng nhập.

**Chuẩn bị:** mỗi case cần đăng nhập tạo một user riêng qua API, đăng nhập trên giao diện, thêm iPhone 15 Pro Max (30.000.000 ₫) và AirPods Pro 2 (6.000.000 ₫) vào giỏ, rồi mở checkout. Riêng case `BIGBUY`, tổng đơn được chỉnh thành 400.000 ₫ để kiểm tra ngưỡng tối thiểu 500.000 ₫. Case sử dụng lại `SAVE10` dùng cùng một user cho cả hai lần áp mã và hoàn tất checkout lần đầu để ghi nhận lượt dùng.

**Các bước và kết quả:**
1. Áp `SAVE10` cho giỏ 36.000.000 ₫; kỳ vọng tổng sau giảm 10% là 32.400.000 ₫. **Fail:** giao diện hiển thị 360.000.000 ₫.
2. Áp mã `EXPIRED`; kiểm tra thông báo mã hết hạn. **Pass.**
3. Áp mã không tồn tại; kiểm tra thông báo bị từ chối. **Pass.**
4. Áp `BIGBUY` với tổng 400.000 ₫; kiểm tra thông báo chưa đạt ngưỡng. **Pass.**
5. Hoàn tất checkout với `SAVE10`, sau đó áp lại mã bằng cùng user; kiểm tra lượt dùng vượt giới hạn bị từ chối. **Pass.**
6. Xóa token và truy cập trực tiếp `/checkout`; kỳ vọng chuyển về `/login`. **Fail:** trình duyệt vẫn ở `/checkout`.

**Kết quả chạy:** 6 test trên Chrome 155, gồm 4 pass và 2 fail. Hai test fail tương ứng với lỗi tính giảm giá `SAVE10` và thiếu kiểm soát đăng nhập ở route checkout. Kết quả được giữ fail để phản ánh hành vi SUT, không bỏ qua hoặc nới lỏng assertion.

## IV. Tài liệu tham khảo

[1]. [freeCodeCamp.org & Beau Carnes - "Software Testing Course - Playwright, E2E, and AI Agents"](https://youtu.be/jydYq7oAtD8)\
[2]. [Playwright API documentation](https://playwright.dev/docs/api/class-playwright)\
[3]. [WebdriverIO v10 API documentation](https://webdriver.io/docs/api/)\
[4]. [expect-webdriverio matchers documentation](https://webdriver.io/docs/api/expect-webdriverio/)
