# ENGLISH PRO - ỨNG DỤNG HỌC & LUYỆN THI TIẾNG ANH THÔNG MINH (AI TUTOR)

Dự án được xây dựng hoàn chỉnh theo phương pháp luận nghiệp vụ từ **Vibe BA IT Starter Pack** (Phạm Đức Kiên - FPT Software Innovation).

---

## 1. Cấu Trúc Thư Mục Dự Án
```text
D:\D\AppLuyenThiTiengAnh/
├── AppLuyenTiengAnh_Requirement.md        # File đặc tả yêu cầu nghiệp vụ gốc
├── Requirement/
│   └── AppLuyenTiengAnh_Requirement.md    # Tài liệu đặc tả chuẩn BA
├── AI_Instruction/
│   └── 01_Project_Context_Instruction.md   # Chỉ dẫn quy chuẩn vận hành dành cho AI
├── backend/                                # Java 17/21 + Spring Boot 3.3.4
│   ├── pom.xml
│   ├── src/main/resources/application.yml  # Cấu hình MySQL (database: appluyenthi_db, pass: "")
│   ├── src/main/resources/schema_mysql.sql # File DDL MySQL tạo bảng
│   └── src/main/java/com/englishpro/
└── frontend/                               # React 18 + Vite + TypeScript + Tailwind CSS
    ├── package.json
    ├── vite.config.ts
    └── src/
```

---

## 2. Công Nghệ & Màu Sắc Chủ Đạo
- **Màu sắc chủ đạo:** **Xanh dương và Trắng (Blue & White)**
  - Nền trắng tinh gọn, các khối card viền xanh nhạt, các nút hành động xanh dương nổi bật (`#2563eb`, `#1d4ed8`).
- **Backend:** Java Spring Boot 3.3.4, Spring Security, JWT, Spring Data JPA, WebSocket STOMP.
- **Frontend:** React, TypeScript, Tailwind CSS, Lucide Icons, Web Speech API.
- **Cơ sở dữ liệu:** MySQL 8.x / MariaDB
  - Tên Database: `appluyenthi_db`
  - URL: `jdbc:mysql://localhost:3306/appluyenthi_db`
  - Tài khoản: `root`
  - Mật khẩu: `""` (Không có mật khẩu)
  - Client MySQL: `C:\Users\MSII\mysql.exe`

---

## 3. Các Tính Năng Đã Triển Khai
1. **Đăng nhập & Đăng ký:** Hỗ trợ xác thực JWT và nút **1-Click Demo Login** cho Học viên & Admin.
2. **Bảng điều khiển (Dashboard):** Chuỗi ngày học Streak 🔥, chỉ số từ vựng, mục tiêu luyện thi TOEIC/IELTS.
3. **Kho Từ vựng (Vocabulary):** Lọc theo chủ đề, cấp độ CEFR A1-C2, phát âm audio bản ngữ và thêm vào thẻ Flashcard.
4. **Học Ngữ pháp (Grammar):** Bài giảng lý thuyết, công thức chuẩn, mini quiz tự động kiểm tra đáp án.
5. **Flashcard Spaced Repetition (SRS):** Lật thẻ 3D 2 mặt, 4 mức đánh giá (Lại - 10p, Khó - 1 ngày, Tốt - 3 ngày, Dễ - 7 ngày).
6. **Luyện Đề thi (Exam Simulation):** Đề thi TOEIC/IELTS bấm giờ đếm ngược, tự động nộp bài, phân tích kết quả và giải thích từng câu.
7. **Phòng Chat Cộng Đồng:** Kết nối WebSocket STOMP, giao diện chat hiện đại theo chủ đề học tập.
8. **Phòng Luyện Nói Cùng AI (AI Speaking Tutor):**
   - Hỗ trợ Micro thu âm trực tiếp tiếng Anh từ trình duyệt.
   - AI đóng vai Giám khảo IELTS / Bạn bè bản xứ.
   - Tự động phát hiện lỗi ngữ pháp, gợi ý cách nói tự nhiên hơn, chấm điểm phát âm và đọc phản hồi qua loa bằng giọng nói AI!

---

## 4. Cách Khởi Chạy Dự Án

### Bước 1: Khởi động MySQL Server
Đảm bảo dịch vụ MySQL đang chạy trên cổng `3306` (với user `root`, không mật khẩu).  
Bạn có thể dùng client tại: `C:\Users\MSII\mysql.exe -u root`

### Bước 2: Chạy Backend (Spring Boot)
Mở cửa sổ dòng lệnh tại `D:\D\AppLuyenThiTiengAnh\backend`:
```bash
mvn spring-boot:run
```
Backend sẽ khởi chạy tại: `http://localhost:8080` (Tự động nạp sẵn dữ liệu mẫu).

### Bước 3: Chạy Frontend (React Vite)
Mở cửa sổ dòng lệnh tại `D:\D\AppLuyenThiTiengAnh\frontend`:
```bash
npm run dev
```
Truy cập trình duyệt tại: `http://localhost:5173`
- Tài khoản học viên demo: `hocvien@englishpro.vn` / `12345678` (hoặc bấm nút "Học viên Demo" để đăng nhập 1 click).
- Tài khoản quản trị demo: `admin@englishpro.vn` / `admin123`.
