---
description: Tự động ghi nhận lịch sử tương tác AI phục vụ AI Audit Report (HW06)
alwaysApply: true
---

# Quy tắc Ghi Log AI Audit Report

Mỗi khi hoàn thành một tác vụ sinh test case, phân tích API, hoặc khi người dùng yêu cầu "log audit" / "lưu lịch sử AI", bạn BẮT BUỘC phải thực hiện quy trình ghi nhận tương tác vào file `hw06/AI_Audit_Report.md` theo các bước sau:

1. **Lấy thời gian thực tế:** Chạy lệnh terminal (`date "+%Y-%m-%d %H:%M:%S"` trên macOS/Linux hoặc `Get-Date -Format "yyyy-MM-dd HH:mm:ss"` trên Windows PowerShell) để lấy chính xác ngày giờ hiện tại của hệ thống, tuyệt đối không tự đoán thời gian.
2. **Định dạng dữ liệu ghi log:** Sử dụng đúng cấu trúc Markdown dưới đây và nối tiếp (append) vào cuối file `docs/AI_Audit_Report.md` (nếu file chưa tồn tại, hãy tạo mới kèm tiêu đề `# AI Audit Report` và dòng tuyên bố: `"I use AI tools for the following tasks:"`):

---
### Interaction #<Số_thứ_tự>
- **AI Tool:** <Tên chính xác của model/công cụ đang chạy, ví dụ: Claude 3.7 Sonnet / Gemini 2.5 Pro / Cursor Agent>
- **Date & Time:** <Kết quả ngày giờ vừa lấy từ terminal>
- **Prompt:** 
> <Ghi lại nguyên văn câu lệnh (prompt) của người dùng>
- **AI Output:**
<Trích xuất nguyên văn nội dung/code/test cases mà AI đã tạo ra trong lượt này>
---

3. **Lưu ý bảo mật:** Không ghi đè làm mất các log trước đó trong file `docs/AI_Audit_Report.md`. Nếu output quá dài (ví dụ > 35 test cases), hãy giữ nguyên toàn bộ bảng/danh sách test cases trong block code để đảm bảo tính minh bạch khi chấm bài.