# 11 Bước Phân Định (Ignatian Discernment)

Website nghiên cứu học thuật tập trung về đề tài phân định I-Nhã (Ignatian Discernment) và quy trình 11 bước ra quyết định theo truyền thống Linh Thao (Spiritual Exercises) của Thánh I-Nhã Loyola. Được thiết kế theo phong cách Học thuật Minimalist chuyên sâu.

## Tổng Quan Dự Án

Trang web này ghi chép những bài nghiên cứu làm nền tảng ứng dụng nghệ thuật phân định vào đời sống hiện đại, bao gồm giải quyết khủng hoảng quyết định, lựa chọn nghề nghiệp và định hướng hành trình nội tâm căn tính. Giao diện được thiết kế để tạo sự điềm tĩnh và dễ chú tâm nhất.

## Tech Stack (Cấu trúc học thuật)

- **Biên dịch Frontend:** Next.js 15 (App Router chuẩn)
- **Thiết kế Styling:** Tailwind CSS v4, `typography` class
- **Typogaphy (Phông chữ):** 
  - `Playfair Display` (Chuyên biệt cho Tiêu đề trang)
  - `Noto Serif` (Dùng cho nội dung văn bản Body, tối ưu dấu chuẩn chỉ Tiếng Việt)

## Thiết Kế & UI/UX Đặc Biệt

- **Cấu trúc màu:** Nền giấy kem `#F9F6F0` dịu nhẹ cho mắt độc giả, foreground đen nhạt `#292524`. Những đoạn chú thích Reference trên bài hiển thị xanh Navy với viền vàng Gold.
- **Tính năng UI:**
  - Sidebar Danh mục cố định (Table of Contents) bên trái xuất hiện vững chắc ngay từ máy tính bảng (1024px+). Trang bị thanh highlight bám sát theo hoạt động cuộn chuột vào sâu trong văn bản (Observer Tracking).
  - Tích hợp chuẩn trích dẫn Reference APA với link tham khảo hai chiều trên toàn bài viết.

## Cài đặt cục bộ (Local Development)

Nếu bạn muốn mở mã nguồn và thay đổi hoặc cập nhật giao diện, hãy chạy server phát triển trên máy như sau:

```bash
# Đầu tiên: Cài đặt packages dependencies
npm install

# Khởi chạy dịch vụ Next.js tại cổng :3000
npm run dev

# Mở trình duyệt Web của bạn tại
# http://localhost:3000
```

---
*Ad Maiorem Dei Gloriam.*
