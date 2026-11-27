# AI Instruction — Project Context & Coding Guidelines

## 1. Project Overview
- **Project Name:** EnglishPro & AI Tutor (AppLuyenThiTiengAnh)
- **Folder Path:** `D:\D\AppLuyenThiTiengAnh\`
- **Project Scope:** Nền tảng học và luyện thi tiếng Anh tích hợp AI, flashcard lặp lại ngắt quãng, thi thử trực tuyến, chat cộng đồng thời gian thực và luyện nói tương tác cùng AI Tutor.

## 2. Technology Stack & Configuration
- **Backend:** Java 17/21 + Spring Boot 3.3.4
  - **Frameworks:** Spring Web, Spring Security (JWT), Spring Data JPA, Spring WebSocket (STOMP).
  - **Database:** MySQL 8.x
    - **Database Name:** `appluyenthi_db`
    - **Connection URL:** `jdbc:mysql://localhost:3306/appluyenthi_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
    - **Username:** `root`
    - **Password:** `""` (Không có mật khẩu)
    - **Hibernate DDL:** `update` (Tự động sinh bảng và map quan hệ)
- **Frontend:** React 18 + Vite + TypeScript
  - **CSS:** Tailwind CSS
  - **Màu sắc chủ đạo:** **Xanh dương và Trắng** (Blue `#2563eb`, `#1d4ed8`, `#3b82f6` & White `#ffffff`, `#f8fafc`)
  - **Icons:** Lucide React
  - **Audio & Speech:** Web Speech API (SpeechSynthesis cho phát âm bản ngữ, SpeechRecognition cho thu âm giọng nói)
  - **Proxy:** Proxy requests `/api` và `/ws-chat` sang port `8080`.

## 3. Directory Layout
```text
AppLuyenThiTiengAnh/
├── Requirement/
│   └── AppLuyenTiengAnh_Requirement.md    # Tài liệu đặc tả chuẩn BA IT Starter Pack
├── AI_Instruction/
│   └── 01_Project_Context_Instruction.md   # File quy chuẩn vận hành này
├── backend/                                # Mã nguồn Spring Boot Java
│   ├── pom.xml
│   └── src/main/java/com/englishpro/
└── frontend/                               # Mã nguồn React SPA
    ├── package.json
    ├── vite.config.ts
    └── src/
```

## 4. Working Rules for Developers & AI
1. Luôn tuân thủ tài liệu đặc tả nghiệp vụ tại thư mục `Requirement/`.
2. Không tự ý thay đổi schema cơ sở dữ liệu nếu chưa cập nhật tài liệu BA tương ứng.
3. Giữ giao diện người dùng nhất quán theo phong cách hiện đại với 2 gam màu chủ đạo: Xanh dương và Trắng.
4. Mọi API nghiệp vụ trả về mã lỗi HTTP và thông điệp rõ ràng theo định dạng JSON.
