**CS423 - CSC15003 - Software Testing (AI-augmented, 2026)**

# BÁO CÁO SEMINAR

**Topic: T2_Web_Automation_Testing**

## Mục lục

- [I. Thông tin chung](#i-thông-tin-chung)
  - [Nhóm thực hiện](#nhóm-thực-hiện)
  - [Giảng viên hướng dẫn](#giảng-viên-hướng-dẫn)
- [II. Nội dung lý thuyết](#ii-nội-dung-lý-thuyết)
  - [1. Định nghĩa và vai trò](#1-định-nghĩa-và-vai-trò)
  - [2. Thuật ngữ](#2-thuật-ngữ)
  - [3. Quy trình thực hiện](#3-quy-trình-thực-hiện)
  - [4. Các nội dung của kiểm thử tự động](#4-các-nội-dung-của-kiểm-thử-tự-động)
    - [4.1 Locator](#41-locator)
    - [4.2 POM](#42-pom-page-object-model)
    - [4.3 Fixture](#43-fixture)
    - [4.4 Data-driven testing](#44-data-driven-testing)
    - [4.5 Assertion và đồng bộ](#45-assertion-và-đồng-bộ)
    - [4.6 Flaky test](#46-flaky-test)
    - [4.7 Cô lập test và vòng đời dữ liệu](#47-cô-lập-test-và-vòng-đời-dữ-liệu)
    - [4.8 Báo cáo và bằng chứng khi fail](#48-báo-cáo-và-bằng-chứng-khi-fail)
    - [4.9 Tích hợp CI/CD](#49-tích-hợp-cicd)
    - [4.10 Kỹ thuật thiết kế test cho E2E](#410-kỹ-thuật-thiết-kế-test-cho-e2e)
    - [4.11 Nguyên tắc viết test dễ bảo trì](#411-nguyên-tắc-viết-test-dễ-bảo-trì)
  - [5. Khảo sát các công cụ](#5-khảo-sát-các-công-cụ)
    - [5.1 Tiêu chí khảo sát](#51-tiêu-chí-khảo-sát)
    - [5.2 Danh sách](#52-danh-sách)
    - [5.3 Ma trận so sánh](#53-ma-trận-so-sánh)
    - [5.4 Điểm yếu cần lưu ý](#54-điểm-yếu-cần-lưu-ý)
    - [5.5 Lựa chọn](#55-lựa-chọn)
    - [5.6 Kết luận khảo sát](#56-kết-luận-khảo-sát)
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
      - [Đo flaky test](#đo-flaky-test)
  - [2. WebdriverIO](#2-webdriverio)
    - [Giới thiệu](#giới-thiệu-1)
    - [Cách cài đặt](#cách-cài-đặt-1)
    - [Config và API quan trọng](#config-và-api-quan-trọng-1)
    - [Kịch bản demo](#kịch-bản-demo-1)
      - [Chuẩn bị](#chuẩn-bị-1)
      - [Coverage E2E](#coverage-e2e-1)
      - [Kịch bản #2: Mua hàng và xử lý đơn](#kịch-bản-2-mua-hàng-và-xử-lý-đơn-1)
      - [Kịch bản #3: Ma trận coupon](#kịch-bản-3-ma-trận-coupon)
  - [3. Ứng dụng AI Skill trong quy trình kiểm thử](#3-ứng-dụng-ai-skill-trong-quy-trình-kiểm-thử)
    - [3.1 Các Skill được sử dụng](#31-các-skill-được-sử-dụng)
    - [3.2 Quy trình áp dụng chung cho toàn dự án](#32-quy-trình-áp-dụng-chung-cho-toàn-dự-án)
    - [3.3 Nhận xét hiệu quả](#33-nhận-xét-hiệu-quả)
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

#### 1.1 Kiểm thử tự động là gì

Kiểm thử tự động (automation testing) là việc dùng chương trình để điều khiển hệ thống cần kiểm thử, thực hiện các bước giống người dùng, so sánh kết quả thực tế với kết quả mong đợi và ghi lại kết luận pass hoặc fail. Với web automation testing, chương trình điều khiển trình duyệt thật hoặc môi trường mô phỏng trình duyệt, mở trang, bấm nút, nhập liệu, chờ phản hồi rồi kiểm tra nội dung hiển thị.

Một hệ thống kiểm thử tự động luôn có ba phần:

1. **Controller:** công cụ mở trình duyệt, gửi thao tác và nhận sự kiện từ trang.
2. **Kịch bản:** chuỗi bước mô tả một luồng nghiệp vụ, ví dụ đăng nhập, thêm vào giỏ, thanh toán.
3. **Oracle:** điều kiện để kết luận test pass hay fail. Ví dụ: tổng tiền sau khi áp mã phải bằng 32.400.000 ₫.

Cần phân biệt hai việc: máy thực thi kịch bản, còn con người thiết kế kịch bản. Máy không tự biết một màn hình có đúng yêu cầu hay không, cũng không tự nghĩ ra trường hợp biên. Vì vậy kiểm thử tự động không thay thế tư duy kiểm thử, nó chỉ làm phần lặp lại nhanh và chính xác hơn.

So sánh nhanh giữa kiểm thử tay và kiểm thử tự động:

| Tiêu chí | Kiểm thử tay | Kiểm thử tự động |
|---|---|---|
| Cách thực hiện | Người bấm, nhập và quan sát | Script điều khiển trình duyệt |
| Tốc độ | Chậm, phụ thuộc số người | Nhanh, chạy song song được |
| Độ lặp lại | Dễ sai lệch giữa các lần | Giống nhau nếu môi trường ổn định |
| Chi phí ban đầu | Thấp | Cao, cần viết và bảo trì |
| Chi phí về sau | Tăng theo số lần chạy | Tăng khi giao diện hoặc yêu cầu đổi |
| Phù hợp | Khám phá, đánh giá giao diện | Hồi quy, smoke test, chạy trên CI |

#### 1.2 Vai trò và lợi ích

Kiểm thử tự động có các lợi ích chính:

- **Phản hồi nhanh:** sau mỗi thay đổi mã nguồn, chạy lại bộ test trong vài phút thay vì vài ngày.
- **Lưới an toàn hồi quy:** phát hiện tính năng cũ bị hỏng khi thêm tính năng mới, đặc biệt với các luồng thanh toán, phân quyền và tính tiền.
- **Lặp lại chính xác:** cùng một kịch bản chạy nhiều lần cho kết quả như nhau, không phụ thuộc trí nhớ người test.
- **Mở rộng độ phủ:** chạy được nhiều trình duyệt, nhiều kích thước màn hình, nhiều bộ dữ liệu trong cùng thời gian.
- **Bằng chứng kiểm thử:** lưu báo cáo, ảnh chụp, video và trace để đối chiếu khi có tranh chấp hoặc kiểm toán.
- **Hỗ trợ CI/CD:** tự động chặn một bản phát hành có lỗi nghiêm trọng trước khi lên môi trường thật.

Tuy nhiên, tự động hóa cần một khoản đầu tư. Chi phí gồm công viết ban đầu, công sửa khi giao diện đổi, hạ tầng chạy test và thời gian điều tra test fail. Vì lợi ích tỉ lệ với số lần chạy, kịch bản chỉ chạy vài lần thường không đáng tự động hóa; kịch bản chạy đều trong nhiều tháng thì thường tiết kiệm hơn so với làm tay.

#### 1.3 Khi nào nên và không nên tự động hóa

Nên tự động hóa khi:

- Luồng nghiệp vụ quan trọng, lặp lại nhiều lần, ví dụ đăng nhập, thêm vào giỏ, thanh toán.
- Cần chạy hồi quy sau mỗi lần thay đổi mã nguồn.
- Cần kiểm tra trên nhiều trình duyệt, nhiều môi trường hoặc nhiều bộ dữ liệu.
- Kịch bản có kết quả rõ ràng, đo được, ví dụ tổng tiền, trạng thái đơn, thông báo lỗi.
- Dữ liệu và môi trường có thể chuẩn bị tự động.

Không nên tự động hóa khi:

- Tính năng còn thay đổi liên tục, giao diện chưa ổn định; test sẽ hỏng liên tục và tốn công sửa.
- Kịch bản chỉ chạy một vài lần hoặc dùng một lần để kiểm tra.
- Kết quả phụ thuộc đánh giá chủ quan, ví dụ màu sắc có hài hòa hay bố cục có đẹp không.
- Phần cần kiểm tra khó tự động, ví dụ captcha, OTP từ thiết bị thật hoặc âm thanh.
- Chi phí viết và bảo trì lớn hơn giá trị nhận được.

Khi chọn luồng để tự động hóa, có thể chấm điểm theo bốn yếu tố: tần suất chạy, mức ảnh hưởng đến doanh thu, độ ổn định của giao diện và độ phức tạp dữ liệu. Luồng chạy thường xuyên, quan trọng và ít đổi giao diện nên được làm trước.

#### 1.4 Vị trí trong quy trình phát triển

**Mô hình V (V-model)**

Mô hình V ghép mỗi giai đoạn phát triển với một mức kiểm thử tương ứng. Cột bên trái là quá trình xây dựng, cột bên phải là quá trình kiểm tra. Càng lên cao, phạm vi kiểm tra càng rộng và càng gần yêu cầu người dùng.

| Giai đoạn phát triển | Mức kiểm thử tương ứng | Câu hỏi kiểm tra |
|---|---|---|
| Phân tích yêu cầu | Kiểm thử chấp nhận (acceptance test) | Hệ thống có đáp ứng nhu cầu người dùng không? |
| Thiết kế hệ thống | Kiểm thử hệ thống (system test) | Toàn bộ hệ thống có hoạt động đúng trong môi trường thật không? |
| Thiết kế kiến trúc | Kiểm thử tích hợp (integration test) | Các module ghép với nhau có đúng không? |
| Thiết kế chi tiết | Kiểm thử đơn vị (unit test) | Từng hàm, từng lớp có đúng không? |
| Viết mã nguồn | Kiểm thử đơn vị, kiểm thử tích hợp | Mã mới có làm hỏng hành vi cũ không? |

E2E nằm ở nhánh phải, gần mức kiểm thử chấp nhận và kiểm thử hệ thống. E2E kiểm tra một luồng nghiệp vụ hoàn chỉnh trên giao diện thật, backend thật và cơ sở dữ liệu thật. Vì phạm vi rộng, E2E phát hiện được lỗi tích hợp nhưng chạy chậm và khó chỉ ra chính xác dòng gây lỗi.

**Dịch chuyển trái (shift-left)**

Dịch chuyển trái là đưa kiểm thử lên sớm hơn: viết test cùng lúc với mã nguồn, kiểm tra yêu cầu trước khi lập trình, chạy unit test ngay trên máy. Lỗi càng phát hiện muộn càng tốn kém. Một lỗi logic ở unit test chỉ tốn vài phút, nhưng nếu lọt ra production có thể mất nhiều ngày điều tra và sửa dữ liệu.

**Kim tự tháp kiểm thử**

Kim tự tháp kiểm thử do Mike Cohn giới thiệu trong cuốn *Succeeding with Agile*. Ý tưởng chính gồm hai điểm: viết test ở nhiều mức độ khác nhau, và càng lên cao thì càng ít test.

| Tầng | Số lượng | Tốc độ | Chi phí bảo trì | Phạm vi | Ví dụ trong EShop |
|---|---|---|---|---|---|
| Unit | Nhiều nhất | Nhanh nhất | Thấp nhất | Một hàm, một lớp | Hàm tính tổng tiền, hàm kiểm tra mật khẩu mạnh |
| Integration | Vừa phải | Trung bình | Trung bình | Vài module, API, cơ sở dữ liệu | API checkout ghi đơn vào cơ sở dữ liệu |
| E2E | Ít nhất | Chậm nhất | Cao nhất | Một luồng người dùng hoàn chỉnh | Đăng nhập, thêm vào giỏ, áp coupon, thanh toán |

Nên xây tầng dưới trước. Bỏ qua unit test thì lỗi bị phát hiện muộn và phải sửa từ tầng thấp. Chỉ viết E2E thì bộ test chậm, dễ flaky và khó chỉ ra nguyên nhân.

Mô hình ngược lại là **ice cream cone**: rất nhiều test E2E, ít test đơn vị. Đây là anti-pattern vì bộ test chậm, tốn tài nguyên, hay fail do môi trường và khó bảo trì.

Một số nhóm phát triển frontend dùng **testing trophy** (Kent C. Dodds đề xuất): tăng test tích hợp, giữ unit test cho logic phức tạp và chỉ dùng một ít E2E cho luồng sống còn. Tên gọi có thể khác, nhưng ý chung vẫn là cân bằng độ tin cậy, tốc độ và chi phí.

Với EShop, chiến lược hợp lý là:

- Unit test cho hàm tính tiền, kiểm tra coupon và xử lý trạng thái đơn.
- Integration test cho API đăng nhập, giỏ hàng, checkout và phân quyền admin.
- E2E cho ba luồng sống còn của người mua: đăng nhập, thêm vào giỏ, thanh toán; thêm một luồng quản trị cho admin.
- Không dùng E2E để kiểm tra toàn bộ giá trị biên; phần đó nên do unit test đảm nhiệm.

#### 1.5 Các thành phần của một hệ thống kiểm thử tự động

| Thành phần | Nhiệm vụ | Ví dụ |
|---|---|---|
| Test runner | Phát hiện test, chạy theo thứ tự, gom kết quả | Playwright Test, Jest, Pytest |
| Bộ điều khiển trình duyệt | Mở trình duyệt, gửi thao tác, nhận sự kiện | WebDriver, CDP, giao thức riêng của Playwright |
| Bộ phân giải locator | Tìm phần tử trên trang theo công thức | `getByRole`, `getByLabel`, CSS selector |
| Thư viện assertion | So sánh thực tế với mong đợi | `expect(...).toBeVisible()` |
| Fixture và hook | Dựng dữ liệu, đăng nhập, dọn dẹp trước và sau test | `beforeEach`, fixture tự viết |
| Reporter | Tạo báo cáo cho người đọc và cho máy đọc | HTML report, JUnit XML, terminal summary |
| Quản lý dữ liệu test | Sinh, cấp phát và dọn dẹp dữ liệu | File JSON, factory, API seed |
| Hạ tầng CI | Chạy test tự động, lưu bằng chứng, chặn phát hành | GitHub Actions, GitLab CI, Jenkins |

Hiểu các thành phần này giúp chọn công cụ. Playwright gộp sẵn test runner, assertion, fixture và reporter. Selenium chỉ điều khiển trình duyệt, còn test runner và assertion phải dùng thư viện ngoài.

#### 1.6 Giới hạn của kiểm thử tự động

- Không đánh giá được bố cục, màu sắc và trải nghiệm người dùng một cách toàn diện.
- Không tìm được lỗi nằm ngoài kịch bản đã viết; kiểm thử khám phá vẫn cần con người.
- Không tự hiểu yêu cầu nghiệp vụ; nếu oracle viết sai, test vẫn pass và tạo cảm giác an toàn giả.
- Dễ flaky nếu môi trường, dữ liệu hoặc thời gian chờ không được kiểm soát.
- Chi phí bảo trì tăng nhanh khi giao diện hoặc yêu cầu thay đổi liên tục.
- Phụ thuộc kỹ năng của người viết test; test kém chất lượng có thể còn tệ hơn không có test.

Công cụ AI có thể gợi ý locator, sinh bản nháp test hoặc chỉ ra test hay fail. Tuy vậy, AI không thay thế người viết oracle. Nếu assertion sai, test vẫn xanh, nguy hiểm hơn vì tạo cảm giác đã kiểm tra xong. Vì vậy mọi test do AI sinh ra đều phải được đọc lại, chạy thử và đối chiếu với yêu cầu.

### 2. Thuật ngữ

Phần này gom các thuật ngữ thường gặp khi làm web automation testing. Các từ được chia theo nhóm để dễ tra cứu.

**Nhóm nền tảng web**

| # | Thuật ngữ | Giải thích | Ví dụ |
|---|---|---|---|
| 1 | DOM | Cấu trúc cây biểu diễn trang web. Mọi thao tác tự động đều dựa trên việc tìm và tương tác với các node trong cây này. | `div > form > input` |
| 2 | Selector | Chuỗi mô tả cách tìm phần tử, thường bằng CSS hoặc XPath. Selector là một cách viết locator. | `.product-card`, `//button[1]` |
| 3 | Locator | Công thức tìm phần tử, được phân giải lại mỗi lần thao tác. Khác với việc giữ một tham chiếu cố định đến phần tử. | `page.getByRole('button', { name: 'Mua' })` |
| 4 | SPA | Ứng dụng một trang, nội dung thay đổi bằng JavaScript thay vì tải lại toàn bộ trang. | React, Vue, Angular |
| 5 | Network request | Yêu cầu trình duyệt gửi đến server, thường là XHR hoặc fetch. Test có thể chờ hoặc chặn các request này. | `GET /api/products` |
| 6 | Network intercept | Chặn, sửa hoặc giả lập request và response giữa frontend và backend. | Đổi response để kiểm tra lỗi mạng |

**Nhóm cơ chế chạy test**

| # | Thuật ngữ | Giải thích | Ví dụ |
|---|---|---|---|
| 7 | Test runner | Chương trình phát hiện, chạy và tổng hợp kết quả test. | `npx playwright test` |
| 8 | Test suite | Tập hợp nhiều test case được chạy cùng nhau. | Toàn bộ thư mục `tests/` |
| 9 | Test case | Một tình huống kiểm tra có điều kiện đầu vào, các bước và kết quả mong đợi. | Đăng nhập sai mật khẩu phải báo lỗi |
| 10 | Assertion | Câu lệnh so sánh kết quả thực tế với kỳ vọng và quyết định test pass hay fail. | `expect(total).toHaveText('32.400.000 ₫')` |
| 11 | Test oracle | Nguồn xác định kết quả đúng. Có thể là yêu cầu, bảng tính, API khác hoặc chuyên gia. | FR-09 quy định giảm 10% |
| 12 | Auto-waiting | Công cụ tự chờ phần tử đủ điều kiện trước khi thao tác, thay vì ngủ cố định. | Chờ nút hiện, ổn định và nhận được click |
| 13 | Timeout | Thời gian tối đa cho một thao tác, một assertion hoặc cả test trước khi báo lỗi. | 3 giây cho một assertion |
| 14 | Retry | Chạy lại test fail, hoặc thử lại một assertion, nhằm giảm nhiễu do thời điểm. | `retries: 2` |
| 15 | Retrying assertion | Assertion tự thử lại đến khi đúng hoặc hết thời gian chờ. | `toBeVisible()` tự chờ |
| 16 | Headed | Chế độ hiện giao diện trình duyệt để quan sát. | `--headed` |
| 17 | Headless | Chế độ chạy trình duyệt không giao diện, nhanh và phù hợp CI. | Mặc định của Playwright |
| 18 | Slow motion | Chèn độ trễ giữa các thao tác để mắt người theo kịp khi demo. | `slowMo: 100` |
| 19 | Browser context | Phiên trình duyệt độc lập, có cookie và storage riêng. Dùng để chạy nhiều vai trò mà không lẫn phiên đăng nhập. | Context user và context admin |
| 20 | Trace | Bản ghi chi tiết gồm timeline, ảnh DOM, network và log của một lần chạy test. | Mở bằng `npx playwright show-trace` |
| 21 | Fixture | Tài nguyên dùng chung do công cụ cấp hoặc tự viết, có thể dựng môi trường trước và dọn dẹp sau mỗi test. | `page`, `request`, fixture tạo user |

**Nhóm thiết kế và dữ liệu**

| # | Thuật ngữ | Giải thích | Ví dụ |
|---|---|---|---|
| 22 | Test data | Dữ liệu chuẩn bị sẵn để chạy test. | Tài khoản mẫu, sản phẩm mẫu, coupon |
| 23 | Data-driven testing | Một luồng test chạy lặp với bảng dữ liệu nhiều dòng, mỗi dòng là một case. | Mỗi dòng dữ liệu sinh ra một test |
| 24 | POM (Page Object Model) | Cách gói mỗi trang web thành một class, ghi sẵn locator và thao tác. Test chỉ gọi class đó, khi giao diện đổi chỉ cần sửa một chỗ. | `LoginPage`, `CartPage` |
| 25 | Smoke test | Bộ test ngắn kiểm tra hệ thống có thể khởi động và các luồng chính có chạy được không. | Đăng nhập và mở trang chủ |
| 26 | Regression test | Bộ test kiểm tra tính năng cũ không bị hỏng sau khi thay đổi mã nguồn. | Chạy lại toàn bộ test sau mỗi PR |

**Nhóm chất lượng test**

| # | Thuật ngữ | Giải thích | Ví dụ |
|---|---|---|---|
| 27 | Flaky test | Test lúc pass lúc fail trên cùng một mã nguồn và cùng dữ liệu, thường do thời gian chờ, dữ liệu dùng chung hoặc môi trường không ổn định. | Test pass 7/10 lần |
| 28 | Quarantine | Tách test flaky khỏi đường chạy chính, theo dõi riêng và sửa dần để không chặn phát hành. | Chuyển test vào nhóm `@quarantine` |
| 29 | False positive | Test báo fail nhưng sản phẩm thực ra đúng, thường do test hoặc môi trường. | Chờ quá ngắn nên chưa thấy thông báo |
| 30 | False negative | Test báo pass nhưng sản phẩm thực ra sai, thường do assertion quá yếu. | Chỉ kiểm tra phần tử tồn tại, không kiểm tra nội dung |
| 31 | Coverage | Mức độ bao phủ của test, có thể đo theo dòng mã, nhánh, yêu cầu hoặc luồng nghiệp vụ. | Đếm số yêu cầu đã có ít nhất một test |

### 3. Quy trình thực hiện

Quy trình dưới đây gồm chín bước. Trong thực tế các bước lặp lại và chồng lên nhau, không nhất thiết đi tuần tự một lần rồi thôi.

1. **Xác định luồng cốt lõi.** Chọn việc lặp lại nhiều, ít thay đổi và quan trọng với người dùng như đăng nhập, tìm kiếm, giỏ hàng, thanh toán hoặc quản trị. Không cố tự động hóa mọi ngóc ngách vì thời gian chạy và chi phí bảo trì sẽ tăng nhanh. Chức năng mới làm lần đầu nên kiểm thử tay trước để hiểu hành vi, sau đó mới viết test tự động. Kết quả của bước này là danh sách luồng ưu tiên, gắn với mã yêu cầu chức năng và mức rủi ro.

2. **Chọn công cụ và công nghệ.** Dựa trên phí bản quyền, độ khó, mức phù hợp với hệ thống, ngôn ngữ của nhóm, khả năng gỡ lỗi và tích hợp CI. Nên thử nghiệm nhỏ trên chính ứng dụng thay vì chọn theo quảng cáo. Với EShop, Playwright phù hợp vì ứng dụng là web React, backend Express và cần nhiều phiên đăng nhập độc lập. Quyết định công cụ và lý do nên được ghi lại trong tài liệu nhóm.

3. **Thiết kế kịch bản test.** Viết test case rõ ràng từ yêu cầu, dùng các kỹ thuật như phân vùng tương đương, giá trị biên, bảng quyết định hoặc chuyển trạng thái. E2E chỉ chọn vài case tiêu biểu, không phủ mọi giá trị. Mỗi case cần có mã, điều kiện đầu vào, các bước, kết quả mong đợi và mức ưu tiên. Đầu ra là bảng test case có thể truy vết về yêu cầu.

4. **Thiết kế khung test.** Tách thư mục test, page object, dữ liệu, fixture và tiện ích. Quản lý secret và token riêng, không đưa vào mã nguồn. Cấu hình môi trường, timeout, trình duyệt và reporter ngay từ đầu để tránh sửa rải rác về sau. Kết quả là bộ khung thư mục, cấu hình chạy và quy ước đặt tên.

5. **Viết script.** Thực hiện theo thứ tự: mở trang, tìm phần tử bằng locator, thao tác, chờ đúng trạng thái, kiểm tra bằng assertion. Có thể dùng record and playback để tạo bản nháp, nhưng phải rút gọn, đổi sang locator theo vai trò và thêm assertion trước khi dùng chính thức. Không dùng thời gian chờ cố định nếu có thể chờ theo điều kiện. Đầu ra là file spec chạy được, đọc như một kịch bản nghiệp vụ.

6. **Chạy test.** Chạy local để sửa lỗi, sau đó chạy headless và chạy song song. Khi fail, xem screenshot, video, trace và log để tìm nguyên nhân. Phân loại lỗi thành lỗi sản phẩm, lỗi test, lỗi dữ liệu hoặc lỗi môi trường trước khi sửa. Kết quả là báo cáo chạy và danh sách lỗi đã phân loại.

7. **Báo cáo.** Ghi các bước tái hiện, đính kèm bằng chứng, tổng hợp tỷ lệ pass/fail, thời gian chạy và xu hướng theo thời gian. Báo cáo tốt phải trả lời được: lỗi gì, ở đâu, tái hiện thế nào, ảnh hưởng đến yêu cầu nào. Báo cáo phải đủ rõ để người ngoài nhóm đọc hiểu.

8. **Tích hợp CI/CD.** Chạy test khi có pull request, khi merge hoặc theo lịch. Lỗi ở luồng quan trọng nên chặn triển khai. Cấu hình lưu báo cáo và trace làm artifact, dùng cache trình duyệt và chia shard khi bộ test lớn. Kết quả là pipeline chạy tự động, có cổng chất lượng rõ ràng.

9. **Bảo trì.** Khi giao diện đổi, sửa locator và page object trước, chỉ viết lại test khi luồng nghiệp vụ thay đổi. Theo dõi test flaky, xóa test lỗi thời, cập nhật dữ liệu và review test như review mã nguồn. Cần giữ nhật ký bảo trì và theo dõi tỷ lệ flaky.

Bảng tóm tắt:

| Bước | Câu hỏi cần trả lời | Sản phẩm |
|---|---|---|
| 1. Luồng cốt lõi | Luồng nào quan trọng và lặp lại? | Danh sách luồng ưu tiên |
| 2. Công cụ | Công cụ nào phù hợp với nhóm và hệ thống? | Quyết định kèm lý do |
| 3. Kịch bản | Case nào đại diện cho rủi ro? | Bảng test case |
| 4. Khung test | Test được tổ chức và cấu hình thế nào? | Bộ khung thư mục |
| 5. Script | Các bước đã tự động chưa? | Spec chạy được |
| 6. Chạy | Lỗi thuộc loại nào? | Báo cáo chạy |
| 7. Báo cáo | Ai đọc và cần thấy gì? | Báo cáo kiểm thử |
| 8. CI/CD | Khi nào chạy và khi nào chặn? | Pipeline |
| 9. Bảo trì | Test còn đúng và ổn định không? | Nhật ký bảo trì |

### 4. Các nội dung của kiểm thử tự động

Phần này trình bày các khái niệm dùng chung cho nhiều công cụ. Playwright chỉ là một cách hiện thực các ý tưởng bên dưới.

#### 4.1 Locator

Locator là công thức tìm phần tử, không phải bản thân phần tử. Mỗi lần thao tác, công cụ mới dùng công thức đó để tìm lại phần tử trên trang. Cách làm này tránh lỗi tham chiếu đến phần tử đã bị thay thế sau khi trang tải lại hoặc danh sách được vẽ lại.

Ví dụ, thay vì lưu một đối tượng nút rồi bấm, ta lưu câu "tìm nút có tên Thanh toán" và mỗi lần bấm mới đi tìm. Nếu giao diện đổi vị trí nhưng tên nút vẫn giữ nguyên, test vẫn chạy đúng.

Các cách tìm phần tử thường gặp:

| Cách tìm | Dùng khi | Ví dụ |
|---|---|---|
| Theo vai trò và tên | Phần tử có vai trò accessibility rõ ràng | `getByRole('button', { name: 'Đăng nhập' })` |
| Theo nhãn | Ô nhập có nhãn hoặc `aria-label` | `getByLabel('Mật khẩu')` |
| Theo placeholder | Ô nhập chỉ có placeholder | `getByPlaceholder('Tìm kiếm...')` |
| Theo văn bản | Cần tìm theo nội dung người dùng thấy | `getByText('Hết hạn')` |
| Theo test id | Phần tử không có ngữ nghĩa, cần neo ổn định | `getByTestId('cart-badge')` |
| Theo CSS hoặc XPath | Trường hợp đặc biệt, không còn cách tốt hơn | `locator('input[type="password"]')` |

Thứ tự ưu tiên:

1. Tìm theo vai trò và tên hiển thị, ví dụ nút có tên "Đăng nhập".
2. Tìm theo nhãn của ô nhập.
3. Tìm theo nội dung văn bản.
4. Tìm theo thuộc tính dành riêng cho test như `data-testid`.
5. Tìm bằng CSS hoặc XPath, chỉ dùng khi các cách trên không đủ.

Thứ tự này ưu tiên những gì người dùng thực sự thấy. Khi lập trình viên đổi class CSS, thêm một lớp bọc hoặc sắp xếp lại DOM, locator theo vai trò vẫn đúng. Ngược lại, XPath tuyệt đối như `/html/body/div[3]/div[2]/button` sẽ hỏng ngay khi bố cục thay đổi.

Một locator tốt cần có ba tính chất:

- **Duy nhất:** chỉ khớp đúng phần tử cần thao tác. Nếu khớp nhiều, dùng `filter`, `nth` hoặc thu hẹp theo vùng chứa.
- **Ổn định:** không dựa vào class sinh tự động, id ngẫu nhiên, thứ tự cột hoặc văn bản thay đổi theo ngôn ngữ.
- **Có nghĩa:** người đọc test hiểu ngay đang thao tác với phần tử nào.

Ví dụ thu hẹp phạm vi:

```ts
const product = page.getByRole('listitem').filter({ hasText: 'iPhone 15 Pro Max' });
await product.getByRole('button', { name: 'Thêm vào giỏ' }).click();
```

Nếu không thu hẹp, `getByRole('button', { name: 'Thêm vào giỏ' })` sẽ khớp nhiều sản phẩm và báo lỗi strict mode.

Các lỗi thường gặp:

| Không nên | Nên | Lý do |
|---|---|---|
| `div:nth-child(3) > div > button` | `getByRole('button', { name: 'Thanh toán' })` | Bố cục đổi là hỏng |
| `.btn-primary-2` | `getByRole('button', { name: 'Lưu' })` | Class có thể bị đổi hoặc sinh tự động |
| XPath tuyệt đối từ gốc | Locator theo vùng chứa gần nhất | DOM đổi là hỏng |
| `text=30.000.000 ₫` | Kiểm tra theo `data-testid` hoặc regex | Giá và định dạng tiền có thể đổi |
| `nth(0)` khi có thể lọc theo tên | `filter({ hasText: '...' })` | Thứ tự phần tử có thể đổi |

SUT có vài lỗi giao diện nên repo phải dùng locator đặc thù:

- Ô đăng nhập không gắn nhãn với input, nên phải dùng `getByRole('textbox')` và `input[type="password"]`.
- Thẻ sản phẩm là phần tử cha của tiêu đề cấp hai, nên phải đi từ `heading` lên cha bằng `locator('..')`.
- Ảnh có `alt` rỗng sẽ bị ẩn khỏi cây accessibility, nên muốn kiểm tra `alt` phải dùng `locator('img')`.

Khi locator không tìm thấy, nên kiểm tra theo thứ tự: phần tử có trong DOM chưa, có bị che không, có nằm trong iframe không, có nhiều phần tử trùng không, và tên hiển thị có đúng không. Công cụ codegen hoặc chế độ chọn locator giúp xem nhanh phần tử nào đang khớp.

#### 4.2 POM (Page Object Model)

POM gói locator và thao tác của một trang vào một class. Test chỉ mô tả nghiệp vụ, không biết chi tiết HTML. Khi giao diện đổi, chỉ sửa page object thay vì sửa mọi test.

Ví dụ một page object đơn giản:

```ts
export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.getByRole('textbox').nth(0).fill(email);
    await this.page.locator('input[type="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }
}
```

Test chỉ cần gọi:

```ts
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login(user.email, user.password);
```

Quy ước nên giữ:

- Mỗi trang hoặc mỗi vùng chức năng lớn có một class.
- Class giữ locator và hàm thao tác như `goto`, `login`, `addToCart`.
- Assertion đặt trong test, không đặt trong page object.
- Không nhồi dữ liệu test vào page object.
- Không tạo một class quá lớn cho toàn bộ ứng dụng.
- Hàm thao tác nên chờ trạng thái cần thiết; không trả về chi tiết DOM.

Trong EShop, `tests/pages` chứa các page object như `LoginPage`, `HomePage`, `CartPage`, `ProductDetailPage` và `CheckoutPage`. Mỗi class chỉ giữ locator và thao tác của trang đó.

Ưu và nhược điểm của POM:

| Ưu điểm | Hạn chế |
|---|---|
| Giảm trùng lặp locator | Tăng thêm một lớp trừu tượng |
| Sửa giao diện một chỗ | Dễ biến thành class khổng lồ nếu không chia nhỏ |
| Test đọc như nghiệp vụ | Người mới phải học cấu trúc |
| Dễ tái sử dụng giữa các spec | Có thể che giấu thao tác phức tạp khó gỡ lỗi |

Khi bộ test còn rất nhỏ, có thể chưa cần POM. Nhưng khi cùng một form được dùng ở nhiều test, POM gần như là cách rẻ nhất để tránh sửa hàng chục chỗ khi giao diện đổi.

Một số biến thể:

- **Component object:** tách page object thành các thành phần nhỏ như header, giỏ hàng, bảng sản phẩm.
- **Screenplay pattern:** mô tả test bằng actor, task và action; linh hoạt hơn nhưng cũng phức tạp hơn.
- **Helper function:** với thao tác rất nhỏ, một hàm dùng chung có thể đủ, không cần class.

#### 4.3 Fixture

Fixture là cơ chế dựng môi trường trước khi test chạy và dọn dẹp sau khi test xong. Fixture giúp mỗi test nhận một môi trường sạch, không bị dữ liệu của test trước làm ảnh hưởng.

Vòng đời cơ bản:

1. Chuẩn bị tài nguyên: mở trình duyệt, tạo context, tạo user, đăng nhập, seed dữ liệu.
2. Chạy test.
3. Dọn dẹp: đóng context, xóa user, xóa đơn, giải phóng file tạm.

Bước dọn dẹp vẫn phải chạy khi test fail. Nếu không, dữ liệu rác sẽ tích lũy và làm hỏng các lần chạy sau.

Có hai loại thường gặp:

- Fixture có sẵn do công cụ cấp, ví dụ trang trắng, trình duyệt, context hoặc client gọi API.
- Fixture tự viết để tạo tài khoản, đăng nhập, chuẩn bị giỏ hàng hoặc xóa dữ liệu sau test.

Phạm vi của fixture:

| Phạm vi | Thời gian sống | Dùng cho |
|---|---|---|
| Mỗi test | Tạo mới trước test, dọn sau test | Dữ liệu riêng, user riêng, giỏ hàng riêng |
| Mỗi file | Dùng chung trong một file test | Tài nguyên đắt nhưng không thay đổi |
| Mỗi worker | Dùng chung cho các test trong một worker | Kết nối, cấu hình |
| Toàn bộ lần chạy | Tạo một lần cho cả suite | Server, database, tài khoản admin |

Fixture tốt có thời gian sống rõ ràng. Dữ liệu dùng cho cả bộ test và dữ liệu chỉ dùng trong một test cần được dọn đúng lúc; nếu không, test sau có thể fail vì dữ liệu cũ.

Ví dụ fixture tạo user riêng:

```ts
export const test = base.extend<{ user: TestUser }>({
  user: async ({ request }, use) => {
    const user = await registerViaAPI(request);
    await use(user);
    await deleteUserViaAPI(request, user);
  },
});
```

Trong test, khai báo `async ({ page, user })` là có ngay user sạch. Cách này nhanh hơn thao tác form và tránh dùng chung tài khoản, vốn có thể bị khóa sau vài lần đăng nhập sai.

Các lỗi thường gặp với fixture:

- Dùng chung một tài khoản cho nhiều test rồi một test đổi mật khẩu.
- Tạo dữ liệu nhưng không xóa, khiến lần chạy sau bị trùng email hoặc trùng mã đơn.
- Fixture phụ thuộc thứ tự chạy của test.
- Fixture quá lớn, dựng cả hệ thống cho một test nhỏ.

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
| Checkout khi chưa đăng nhập | Bị chặn hoặc chuyển đến đăng nhập |

Cách viết phổ biến là lặp qua mảng case:

```ts
for (const couponCase of COUPON_CASES) {
  test(`Coupon ${couponCase.code}: ${couponCase.expected}`, async ({ page }) => {
    await applyCoupon(page, couponCase.code);
    await expect(page.getByText(couponCase.expectedMessage)).toBeVisible();
  });
}
```

Dữ liệu có thể đặt ở nhiều dạng:

| Dạng | Phù hợp khi | Ghi chú |
|---|---|---|
| Mảng trong file test | Vài case đơn giản, chỉ dùng một nơi | Dễ đọc nhưng dễ phình to |
| JSON | Dữ liệu dùng cho nhiều spec, không cần tính toán | Dễ trao đổi, không có comment |
| CSV hoặc Excel | Người không lập trình cần sửa dữ liệu | Cần bước đọc và kiểm tra kiểu |
| Module TypeScript | Cần tính toán, kiểu dữ liệu, hàm hỗ trợ | Linh hoạt nhất |
| Sinh tự động | Cần nhiều dữ liệu ngẫu nhiên hoặc duy nhất | Dùng thư viện như Faker |

Dữ liệu nên đặt trong file riêng như JSON, CSV hoặc module dữ liệu. Không nên rải literal khắp spec. Với tài khoản dùng để đăng ký, nên sinh email duy nhất cho mỗi lần chạy để tránh trùng dữ liệu.

Một số nguyên tắc:

- Mỗi dòng có mã định danh để báo cáo dễ đọc, ví dụ `SAVE10-valid`.
- Kỳ vọng phải cụ thể, không ghi "thành công" chung chung.
- Dữ liệu nhạy cảm như mật khẩu thật, token, số thẻ phải đọc từ biến môi trường.
- Dữ liệu dùng xong phải dọn, đặc biệt khi test tạo đơn hoặc dùng coupon giới hạn lượt.
- Không đưa logic phức tạp vào file dữ liệu; nếu cần, dùng module TypeScript.

| Ưu điểm | Hạn chế |
|---|---|
| Thêm case chỉ cần thêm dòng dữ liệu | Báo cáo dễ trùng tên nếu không đặt mã rõ |
| Giảm trùng lặp mã test | Dữ liệu sai làm nhiều test fail cùng lúc |
| Dễ thấy độ phủ theo bảng | Khó biểu diễn case có luồng khác nhau hoàn toàn |
| Người nghiệp vụ có thể đóng góp dữ liệu | Cần quản lý dữ liệu và dọn dẹp cẩn thận |

Data-driven khác với keyword-driven. Keyword-driven tách cả hành động thành từ khóa; data-driven chỉ tách dữ liệu, còn luồng vẫn nằm trong mã. BDD dùng Given-When-Then để mô tả hành vi và cũng thường chạy nhiều dòng dữ liệu, nhưng trọng tâm là ngôn ngữ chung giữa các vai trò.

#### 4.5 Assertion và đồng bộ

Assertion là câu lệnh quyết định test pass hay fail. Assertion tốt kiểm tra đúng yêu cầu, không kiểm tra chi tiết cài đặt. Ví dụ nên kiểm tra tổng tiền hiển thị và thông báo cho người dùng, không nên kiểm tra tên biến trong state của React.

Có hai loại assertion:

- **Hard assertion:** fail ngay khi điều kiện sai, các bước sau không chạy.
- **Soft assertion:** ghi nhận lỗi rồi tiếp tục, cuối test tổng hợp tất cả lỗi. Phù hợp khi muốn kiểm tra nhiều điểm trên cùng một màn hình.

Đồng bộ là một trong những phần dễ gây lỗi nhất khi viết web automation. Trang web tải bất đồng bộ: HTML có trước, dữ liệu API đến sau, animation chạy thêm vài trăm mili giây, ảnh tải dần. Nếu script thao tác quá sớm, phần tử chưa sẵn sàng và test fail dù sản phẩm không sai.

Các cách chờ:

| Cách chờ | Cách làm | Đánh giá |
|---|---|---|
| Ngủ cố định | `waitForTimeout(2000)` | Nên tránh: chậm và vẫn có thể fail nếu mạng chậm hơn |
| Chờ ngầm | Driver tự chờ một khoảng khi tìm phần tử | Đơn giản nhưng khó kiểm soát |
| Chờ theo điều kiện | Chờ phần tử hiện, chờ URL đổi, chờ response | Tốt, rõ ràng |
| Auto-wait | Công cụ tự kiểm tra điều kiện trước khi thao tác | Tốt nhất nếu công cụ hỗ trợ |
| Web-first assertion | Assertion tự thử lại đến khi đúng | Tốt cho kiểm tra giao diện |

Trước khi bấm hoặc nhập, công cụ hiện đại kiểm tra một số điều kiện:

| Điều kiện | Ý nghĩa |
|---|---|
| Tồn tại | Phần tử có trong DOM |
| Hiển thị | Có kích thước khác 0 và không bị `display: none` hoặc `visibility: hidden` |
| Ổn định | Không còn di chuyển hoặc animation trong vài khung hình |
| Nhận sự kiện | Không bị phần tử khác che |
| Được bật | Không có thuộc tính `disabled` |
| Có thể nhập | Không phải chỉ đọc, với ô nhập |

Ví dụ nên và không nên:

```ts
// Không nên: ngủ cố định
await page.waitForTimeout(3000);

// Nên: chờ đúng trạng thái
await expect(page.getByText('Chào')).toBeVisible();

// Không nên: kiểm tra một lần rồi kết luận
expect(await page.getByText('Chào').isVisible()).toBe(true);

// Nên: assertion tự thử lại
await expect(page.getByText('Chào')).toBeVisible();
```

Các loại timeout cần phân biệt:

| Loại timeout | Ý nghĩa |
|---|---|
| Timeout của test | Tổng thời gian tối đa cho một test |
| Timeout của assertion | Thời gian tối đa để một điều kiện đúng |
| Timeout của thao tác | Thời gian tối đa để bấm, nhập hoặc chờ phần tử |
| Timeout điều hướng | Thời gian tối đa để tải trang hoặc chờ URL |

Assertion nên kiểm tra hành vi người dùng thấy. Ba câu hỏi để viết assertion tốt:

1. Người dùng sẽ thấy gì nếu tính năng đúng?
2. Nếu tính năng sai, dấu hiệu nào chắc chắn thay đổi?
3. Assertion có phân biệt được lỗi thật với thay đổi giao diện bình thường không?

#### 4.6 Flaky test

Flaky test là test lúc pass lúc fail trên cùng một mã nguồn và cùng dữ liệu. Nó làm mất niềm tin vào kết quả: khi test fail, không ai biết đó là lỗi sản phẩm hay chỉ là nhiễu. Vì vậy flaky là một trong những vấn đề tốn kém nhất của bộ test tự động.

Năm 2016, Google công bố khoảng 16% test của họ có mức độ flaky, khoảng 84% các lần chuyển từ pass sang fail liên quan đến test flaky, và họ dùng 2% đến 16% tài nguyên CI để chạy lại các test này. Flaky vì thế không phải chuyện riêng của một nhóm.

Nguyên nhân thường gặp:

| Nhóm nguyên nhân | Ví dụ | Hướng xử lý |
|---|---|---|
| Thời gian chờ | Ngủ cố định, chờ quá ngắn | Chờ theo trạng thái, dùng assertion tự thử lại |
| Dữ liệu dùng chung | Nhiều test dùng một tài khoản, một coupon | Sinh dữ liệu riêng, dọn dẹp sau test |
| Thứ tự chạy | Test B phụ thuộc dữ liệu test A tạo | Làm test độc lập, không chia sẻ trạng thái |
| Mạng và API | API chậm, timeout, mất kết nối tạm thời | Tăng timeout hợp lý, chặn hoặc giả lập API |
| Môi trường | Máy yếu, trình duyệt khác phiên bản | Ghim phiên bản, chạy trên môi trường chuẩn |
| Animation và overlay | Popup che nút, hiệu ứng chưa xong | Chờ phần tử ổn định, đóng popup chủ động |
| Chạy song song | Nhiều worker tranh nhau dữ liệu | Tách dữ liệu theo worker hoặc chạy tuần tự |
| Phụ thuộc bên thứ ba | Dịch vụ ngoài chậm hoặc đổi nội dung | Giả lập hoặc bỏ qua thành phần ngoài |

Cách phát hiện:

1. Chạy lặp một test nhiều lần, ví dụ 10 lần, và ghi số lần pass.
2. Bật retry có kiểm soát để xem test có tự khỏi khi chạy lại không.
3. Thêm độ trễ mạng để mô phỏng mạng chậm.
4. Theo dõi lịch sử kết quả theo từng test, không chỉ nhìn lần chạy gần nhất.
5. Tính tỷ lệ flaky:

```
Tỷ lệ flaky = số lần kết quả khác với kết quả phổ biến / tổng số lần chạy
```

Ví dụ test chạy 10 lần, pass 7 lần, fail 3 lần thì tỷ lệ flaky là 30%. Ngưỡng chấp nhận tùy nhóm; nhiều nhóm coi trên 1% đến 2% là cần điều tra.

Quy trình xử lý gồm năm bước:

1. **Tái hiện:** chạy lặp đúng test, đúng môi trường, ghi lại tỷ lệ fail.
2. **Khoanh vùng:** xác định fail ở bước nào, do chờ, dữ liệu, mạng hay thứ tự.
3. **Tìm nguyên nhân gốc:** đọc trace, log, network, so sánh lần pass và lần fail.
4. **Sửa:** thay đổi locator, cách chờ, cách tạo dữ liệu hoặc cách cô lập test.
5. **Xác minh:** chạy lặp lại nhiều lần, theo dõi thêm vài ngày trước khi đóng lỗi.

Không nên dùng retry để biến test đỏ thành xanh. Retry chỉ có ích khi dùng để đo mức độ flaky hoặc tạm thời bảo vệ pipeline trong lúc điều tra. Nếu lỗi là lỗi sản phẩm thật, retry sẽ che nó và làm hỏng niềm tin vào bộ test.

Với test flaky đã biết, có thể đưa vào **quarantine**: tách khỏi đường chạy chính, vẫn chạy riêng và theo dõi, giao người sửa trong thời hạn. Quarantine là biện pháp tạm, không phải cách xóa lỗi.

#### 4.7 Cô lập test và vòng đời dữ liệu

Test độc lập là test có thể chạy một mình, chạy theo thứ tự bất kỳ và cho cùng kết quả. Nhờ đó có thể chạy song song, chạy lại một test và gỡ lỗi.

Các nguồn gây phụ thuộc thường gặp:

- Dùng chung một tài khoản, một giỏ hàng hoặc một đơn hàng.
- Test sau đọc dữ liệu test trước tạo ra.
- Trạng thái ẩn trong biến toàn cục hoặc localStorage.
- Dùng email, số điện thoại hoặc mã coupon cố định.
- Không xóa dữ liệu sau khi test fail.

Vòng đời dữ liệu nên rõ ràng:

| Giai đoạn | Việc cần làm | Ví dụ |
|---|---|---|
| Tạo | Sinh dữ liệu duy nhất trước test | Email có timestamp và số ngẫu nhiên |
| Dùng | Chỉ test hiện tại dùng dữ liệu đó | Mỗi luồng checkout dùng một user riêng |
| Dọn | Xóa hoặc đánh dấu sau test | Xóa user, hủy đơn, hoàn lượt coupon |

Với dữ liệu đăng nhập, có hai cách:

- **Đăng nhập lại mỗi test:** chậm nhưng kiểm tra được cả luồng đăng nhập.
- **Tái sử dụng trạng thái đăng nhập:** lưu cookie hoặc storage state một lần, nạp lại cho các test khác. Nhanh hơn nhưng bỏ qua bước đăng nhập.

Cách thứ hai phù hợp với các test không liên quan đến đăng nhập. Vẫn nên có một vài test kiểm tra riêng luồng đăng nhập để không mất độ phủ.

Khi chạy song song, mỗi worker nên có dữ liệu riêng hoặc dùng tiền tố riêng. Nếu dùng chung database, cần cơ chế khóa hoặc tách schema. Chạy song song trên dữ liệu dùng chung là nguyên nhân flaky rất phổ biến.

#### 4.8 Báo cáo và bằng chứng khi fail

Báo cáo tốt giúp người đọc hiểu chuyện gì xảy ra mà không cần chạy lại test. Một báo cáo nên có:

- Tổng quan: số test, số pass, số fail, số skip, thời gian chạy.
- Danh sách test fail kèm tên file, tên test và vị trí assertion.
- Thông điệp lỗi rõ ràng: mong đợi gì, nhận được gì.
- Bằng chứng: ảnh chụp, video, trace, log console và log network.
- Phân loại lỗi: lỗi sản phẩm, lỗi test, lỗi dữ liệu, lỗi môi trường.
- Liên kết đến yêu cầu hoặc mã lỗi.

Các loại bằng chứng:

| Bằng chứng | Khi nào dùng | Điểm mạnh | Điểm yếu |
|---|---|---|---|
| Ảnh chụp | Fail giao diện, lỗi hiển thị | Nhẹ, xem nhanh | Chỉ là một thời điểm |
| Video | Cần xem diễn biến | Thấy được chuỗi thao tác | Nặng, khó tua chính xác |
| Trace | Gỡ lỗi sâu | Có timeline, DOM, network | File lớn, cần công cụ đọc |
| Log console | Lỗi JavaScript | Chỉ ra exception | Có thể rất nhiễu |
| Log network | Lỗi API, dữ liệu sai | Thấy request và response | Cần che dữ liệu nhạy cảm |

Với CI, nên lưu trace của test fail thay vì bật trace cho mọi test, vì trace rất nặng. Ảnh chụp và video có thể bật theo cấu hình để cân bằng giữa dung lượng và khả năng điều tra.

Phân loại lỗi trước khi sửa:

| Loại lỗi | Dấu hiệu | Hành động |
|---|---|---|
| Lỗi sản phẩm | Kết quả sai so với yêu cầu, tái hiện được bằng tay | Tạo bug, giữ test đỏ |
| Lỗi test | Locator sai, assertion sai, chờ sai | Sửa test |
| Lỗi dữ liệu | Dữ liệu cũ, trùng, thiếu điều kiện | Sửa cách tạo và dọn dữ liệu |
| Lỗi môi trường | Server chưa lên, mạng chậm, thiếu biến môi trường | Sửa hạ tầng, chạy lại |
| Flaky | Lúc pass lúc fail, không đổi mã | Điều tra theo quy trình flaky |

#### 4.9 Tích hợp CI/CD

CI/CD giúp test chạy tự động sau mỗi thay đổi. Một pipeline hợp lý chia test theo tốc độ:

| Giai đoạn | Khi nào chạy | Phạm vi | Mục tiêu |
|---|---|---|---|
| Kiểm tra tĩnh | Mỗi commit | Lint, kiểu dữ liệu | Bắt lỗi cú pháp sớm |
| Unit test | Mỗi commit | Hàm, lớp | Phản hồi trong vài giây |
| Integration test | Mỗi pull request | API, database | Kiểm tra ghép nối |
| E2E smoke | Mỗi pull request | Vài luồng sống còn | Chặn lỗi nghiêm trọng |
| E2E đầy đủ | Merge hoặc theo lịch | Toàn bộ luồng | Phát hiện hồi quy rộng |
| Kiểm tra hiệu năng | Theo lịch | Tải, độ trễ | Phát hiện suy giảm |

Nguyên tắc khi chạy trên CI:

- Chạy headless để tiết kiệm tài nguyên.
- Ghim phiên bản trình duyệt và hệ điều hành.
- Cache thư viện và trình duyệt giữa các lần chạy.
- Dùng biến môi trường hoặc kho secret, không ghi token vào mã.
- Lưu báo cáo, trace và video làm artifact.
- Chia shard khi bộ test lớn.
- Đặt timeout hợp lý để pipeline không treo.
- Có cổng chặn rõ ràng: lỗi ở luồng thanh toán hoặc đăng nhập phải chặn merge.

Không nên chạy toàn bộ E2E trên mỗi commit nếu bộ test dài, vì sẽ làm chậm vòng phản hồi. Cách cân bằng là chạy smoke test trên pull request và chạy đầy đủ theo lịch hoặc trước phát hành.

#### 4.10 Kỹ thuật thiết kế test cho E2E

E2E chỉ nên chọn ít case nhưng đại diện cho rủi ro. Các kỹ thuật thiết kế test hỗ trợ việc chọn case:

| Kỹ thuật | Cách làm | Ví dụ EShop |
|---|---|---|
| Phân vùng tương đương | Chia dữ liệu thành nhóm có cùng hành vi, chọn một đại diện mỗi nhóm | Mật khẩu đúng, sai, để trống |
| Giá trị biên | Kiểm tra sát ngưỡng | Đơn 499.999 ₫, 500.000 ₫, 500.001 ₫ |
| Bảng quyết định | Liệt kê tổ hợp điều kiện và hành động | Coupon hợp lệ, hết hạn, dưới ngưỡng, hết lượt |
| Chuyển trạng thái | Kiểm tra trạng thái hợp lệ và chuyển bị cấm | Đơn đã giao không được hủy |
| Phân tích rủi ro | Ưu tiên nơi dễ lỗi và ảnh hưởng lớn | Thanh toán, phân quyền admin |
| Đoán lỗi | Dựa kinh nghiệm để thử case bất thường | Gửi tổng tiền âm, sửa payload |

Ví dụ bảng quyết định cho coupon:

- Mã tồn tại, còn hạn, đủ ngưỡng, còn lượt: áp dụng giảm giá.
- Mã tồn tại, hết hạn: từ chối.
- Mã không tồn tại: từ chối.
- Mã tồn tại, dưới ngưỡng: từ chối.
- Mã tồn tại, hết lượt: từ chối.

Ví dụ máy trạng thái đơn hàng:

```
Chờ xác nhận -> Đã xác nhận -> Đang giao -> Đã giao
Chờ xác nhận -> Đã hủy
Đã xác nhận -> Đã hủy
Đang giao -> không được hủy
Đã giao -> không được hủy
Đã hủy -> không được giao
```

Test cần phủ cả chuyển đúng và chuyển bị cấm. Chỉ kiểm tra đường đúng sẽ bỏ sót lỗi phân quyền hoặc lỗi trạng thái.

Mỗi test case nên có cấu trúc:

| Thành phần | Nội dung |
|---|---|
| Mã | `CHECKOUT-03` |
| Tiêu đề | Áp coupon SAVE10 cho đơn đủ điều kiện |
| Yêu cầu | FR-09 |
| Điều kiện trước | Đã đăng nhập, giỏ có hai sản phẩm |
| Dữ liệu | Mã `SAVE10`, tổng 36.000.000 ₫ |
| Các bước | Mở checkout, nhập mã, bấm áp dụng |
| Kết quả mong đợi | Tổng còn 32.400.000 ₫, thông báo thành công |
| Ưu tiên | Cao |

Truy vết yêu cầu giúp biết phần nào đã có test, phần nào chưa. Với EShop có 22 yêu cầu chức năng, một bảng nhỏ ánh xạ mã yêu cầu sang test là đủ để thấy khoảng trống.

#### 4.11 Nguyên tắc viết test dễ bảo trì

Các nguyên tắc dưới đây áp dụng cho mọi loại test, không riêng E2E.

**Mỗi test một mục tiêu.** Tên test nên nói rõ hành vi và kết quả mong đợi. Test vừa kiểm tra đăng nhập vừa kiểm tra giỏ hàng sẽ khó biết lỗi ở đâu khi fail.

**Test độc lập.** Không phụ thuộc test khác, không phụ thuộc thứ tự chạy. Mỗi test tự chuẩn bị dữ liệu cần thiết.

**Cấu trúc ba phần.** Dùng Arrange - Act - Assert, hoặc Given - When - Then. Ba phần giúp người đọc thấy rõ đâu là chuẩn bị, đâu là hành động, đâu là kiểm tra.

**Không dùng thời gian chờ cố định.** Chờ theo điều kiện hoặc dùng assertion tự thử lại.

**Dùng dữ liệu riêng.** Sinh email, mã đơn hoặc coupon riêng cho từng lần chạy. Không dùng tài khoản dùng chung nếu có thể tránh.

**Assertion kiểm tra đúng yêu cầu.** Không chỉ kiểm tra phần tử tồn tại; kiểm tra nội dung, trạng thái và tác động nghiệp vụ.

**Giữ bộ E2E nhỏ.** Tập trung vào luồng quan trọng. Đẩy kiểm tra biên và tổ hợp dữ liệu xuống unit hoặc integration test.

**Không viết logic phức tạp trong test.** Test có vòng lặp lồng nhau, điều kiện phức tạp hoặc tính toán riêng sẽ khó tin cậy. Đưa logic vào helper có test riêng.

**Đặt tên rõ ràng.** Tên file, tên test và tên biến nên nói lên nghiệp vụ. Tránh `test1`, `foo`, `temp`.

**Review test như review mã nguồn.** Kiểm tra locator, assertion, dữ liệu và thời gian chờ. Test kém chất lượng sẽ tạo nợ kỹ thuật.

Một số mùi test thường gặp:

| Mùi | Biểu hiện | Cách sửa |
|---|---|---|
| Brittle | Hỏng khi giao diện đổi nhỏ | Dùng locator theo vai trò, bớt phụ thuộc DOM |
| Slow | Chạy quá lâu | Giảm phạm vi, tách dữ liệu, chạy song song |
| Flaky | Lúc pass lúc fail | Chờ đúng, cô lập dữ liệu, bỏ phụ thuộc ngoài |
| Duplicate | Nhiều test cùng thao tác | Dùng page object hoặc helper |
| God test | Một test kiểm tra quá nhiều | Tách theo mục tiêu |
| Mystery guest | Dữ liệu ẩn ở nơi khác | Đưa dữ liệu vào fixture rõ ràng |
| Assertion yếu | Chỉ kiểm tra tồn tại | Kiểm tra nội dung và trạng thái |

### 5. Khảo sát các công cụ

#### 5.1 Tiêu chí khảo sát

Nhóm dùng các tiêu chí sau để so sánh công cụ:

| Tiêu chí | Câu hỏi |
|---|---|
| Phí bản quyền | Có miễn phí cho sinh viên và nhóm nhỏ không? |
| Độ khó | Người mới cần bao lâu để viết test đầu tiên? |
| Ngôn ngữ và hệ sinh thái | Có phù hợp với TypeScript, React và Node.js không? |
| Phạm vi hỗ trợ | Web, API, mobile native hay desktop? |
| Auto-wait và độ ổn định | Có tự chờ phần tử và assertion tự thử lại không? |
| Gỡ lỗi | Có trace, video, ảnh chụp và công cụ xem lại không? |
| Chạy song song | Có context độc lập và chia shard không? |
| Tích hợp CI | Có hướng dẫn và ví dụ cho CI phổ biến không? |
| Cộng đồng | Tài liệu, câu hỏi và plugin có nhiều không? |
| Hỗ trợ AI | Có sinh test, tự sửa locator hoặc phân tích lỗi không? |

Không có công cụ nào đứng đầu mọi tiêu chí. Cách chọn phù hợp là gán trọng số cho từng tiêu chí theo bối cảnh dự án, chấm điểm từng công cụ, rồi kiểm chứng bằng một thử nghiệm nhỏ trên chính ứng dụng.

#### 5.2 Danh sách

**Công cụ truyền thống:** Playwright, Selenium 4, Cypress, WebdriverIO.

**Công cụ có hỗ trợ AI:** Mabl, Testim AI.

#### 5.3 Ma trận so sánh

| Tiêu chí | Playwright | Mabl | Cypress | Selenium 4 | Testim AI | WebdriverIO |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Phí bản quyền** | Miễn phí, mã nguồn mở (Apache 2.0) | Trả phí theo gói | Miễn phí khi chạy local (MIT), trả phí trên cloud | Miễn phí, mã nguồn mở (Apache 2.0) | Trả phí, có bản dùng thử | Miễn phí, mã nguồn mở (MIT) |
| **2. Độ khó** | Trung bình, cần biết JS/TS, Python, Java hoặc .NET | Dễ, thiên về low-code | Trung bình, cần biết JS/TS | Khó, cần kinh nghiệm và tự quản lý chờ | Dễ, thiên về low-code | Trung bình, cần biết JS/TS |
| **3. Phù hợp với EShop** | Rất tốt cho web và admin, mạnh về API, không hỗ trợ mobile native | Tốt cho web, mobile và API, mạnh về visual test | Tốt cho web, không hỗ trợ mobile native | Tốt cho web, có thể ghép Appium cho mobile | Tốt cho web và mobile, mạnh về mô phỏng mạng | Rất tốt cho web, admin và mobile |
| **4. Khả năng AI** | Không có sẵn, cần tích hợp qua MCP | Mạnh, có auto-healing và visual test | Có AI Studio, auto-healing và trợ lý AI | Không có sẵn | Mạnh, có auto-healing và sinh dữ liệu test | Không có sẵn, có MCP cho AI Agent |
| **5. Cộng đồng** | Lớn, tài liệu tốt, được Microsoft hỗ trợ | Nhỏ, hệ sinh thái đóng | Lớn, nhiều plugin và tài liệu | Lớn nhất, nhiều tài liệu cũ và mới lẫn lộn | Trung bình, phụ thuộc nhà cung cấp | Lớn trong hệ Node.js, nhiều plugin |

#### 5.4 Điểm yếu cần lưu ý

| Công cụ | Điểm yếu chính |
|---|---|
| Playwright | Không hỗ trợ mobile native; muốn dùng AI phải ghép qua công cụ ngoài |
| Selenium 4 | Phải tự xử lý chờ và hạ tầng; độ ổn định phụ thuộc người viết |
| Cypress | Chạy trong trình duyệt theo kiến trúc riêng; đa tab và đa origin phức tạp hơn; không hỗ trợ mobile native |
| WebdriverIO | Cấu hình và tổ chức file phức tạp hơn; một số cơ chế như auto-wait và context phải tự xử lý |
| Mabl | Trả phí, phụ thuộc nền tảng, khó tùy biến sâu |
| Testim AI | Trả phí, phụ thuộc nhà cung cấp, khó kiểm soát hoàn toàn logic test |

#### 5.5 Lựa chọn

**Playwright (chính)**

- Miễn phí, mã nguồn mở, phù hợp với sinh viên.
- Mạnh về kiểm thử web: nhiều trình duyệt, nhiều context độc lập, chặn và sửa request API.
- Có thể kiểm thử cả giao diện và API trong cùng một bộ test.
- Có trace viewer và báo cáo HTML hỗ trợ gỡ lỗi.
- Cộng đồng lớn, tài liệu tốt, có MCP hỗ trợ AI Agent.

**WebdriverIO**

- Miễn phí, chạy trên Node.js, đồng nhất với stack React và Vite của EShop.
- Cấu hình nhẹ hơn Selenium 4, có WebDriver, BiDi và CDP.
- Hỗ trợ web, admin và mobile qua Appium.
- Cộng đồng Node.js lớn, có MCP hỗ trợ AI Agent.

#### 5.6 Kết luận khảo sát

EShop cần kiểm thử ba luồng web trên trình duyệt thật, dùng nhiều phiên đăng nhập độc lập và có lúc phải can thiệp vào request. Playwright đáp ứng các yêu cầu này nên là lựa chọn chính. WebdriverIO phù hợp nếu nhóm muốn mở rộng sang mobile native hoặc đã quen hệ sinh thái WebDriver. Mabl và Testim AI hữu ích khi thiếu người viết mã hoặc cần visual test, nhưng chi phí bản quyền và mức độ kiểm soát là rào cản với bài seminar của sinh viên.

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

##### Đo flaky test

**Lệnh chạy:**

```bash
npm run test:flaky -- tests/auth/login.spec.ts -g "Test 1"
npx playwright test tests/auth/login.spec.ts -g "Test 1" --repeat-each=10 --retries=0
```

**Kết quả:**

- `test:flaky` chạy lặp 3 lần, retry tối đa 2 lần: 3 test, 3 pass, 0 fail, tổng 5,9 giây.
- Chạy lặp 10 lần, không retry: 10 test, 10 pass, 0 fail, 14,2 giây cho phần test và 20,8 giây tổng.
- Không có lần fail nào, nên tỷ lệ flaky đo được là 0%.

Các lần chạy trên đều là lặp của Login Test 1, không phải test mới, nên không cộng vào 25 test ở bảng coverage.

**Nhận xét:** Login Test 1 ổn định trong môi trường hiện tại. Đây chỉ là một test với 10 lần chạy, chưa đủ để kết luận cả bộ test không flaky. Các test `FIND-*` cố tình fail không được đưa vào phép đo, vì chúng fail do lỗi SUT chứ không phải flaky. Khi đo test khác, thay đường dẫn và bộ lọc `-g`; nếu muốn kiểm tra dưới mạng chậm, thêm `THROTTLE_MS=1000`.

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

### 3. Ứng dụng AI Skill trong quy trình kiểm thử

#### 3.1 Các Skill được sử dụng

Thay vì chỉ prompt rời rạc từng đoạn code, nhóm sử dụng bộ **Playwright Test Agents** chính thức của Microsoft kết hợp với các **Agent Skills** (`SKILL.md`) phổ biến trong cộng đồng kiểm thử để sinh và bảo trì đồng bộ toàn bộ bộ test (cả Playwright lẫn WebdriverIO) cho hệ thống EShop:

| Tên Skill / Agent | Nguồn thực tế | Vai trò trong dự án EShop |
| :--- | :--- | :--- |
| **`playwright-test-planner`** | Playwright Test Agents (Microsoft) | Đọc đặc tả chức năng (FR) và cấu trúc DOM của EShop để lên danh sách test case cho các nhóm Auth, Cart, Checkout và 3 kịch bản E2E. |
| **`playwright-test-generator`** | Playwright Test Agents (Microsoft) | Sinh mã nguồn kiểm thử tự động từ bản kế hoạch, tự động chọn locator theo vai trò (`getByRole`, `getByPlaceholder`) và viết web-first assertion. |
| **`e2e-testing-patterns`** / **`playwright-skill`** | Cộng đồng Agent Skills (`anthropics/skills`, `obra/superpowers`) | Áp đặt quy chuẩn kiến trúc cho toàn repo: tách Page Object (`tests/pages/`), tách dữ liệu (`tests/data/`), dùng API seed user (`registerViaAPI`) thay vì lặp lại thao tác đăng ký trên UI. |

#### 3.2 Quy trình áp dụng chung cho toàn dự án

Toàn bộ 34 test Playwright và các spec WebdriverIO của nhóm đều được triển khai theo quy trình 3 bước thống nhất:

1. **Lập kế hoạch & chuẩn hóa quy tắc:** Nhóm nạp tài liệu đặc tả EShop cùng cấu trúc thư mục hiện có vào `playwright-test-planner` và `e2e-testing-patterns` để AI nắm rõ quy ước đặt tên, cấu trúc POM và các đặc thù DOM của ứng dụng (ví dụ: form đăng nhập thiếu label, thẻ sản phẩm cần truy xuất qua thẻ cha).
2. **Sinh mã hàng loạt theo từng phân hệ:** Dựa trên khung quy tắc đã thiết lập, `playwright-test-generator` lần lượt sinh dữ liệu mẫu (`users.json`, `products.json`, `coupons.json`), các lớp Page Object (`LoginPage`, `CartPage`, `CheckoutPage`) và các file `.spec.ts` cho từng nhóm chức năng. Với WebdriverIO, nhóm dùng lại chính bộ dữ liệu và kịch bản này để chuyển đổi sang cú pháp Mocha (`sc02.e2e.ts`, `sc03.e2e.ts`).
3. **Chạy thực nghiệm và hiệu chỉnh (Human-in-the-loop):** Nhóm chạy toàn bộ bộ test trên môi trường local (`workers: 1`), kiểm tra báo cáo HTML và Trace Viewer để rà soát kết quả. Các phần logic nghiệp vụ đặc thù (như dùng lại cùng một user để test giới hạn lượt dùng coupon hay dùng `page.route` sửa `total_amount` gửi lên server) được nhóm trực tiếp tinh chỉnh lại để đảm bảo Test Oracle chính xác.

#### 3.3 Nhận xét hiệu quả

* **Ưu điểm:** Giúp nhóm dựng khung POM, tách dữ liệu JSON và viết đồng loạt hàng chục test case nhanh và đồng nhất về phong cách code, hạn chế lỗi cú pháp hoặc dùng `waitForTimeout` tùy tiện.
* **Hạn chế:** AI đôi khi tự động sửa hoặc nới lỏng assertion khi thấy test fail, hoặc chưa hiểu hết các luồng chuyển trạng thái phức tạp giữa User và Admin. Vì vậy, nhóm luôn rà soát thủ công toàn bộ kết quả để đảm bảo các lỗi thực tế của SUT (`FIND-*`) được giữ đỏ đúng mục đích kiểm thử.

## IV. Tài liệu tham khảo

[1]. [freeCodeCamp.org & Beau Carnes - "Software Testing Course - Playwright, E2E, and AI Agents"](https://youtu.be/jydYq7oAtD8)\
[2]. [Playwright API documentation](https://playwright.dev/docs/api/class-playwright)\
[3]. [WebdriverIO v10 API documentation](https://webdriver.io/docs/api/)\
[4]. [expect-webdriverio matchers documentation](https://webdriver.io/docs/api/expect-webdriverio/)\
[5]. [Playwright - Best Practices](https://playwright.dev/docs/best-practices)\
[6]. [Playwright - Auto-waiting and actionability](https://playwright.dev/docs/actionability)\
[7]. [Martin Fowler - The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)\
[8]. [Google Testing Blog - Flaky Tests at Google and How We Mitigate Them](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html)
