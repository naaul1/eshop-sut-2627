**Về các công cụ Web Automation Testing**

**NHÓM 3 · T2 WEB AUTOMATION TESTING**

# Test Automation Pyramid

### V-Model: Chiến lược

Các cấp độ kiểm thử ăn khớp với các giai đoạn phát triển phần mềm như thế nào?

### Pyramid: Kỹ thuật

Nên chia tỷ lệ giữa các loại test tự động ra sao để tối ưu chi phí và tốc độ?

Làm tầng dưới trước. Bỏ qua Unit test thì lỗi phát hiện trễ, test chạy lâu hơn, phải xây lại từ module: nợ kỹ thuật.

# So sánh công cụ (1/2)

### Playwright WebdriverIO

- **Bản quyền:** Miễn phí (Apache 2.0) **•** **Bản quyền:** Miễn phí (MIT)
- **Độ khó:** Trung bình (JS/TS, Python, Java, .NET) **•** **Độ khó:** Trung bình (yêu cầu JS/TS)
- **Phù hợp E-Shop:** Rất tốt cho Web, Admin và API **•** **Phù hợp E-Shop:** Toàn diện Web, Admin và Mobile
- **Điểm yếu:** Không hỗ trợ Native Mobile **•** **Điểm yếu:** Cơ chế bắt lỗi API phức tạp hơn
- **Tích hợp AI:** Qua Agent ngoài (MCP) **•** **Tích hợp AI:** Hỗ trợ plugin và MCP Server

# So sánh công cụ (2/2)

### Cypress Selenium 4 Mabl và Testim

**Bản quyền:** Local miễn phí (MIT), Hệ sinh thái lớn nhất, nhưng learning **Low-Code SaaS.** Rất dễ dùng cho Cloud trả phí. curve rất cao, chi phí bảo trì và quản QA, BA; AI auto-healing mạnh mẽ Dễ dùng cho FE Dev, mạnh về Web lý wait phức tạp. nhưng chi phí bản quyền thương mại độc lập, nhưng hạn chế test chéo đắt đỏ.

domain và không hỗ trợ Mobile Native.

**Về quá trình thực hiện Automation Test**

# Các bước thực hiện (1/2)

### 1 · Xác định luồng cốt lõi

Không thể viết E2E test cho mọi ngóc ngách vì thời gian chạy lâu. Chỉ chọn các **luồng sống còn** của business: lặp lại nhiều và ít thay đổi. Chức năng mới làm lần đầu thì nên test tay trước.

**Ví dụ:** Đăng ký → Đăng nhập → Thêm vào giỏ hàng → Thanh toán 

thành công

### 2 · Chọn công cụ và Stack

Chọn **framework** (Playwright, Cypress, WebdriverIO), **ngôn ngữ** (TypeScript, Python...) và thư viện quản lý dữ liệu nếu cần, ví dụ FakerJS: công cụ sinh dữ liệu giả ngẫu nhiên.

**Tiêu chí:** phí bản quyền, learning curve, độ phù hợp với nhu cầu của project

### 3 · Thiết kế kịch bản test

Viết test case **rõ ràng** dựa vào yêu cầu, có thể áp dụng các kỹ thuật như domain testing.

Vét cạn giá trị biên nên do unit test đảm nhiệm.

**E2E test** chỉ chọn vài case tiêu biểu, không phủ mọi giá trị

# Các bước thực hiện (2/2)

### 4 · Setup framework

- **Thư mục tests/:** tách pages, support và các nhóm spec
- **POM:** gói locator và thao tác của mỗi trang
- **Config:** môi trường chạy test
- **Data:** dữ liệu test, quản lý secret và JWT

Dựng nền tảng một lần, dùng cho mọi test về sau

### 5 · Tạo test script

Có 2 cách:

- Viết từng bước: mở trang, tìm nút bằng **locator**, bấm hoặc nhập, chờ trang tải xong, rồi kiểm tra đúng sai bằng **assertion**.
- Sử dụng Record & Playback qua \`npm playwright codegen\`

**Luồng:** Mở trang → Locator → Thao tác → Chờ → Assertion

### 6 · Báo cáo

Chạy thử **local** để sửa lỗi, sau đó chạy ngầm (headless) và chạy song song nhiều trình duyệt.

Khi test fail, xem screenshot, trace và log để tìm nguyên nhân.

Playwright xuất báo cáo HTML bằng lệnh **npm run report**

## Giới thiệu Playwright

Framework kiểm thử tự động **end-to-end (E2E)** mã nguồn mở: điều khiển trình duyệt thật chạy các luồng nghiệp vụ như một người dùng.

| **GIẤY PHÉP** | **NHÀ PHÁT TRIỂN** |  |
| --- | --- | --- |
|  |  | Chromium, Firefox, WebKit qua  |
| Mã nguồn mở, Apache 2.0 | Microsoft |  |

một API duy nhất

|  | **TEST RUNNER** | **PHIÊN BẢN TRONG REPO** |
| --- | --- | ---: |
| TypeScript/JavaScript, Python,  | TypeScript/JavaScript, Python,  | TypeScript/JavaScript, Python,  |
|  | @playwright/test | 1.64.1 |

Java, .NET

# Kiến trúc của Playwright

**@playwright/test** là test runner chính thức: quản lý vòng đời test, locator, fixture, assertion, reporter và chế độ chạy song song.

Tester viết script bằng **@playwright/test** rồi gửi đến Playwright server để điều khiển trình duyệt, qua WebSocket dưới dạng JSON.

## Thuật ngữ trong Playwright và trong testing nói chung

Những khái niệm sau **không riêng của Playwright**: chúng có ở nhiều công cụ khác, cả Web, Desktop và Mobile; ngoài E2E còn xuất hiện trong Unit test và GUI test. Cú pháp có thể khác, nhưng khi trừu tượng hóa thì chỉ cùng một thứ.

### Locator POM Fixture

Công thức để tìm phần tử trên Gói mỗi trang web thành một class: Môi trường hoặc tài nguyên dựng trang, được phân giải mỗi lần thực ghi sẵn locator và thao tác của sẵn trước khi chạy và tự dọn sau hiện. trang đó. khi xong.

**Mục đích:** tìm phần tử **Mục đích:** đóng gói trang **Mục đích:** môi trường sạch

# Locator (1/2)

Locator không gắn sẵn với phần tử, mà là công thức để tìm phần tử, được phân giải mỗi lần thực hiện.

| **Phương thức** | **Tìm theo** |
| --- | --- |
| page.getByRole(role, { name }) | Vai trò (button, textbox) và tên hiển thị |
| page.getByLabel(label) | Ô nhập liệu theo nhãn đi kèm |
| page.getByText(text) | Nội dung văn bản hiển thị |
| page.getByTestId(id) | Thuộc tính data-testid dành riêng cho test |
| page.locator(...) | CSS hoặc XPath, cho trường hợp đặc thù (giải pháp cuối cùng) |

# Locator (2/2)

### Nguyên tắc User-Facing First Tập hợp phần tử

Ưu tiên locator theo **cách nhìn của người dùng** thực tế: Khi một locator trả về nhiều kết quả trùng khớp, dùng 

getByRole, getByLabel, getByText. **.nth(index)** để chỉ định chính xác phần tử cần tương tác.

Test ổn định, ít bị ảnh hưởng khi cấu trúc HTML thay đổi 

ngầm.

Hướng người dùng trước, cấu trúc HTML sau page.getByRole('button').nth(0)

**THỨ TỰ ƯU TIÊN**

**getByRole** → **getByLabel** → **getByText** → **getByTestId** → **locator (CSS, XPath)**

# POM (Page Object Model)

## Ý tưởng class LoginPage {

 constructor(page) { Gói mỗi trang web thành một class: khai báo sẵn locator và thao 

 this.emailInput = page.locator('form input').nth(0); tác. Test chỉ gọi class đó.

 this.passwordInput = page.locator('form 

Khi giao diện đổi, chỉ sửa một chỗ thay vì sửa mọi test. input').nth(1);

Trong EShop: LoginPage, HomePage, CartPage, this.submitButton = page.locator('form ProductDetailPage, CheckoutPage; assertion đặt trong spec. button\[type="submit"\]');

 } async login(email, password) { await this.emailInput.fill(email);

 await this.passwordInput.fill(password);

 await this.submitButton.click(); }

}

# Fixture

Cơ chế chuẩn bị sẵn một **môi trường hoặc tài nguyên** trước khi chạy, và tự dọn dẹp sau khi xong.

### Vòng đời (Lifecycle) Cô lập (Isolation)

Tự setup tài nguyên trước test và tự giải phóng sau khi Mỗi test nhận một môi trường sạch, không bị rác dữ liệu 

test xong. từ test trước.

### Ví dụ: page

Đại diện cho một **tab trình duyệt độc lập, sạch sẽ**. Dùng để tương tác trực tiếp với giao diện:

```
page.goto() page.click() page.fill()
```

#### DEMO 1

# Cài đặt và Coverage test

### Cài đặt và chạy Coverage

`npm install` • 25 test case ngắn cho ba luồng cốt lõi:

- Đăng nhập: 8 test case `npx playwright install chromium`
- Thêm vào giỏ hàng: 10 test case `npx playwright test <optional-tên-file>`
- Thanh toán: 7 test case `npm playwright show-report`
- Xem kết quả trong báo cáo HTML

#### DEMO 2

# Headed, 2 Browser Context

### `npm run test:headed` Điểm cần xem

- Chạy headed: thấy trình duyệt thao tác `const userContext = await browser.newContext();` • Context User và Admin chạy song song `const adminContext = await browser.newContext();` • Mỗi context có cookie, localStorage riêng, không lẫn 

session

**DEMO 2**

# Headed, 2 Browser Context

### Các bước và kết quả

1. User thêm 2 sản phẩm vào giỏ và mở trang thanh toán.
2. Áp coupon SAVE10; kiểm tra tổng tiền giảm 10%.
3. Đặt hàng; thử sửa tổng tiền gửi lên server, rồi kiểm tra đơn được tạo với tổng tiền đúng.
4. Admin xác nhận và giao đơn; user thấy trạng thái Đang giao.
5. User hủy đơn; kiểm tra hệ thống từ chối hủy.
6. Admin mở lại đơn; kiểm tra không còn nút chuyển sang Đã giao.
7. Admin xem dashboard; kiểm tra doanh thu tăng đúng 32.400.000 ₫.

#### DEMO 3

# Data-driven

Một flow test chạy lặp với bảng dữ liệu nhiều dòng, mỗi dòng là một case.

| **Dòng dữ liệu** | **Kỳ vọng** |
| --- | --- |
| SAVE10 hợp lệ | Giảm 10% |
| EXPIRED hết hạn | Bị từ chối |
| Mã không tồn tại | Bị từ chối |
| BIGBUY dưới ngưỡng 500.000 ₫ | Bị từ chối |
| SAVE10 dùng lần hai | Bị từ chối |
| Checkout khi chưa đăng nhập | Bị chặn |

**DEMO 3**

# Data-driven

### Các bước và kết quả

1. Áp \`SAVE10\` trên giỏ 36.000.000 ₫; kỳ vọng tổng còn 32.400.000 ₫. 
2. Áp mã \`EXPIRED\`; kiểm tra thông báo hết hạn. **Pass**.
3. Áp mã không tồn tại; kiểm tra thông báo bị từ chối. **Pass**.
4. Chỉnh tổng đơn thành 400.000 ₫ rồi áp \`BIGBUY\`; kiểm tra thông báo chưa đạt ngưỡng 500.000 ₫. **Pass**.
5. Hoàn tất checkout với \`SAVE10\`, tạo giỏ mới cho cùng user rồi áp mã lần hai; kiểm tra bị từ chối do hết lượt. **Pass**.
6. Truy cập \`/checkout\` khi chưa đăng nhập; kỳ vọng chuyển về \`/login\`.

# Giới thiệu WebdriverIO

Thư viện **thuần JavaScript/TypeScript**, chạy trực tiếp trên Node.js, đồng nhất với stack React + Vite của EShop.

**ĐA NỀN TẢNG** **CỘNG ĐỒNG** **GIẤY PHÉP** **AI**

Web qua WebDriver, BiDi, Lớn trong hệ Node.js, 

Miễn phí, mã nguồn mở Có MCP Server hỗ trợ AI 

CDP; Mobile qua Appium Discord sôi nổi, nhiều 

(MIT) Agent plugin

**So với Playwright:** cách tổ chức file và config phức tạp hơn; một số chức năng có sẵn ở Playwright phải tự code lại, ví dụ auto-wait và multi browser context.

**DEMO 4**

# WebdriverIO: chạy headed

| **Tiêu chí** | **Playwright** | **WebdriverIO** |
| --- | --- | --- |
| Auto-wait | Có sẵn | Phải tự code |
| Multi browser context | Có sẵn | Phải tự code |
| Cấu hình, tổ chức file | Gọn hơn | Phức tạp hơn |
| Bắt lỗi, chặn API | page.route | Cơ chế phức tạp hơn |
| Mobile native | Không hỗ trợ | Hỗ trợ qua Appium |

**Khi xem demo, để ý:** cách tổ chức file và config, cùng phần auto-wait và multi browser context phải tự xử lý.
