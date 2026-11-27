# TÀI LIỆU YÊU CẦU NGHIỆP VỤ & ĐẶC TẢ HỆ THỐNG
# DỰ ÁN: ỨNG DỤNG HỌC & LUYỆN THI TIẾNG ANH THÔNG MINH (ENGLISH PRO & AI TUTOR)

> **Phương pháp tiếp cận:** Chuẩn tài liệu phân tích nghiệp vụ theo tài liệu *Vibe BA IT Starter Pack* (Dữ liệu trung tâm $\rightarrow$ Actor $\rightarrow$ Screen List $\rightarrow$ Use Case $\rightarrow$ Screen Description $\rightarrow$ Use Case Specification $\rightarrow$ AI Instruction).  
> **Backend:** Java Spring Boot 3.x (Spring Security, Spring Data JPA, WebSocket/STOMP, Spring AI)  
> **Frontend:** React (Vite, TypeScript, Tailwind CSS, Lucide Icons)  
> **Database:** PostgreSQL  
> **AI Services:** LLM (OpenAI GPT-4o / Gemini 1.5 Flash), Whisper STT (Speech-to-Text), Web Speech/TTS (Text-to-Speech)  
> **Ngày phát hành:** 12/10/2026 | **Phiên bản:** v1.0.0

---

## MỤC LỤC

1. [TỔNG QUAN DỰ ÁN & BỐI CẢNH NGHIỆP VỤ](#1-tổng-quan-dự-án--bối-cảnh-nghiệp-vụ)
2. [CHƯƠNG 1: DỮ LIỆU LÀ TRUNG TÂM (DATA OBJECTS & STRUCTURE ANALYSIS)](#chương-1-dữ-liệu-là-trung-tâm-data-objects--structure-analysis)
   - 1.1 Khám phá Đối tượng dữ liệu (Discover Data Objects)
   - 1.2 Phân loại Đối tượng dữ liệu
   - 1.3 Mối quan hệ nghiệp vụ giữa các Data Objects
   - 1.4 Data Dictionary & Structure Analysis chi tiết (Phân tích sâu thuộc tính)
3. [CHƯƠNG 2: XÁC ĐỊNH ACTOR & PHÂN QUYỀN HỆ THỐNG](#chương-2-xác-định-actor--phân-quyền-hệ-thống)
   - 2.1 Danh sách Actor
   - 2.2 Ma trận phân quyền Actor theo Data Object (CRUD Matrix)
4. [CHƯƠNG 3: DANH SÁCH MÀN HÌNH (SCREEN LIST)](#chương-3-danh-sách-màn-hình-screen-list)
   - 3.1 Quy tắc xây dựng danh sách màn hình
   - 3.2 Bảng tổng hợp Screen List
   - 3.3 Thiết kế Layout chuẩn giao diện Web
5. [CHƯƠNG 4: DANH SÁCH USE CASE TỔNG THỂ (USE CASE INVENTORY)](#chương-4-danh-sách-use-case-tổng-thể-use-case-inventory)
   - 4.1 Quy tắc đặt tên Use Case theo chuẩn
   - 4.2 Bảng tổng hợp Use Case theo Màn hình và Nghiệp vụ
6. [CHƯƠNG 5: THIẾT KẾ & ĐẶC TẢ CHI TIẾT MÀN HÌNH (SCREEN DESCRIPTION)](#chương-5-thiết-kế--đặc-tả-chi-tiết-màn-hình-screen-description)
   - 5.1 SC_0001: Màn hình Đăng nhập / Đăng ký
   - 5.2 SC_0003: Màn hình Học từ vựng theo chủ đề
   - 5.3 SC_0005: Màn hình Luyện tập Flashcard (Spaced Repetition)
   - 5.4 SC_0007: Màn hình Làm bài thi trực tuyến (Exam Interface)
   - 5.5 SC_0009: Màn hình Phòng chat cộng đồng trực tuyến
   - 5.6 SC_0010: Màn hình Luyện nói và giao tiếp thông minh với AI Tutor
7. [CHƯƠNG 6: ĐẶC TẢ USE CASE CHI TIẾT (USE CASE SPECIFICATION)](#chương-6-đặc-tả-use-case-chi-tiết-use-case-specification)
   - 6.1 UC_0001: Đăng nhập bởi Người học
   - 6.2 UC_0004: Học thẻ ghi nhớ Flashcard bởi Người học
   - 6.3 UC_0006: Nộp bài và chấm điểm đề thi bởi Người học
   - 6.4 UC_0008: Gửi tin nhắn trong phòng chat bởi Người học
   - 6.5 UC_0009: Luyện nói và nhận phản hồi tức thì với AI Tutor bởi Người học
   - 6.6 UC_0012: Phê duyệt đề thi mới bởi Quản trị viên (Approval Workflow)
   - 6.7 UC_0013: Tự động nhắc nhở ôn tập Spaced Repetition bởi System (Batch Job)
8. [CHƯƠNG 7: BỘ KHUNG AI INSTRUCTION & CẤU TRÚC THƯ MỤC DỰ ÁN](#chương-7-bộ-khung-ai-instruction--cấu-trúc-thư-mục-dự-án)
   - 7.1 Cấu trúc thư mục chuẩn dự án AI-native
   - 7.2 File AI Instruction mẫu: `01_Project_Context_Instruction.md`

---

## 1. TỔNG QUAN DỰ ÁN & BỐI CẢNH NGHIỆP VỤ

### 1.1 Mục tiêu hệ thống
Ứng dụng **English Pro & AI Tutor** được xây dựng nhằm cung cấp nền tảng toàn diện hỗ trợ người học tiếng Anh nâng cao 4 kỹ năng (Nghe, Nói, Đọc, Viết) kết hợp ôn thi chứng chỉ (TOEIC, IELTS, THPT Quốc Gia). Điểm đột phá của hệ thống là ứng dụng trí tuệ nhân tạo (AI) trong việc đóng vai trò **Bạn học luyện nói (Speaking Partner)**, phát hiện và sửa lỗi ngữ pháp/phát âm tức thì, cùng thuật toán **Lặp lại ngắt quãng (Spaced Repetition)** giúp ghi nhớ từ vựng vĩnh viễn.

### 1.2 Phạm vi tính năng cốt lõi (Scope)
- **Quản lý tài khoản & Hồ sơ**: Đăng ký, đăng nhập (JWT/OAuth2), lưu lịch sử học tập, bảng xếp hạng.
- **Học Từ vựng (Vocabulary)**: Phân cấp theo chủ đề (Topic) và độ khó (CEFR: A1-C2), đi kèm phát âm audio, ngữ nghĩa, phiên âm IPA và câu ví dụ ngữ cảnh.
- **Học Ngữ pháp (Grammar)**: Các chuyên đề ngữ pháp cô đọng, ví dụ minh họa và mini-quiz củng cố.
- **Học thẻ thông minh (Flashcard)**: Cơ chế lật thẻ hai mặt, tính toán chu kỳ lặp lại ngắt quãng (Spaced Repetition Algorithm - SRS) dựa trên mức độ thuộc bài.
- **Luyện đề thi (Exam Simulation)**: Ngân hàng đề thi trắc nghiệm, bài nghe, đồng hồ bấm giờ đếm ngược, tự động chấm điểm, phân tích ma trận điểm mạnh/yếu kèm lời giải chi tiết.
- **Phòng Chat cộng đồng (Community Chat)**: Kênh chat công khai chia theo nhóm chủ đề (IELTS Speaking, Grammar Q&A, Giao tiếp tự do) hỗ trợ WebSocket tương tác thời gian thực.
- **Luyện nói cùng AI (AI Speaking & Roleplay)**: Hội thoại hai chiều thời gian thực (Microphone $\rightarrow$ Whisper STT $\rightarrow$ LLM Context Reasoning $\rightarrow$ TTS Audio). AI chấm điểm theo 4 tiêu chí IELTS/CEFR (Phát âm, Ngữ pháp, Từ vựng, Độ trôi chảy) và đưa ra gợi ý cách diễn đạt tự nhiên hơn.

### 1.3 Kiến trúc công nghệ định hướng
- **Frontend**: React 18+ (Single Page Application xây dựng trên Vite), TypeScript, Tailwind CSS, ShadcnuI/HeadlessUI, React Query, Zustand.
- **Backend**: Java 17 / 21, Spring Boot 3.x (Spring Web, Spring Security, Spring Data JPA, Spring WebSocket với STOMP, Spring AI / REST Client).
- **Cơ sở dữ liệu**: PostgreSQL 15+ (Lưu trữ quan hệ toàn bộ thực thể nghiệp vụ).
- **Caching & Realtime**: Redis (lưu trữ token phiên làm việc, cache bảng xếp hạng, pub/sub chat websocket).
- **Tích hợp AI**: OpenAI API (Whisper cho STT, GPT-4o-mini/GPT-4o cho NLP), Web Speech API hoặc ElevenLabs cho TTS.

---

## CHƯƠNG 1: DỮ LIỆU LÀ TRUNG TÂM (DATA OBJECTS & STRUCTURE ANALYSIS)

> *"Phần mềm không phải là thứ gì quá bí ẩn. Nó là nơi để chúng ta ghi nhận, sắp xếp và xử lý dữ liệu."* — Trích Vibe BA IT Starter Pack.

### 1.1 Khám phá Đối tượng dữ liệu (Discover Data Objects)
Từ đề bài nghiệp vụ luyện thi tiếng Anh, phân tích bóc tách các danh từ và thực thể cốt lõi mà hệ thống bắt buộc phải "ghi nhớ" và "theo dõi" theo thời gian:
1. Thông tin tài khoản người học, vai trò $\rightarrow$ **Người dùng**
2. Phân loại theo chủ đề, cấp độ $\rightarrow$ **Chủ đề**
3. Thư viện kho từ vựng chuẩn $\rightarrow$ **Từ vựng**
4. Bộ bài học và cấu trúc quy tắc ngữ pháp $\rightarrow$ **Bài học ngữ pháp**
5. Bộ danh mục thẻ ghi nhớ $\rightarrow$ **Bộ thẻ Flashcard**
6. Từng thẻ từ vựng trong bộ thẻ $\rightarrow$ **Thẻ Flashcard**
7. Lịch sử và trạng thái thuộc thẻ của học viên $\rightarrow$ **Lịch sử học Flashcard**
8. Kho đề thi và cấu trúc bài thi $\rightarrow$ **Đề thi**
9. Ngân hàng câu hỏi trong đề thi $\rightarrow$ **Câu hỏi**
10. Mỗi lượt làm bài của một học viên $\rightarrow$ **Lượt làm bài thi**
11. Chi tiết câu trả lời của từng câu hỏi trong bài làm $\rightarrow$ **Chi tiết bài làm thi**
12. Các phòng trao đổi thảo luận $\rightarrow$ **Phòng chat**
13. Các tin nhắn trao đổi trong phòng $\rightarrow$ **Tin nhắn chat**
14. Phiên tương tác luyện nói giữa học viên và AI $\rightarrow$ **Phiên luyện nói AI**
15. Từng lượt trao đổi câu thoại và nhận xét của AI $\rightarrow$ **Lượt hội đáp AI**

### 1.2 Phân loại Đối tượng dữ liệu (Data Object Classification)

| DO Code | DO Name | Phân loại | Mục đích tồn tại trong hệ thống |
| :--- | :--- | :--- | :--- |
| `DO_NguoiDung` | Người dùng | Master Data | Quản lý thông tin định danh, quyền hạn, tiến độ của người học và ban quản trị. |
| `DO_ChuDe` | Chủ đề | Reference Data | Danh mục phân loại bài học, từ vựng, bộ flashcard (VD: Du lịch, Công nghệ, IELTS...). |
| `DO_TuVung` | Từ vựng | Master Data | Thư viện từ vựng chuẩn dùng chung (từ, nghĩa, loại từ, IPA, audio, câu ví dụ). |
| `DO_BaiHocNguPhap` | Bài học ngữ pháp | Master Data | Kho bài giảng lý thuyết ngữ pháp và cấu trúc bài tập. |
| `DO_BoTheFlashcard` | Bộ thẻ Flashcard | Master Data | Tập hợp các thẻ flashcard theo chủ đề hoặc do cá nhân người học tự tạo. |
| `DO_TheFlashcard` | Thẻ Flashcard | Trung gian ("X trong Y") | Từng thẻ học cụ thể thuộc một bộ thẻ flashcard. |
| `DO_LichSuHocFlashcard` | Lịch sử học Flashcard | Transaction Data | Ghi nhận tiến độ Spaced Repetition (hộp ghi nhớ, ngày ôn tiếp theo, số lần ôn). |
| `DO_DeThi` | Đề thi | Master Data | Đề thi mẫu hoặc bài kiểm tra định kỳ (TOEIC, IELTS Reading, Grammar Test...). |
| `DO_CauHoi` | Câu hỏi | Trung gian ("X trong Y") | Danh sách các câu hỏi gắn liền với đề thi (audio đề bài, đoạn văn, đáp án A/B/C/D). |
| `DO_LuotLamBai` | Lượt làm bài thi | Transaction Data | Phiếu kết quả một lần thi của học viên (thời gian làm, tổng điểm, trạng thái nộp). |
| `DO_ChiTietBaiLam` | Chi tiết bài làm thi | Trung gian ("X trong Y") | Ghi nhận phương án học viên chọn cho từng câu hỏi và trạng thái Đúng/Sai. |
| `DO_PhongChat` | Phòng chat | Reference / Master | Các kênh chat chung theo chủ đề cộng đồng. |
| `DO_TinNhanChat` | Tin nhắn chat | Transaction Data | Dòng tin nhắn gửi theo thời gian thực của người dùng trong phòng chat. |
| `DO_PhienLuyenNoiAI` | Phiên luyện nói AI | Transaction Data | Ghi nhận một phiên thực hành hội thoại/luyện phát âm giữa người học và AI. |
| `DO_LuotHoiDapAI` | Lượt hội đáp AI | Trung gian ("X trong Y") | Lưu từng cặp câu nói: audio/text người học $\leftrightarrow$ phản hồi/gợi ý sửa lỗi của AI. |

### 1.3 Mối quan hệ nghiệp vụ giữa các Data Objects

```mermaid
erDiagram
    DO_NguoiDung ||--o{ DO_BoTheFlashcard : "sở hữu/tạo"
    DO_NguoiDung ||--o{ DO_LichSuHocFlashcard : "ghi nhận tiến trình"
    DO_NguoiDung ||--o{ DO_LuotLamBai : "thực hiện thi"
    DO_NguoiDung ||--o{ DO_TinNhanChat : "gửi tin nhắn"
    DO_NguoiDung ||--o{ DO_PhienLuyenNoiAI : "thực hiện luyện nói"

    DO_ChuDe ||--o{ DO_TuVung : "phân loại"
    DO_ChuDe ||--o{ DO_BaiHocNguPhap : "phân loại"
    DO_ChuDe ||--o{ DO_BoTheFlashcard : "phân loại"
    DO_ChuDe ||--o{ DO_DeThi : "phân loại"
    DO_ChuDe ||--o{ DO_PhienLuyenNoiAI : "ngữ cảnh hội thoại"

    DO_BoTheFlashcard ||--|{ DO_TheFlashcard : "bao gồm"
    DO_TuVung ||--o{ DO_TheFlashcard : "cung cấp dữ liệu gốc"
    DO_TheFlashcard ||--o{ DO_LichSuHocFlashcard : "theo dõi chu kỳ nhớ"

    DO_DeThi ||--|{ DO_CauHoi : "bao gồm"
    DO_DeThi ||--o{ DO_LuotLamBai : "được làm bởi"
    DO_LuotLamBai ||--|{ DO_ChiTietBaiLam : "bao gồm"
    DO_CauHoi ||--o{ DO_ChiTietBaiLam : "được chấm điểm"

    DO_PhongChat ||--|{ DO_TinNhanChat : "chứa"
    DO_PhienLuyenNoiAI ||--|{ DO_LuotHoiDapAI : "gồm các câu thoại"
```

---

### 1.4 Data Dictionary & Structure Analysis chi tiết

#### 1.4.1 Data Object: Người dùng (`DO_NguoiDung`)
- **DO Code**: `DO_NguoiDung`
- **DO Name**: Người dùng
- **DO Objective**: Lưu thông tin định danh, tài khoản đăng nhập, trạng thái hoạt động và cấp độ tiếng Anh hiện tại của học viên và quản trị viên.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã người dùng (ID)** | System generated | Có | Có | Khóa chính duy nhất. Format: `USR_####` (Số tự tăng từ 1). |
| **Họ và tên** | Free input | Có | Có | Họ tên đầy đủ người dùng. Ví dụ: "Nguyễn Văn An". |
| **Email** | Free input | Có | Có | Địa chỉ email dùng làm tài khoản đăng nhập (Duy nhất). |
| **Mật khẩu mã hóa** | Free input | Không | Có | Chuỗi mật khẩu băm (BCrypt Hash). |
| **Vai trò** | Select from list value | Có | Có | Value list: `HocVien`, `QuanTriVien`, `BienTapVien`. Mặc định: `HocVien`. |
| **Trình độ hiện tại** | Select from list value | Có | Có | Value list: `Beginner (A1-A2)`, `Intermediate (B1-B2)`, `Advanced (C1-C2)`. |
| **Mục tiêu học tập** | Select from list value | Có | Có | Value list: `GiaoTiep`, `IELTS`, `TOEIC`, `THPT_QG`. |
| **Trạng thái tài khoản** | Select from list value | Có | Có | Value list: `HoatDong`, `Khoa`. Mặc định: `HoatDong`. |
| **Ngày tạo** | System generated | Không | Có | Dấu thời gian hệ thống ghi nhận tạo tài khoản. |
| **Người tạo** | System generated | Không | Có | Tài khoản thực hiện tạo bản ghi (hoặc "System"). |
| **Ngày cập nhật** | System generated | Không | Có | Dấu thời gian cập nhật thông tin gần nhất. |
| **Người cập nhật** | System generated | Không | Có | Tài khoản thực hiện cập nhật gần nhất. |

---

#### 1.4.2 Data Object: Từ vựng (`DO_TuVung`)
- **DO Code**: `DO_TuVung`
- **DO Name**: Từ vựng
- **DO Objective**: Kho dữ liệu từ vựng tiếng Anh chuẩn mực để phục vụ học từ, tra cứu và tạo thẻ Flashcard.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã từ vựng (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `VOC_####`. |
| **Mã chủ đề (Parent ID)** | Select from list value | Có | Có | Mã chủ đề tham chiếu từ `DO_ChuDe`. |
| **Từ tiếng Anh** | Free input | Có | Có | Từ hoặc cụm từ (Word/Phrase). Ví dụ: "Accommodate". |
| **Loại từ** | Select from list value | Có | Có | Value list: `Verb`, `Noun`, `Adjective`, `Adverb`, `Idiom`, `Phrasal Verb`. |
| **Phiên âm IPA** | Free input | Có | Có | Ký hiệu ngữ âm quốc tế. Ví dụ: `/əˈkɒm.ə.deɪt/`. |
| **Nghĩa tiếng Việt** | Free input | Có | Có | Định nghĩa tiếng Việt rõ ràng, cô đọng. |
| **Câu ví dụ tiếng Anh** | Free input | Có | Có | Ví dụ ngữ cảnh chuẩn. |
| **Dịch câu ví dụ** | Free input | Có | Có | Dịch nghĩa câu ví dụ sang tiếng Việt. |
| **Đường dẫn âm thanh** | Free input | Có | Có | URL file phát âm giọng chuẩn (US/UK) hoặc sinh từ TTS. |
| **Cấp độ CEFR** | Select from list value | Có | Có | Value list: `A1`, `A2`, `B1`, `B2`, `C1`, `C2`. |
| **Trạng thái từ vựng** | Select from list value | Có | Có | Value list: `Đang dùng`, `Ngưng dùng`. |
| **Ngày tạo** | System generated | Không | Có | Dấu thời gian tạo bản ghi. |
| **Người tạo** | System generated | Không | Có | Tài khoản tạo (Biên tập viên/Admin). |
| **Ngày cập nhật** | System generated | Không | Có | Dấu thời gian cập nhật gần nhất. |
| **Người cập nhật** | System generated | Không | Có | Tài khoản cập nhật gần nhất. |

---

#### 1.4.3 Data Object: Bộ thẻ Flashcard (`DO_BoTheFlashcard`)
- **DO Code**: `DO_BoTheFlashcard`
- **DO Name**: Bộ thẻ Flashcard
- **DO Objective**: Quản lý các nhóm thẻ ghi nhớ flashcard theo từng chủ đề hoặc do cá nhân người học tự biên soạn.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã bộ thẻ (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `DECK_####`. |
| **Tên bộ thẻ** | Free input | Có | Có | Tên hiển thị. Ví dụ: "600 từ vựng TOEIC căn bản". |
| **Mô tả bộ thẻ** | Free input | Có | Có | Đoạn tóm tắt nội dung bộ thẻ. |
| **Mã người tạo (Parent ID)**| System generated | Có | Có | Mã người dùng tạo bộ thẻ (`DO_NguoiDung`). |
| **Loại bộ thẻ** | Select from list value | Có | Có | Value list: `HeThongChung` (toàn bộ học viên thấy), `CaNhan` (riêng tư). |
| **Tổng số thẻ** | System generated | Có | Không | Tính toán từ tổng số bản ghi con `DO_TheFlashcard`. |
| **Trạng thái bộ thẻ** | Select from list value | Có | Có | Value list: `Công bố`, `Nháp`, `Đóng`. |
| **Ngày tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Người tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Ngày cập nhật** | System generated | Không | Có | Audit trail hệ thống. |
| **Người cập nhật** | System generated | Không | Có | Audit trail hệ thống. |

---

#### 1.4.4 Data Object: Thẻ Flashcard (`DO_TheFlashcard`)
- **DO Code**: `DO_TheFlashcard`
- **DO Name**: Thẻ Flashcard
- **DO Objective**: Chi tiết nội dung mặt trước và mặt sau của từng thẻ học trong một bộ thẻ Flashcard.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã thẻ (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `CRD_####`. |
| **Mã bộ thẻ (Parent ID)** | System generated | Không | Có | Khóa ngoại gắn với `DO_BoTheFlashcard`. |
| **Mã từ vựng tham chiếu** | Select from list value | Có | Có | Tùy chọn liên kết với `DO_TuVung` để lấy audio/IPA tự động. |
| **Mặt trước (Câu hỏi/Từ)** | Free input | Có | Có | Thuật ngữ tiếng Anh, câu gợi ý hoặc hình ảnh. |
| **Mặt sau (Đáp án/Nghĩa)** | Free input | Có | Có | Giải nghĩa tiếng Việt, cấu trúc sử dụng, ví dụ. |
| **Gợi ý nhớ nhanh** | Free input | Có | Có | Mẹo ghi nhớ (Mnemonic tip) giúp nhớ lâu. |
| **Thứ tự sắp xếp** | Free input | Có | Có | Số nguyên xác định vị trí thẻ hiển thị trong bộ (1, 2, 3...). |
| **Ngày tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Người tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Ngày cập nhật** | System generated | Không | Có | Audit trail hệ thống. |
| **Người cập nhật** | System generated | Không | Có | Audit trail hệ thống. |

---

#### 1.4.5 Data Object: Lịch sử học Flashcard (`DO_LichSuHocFlashcard`)
- **DO Code**: `DO_LichSuHocFlashcard`
- **DO Name**: Lịch sử học Flashcard
- **DO Objective**: Ghi nhận trạng thái ghi nhớ của từng học viên đối với từng thẻ theo thuật toán Lặp lại ngắt quãng (Spaced Repetition / Leitner Box).

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã tiến trình (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `LOG_SRS_####`. |
| **Mã người dùng (Parent ID)**| System generated | Không | Có | Khóa ngoại gắn với `DO_NguoiDung`. |
| **Mã thẻ (Parent ID)** | System generated | Không | Có | Khóa ngoại gắn với `DO_TheFlashcard`. |
| **Cấp độ ghi nhớ (Hộp nhớ)**| System generated | Có | Có | Hộp từ 1 đến 5 (Box 1: Mới/Chưa thuộc $\rightarrow$ Box 5: Rất thuộc). |
| **Số lần ôn tập đúng** | System generated | Có | Có | Đếm số lần học viên đánh giá "Dễ" hoặc "Thuộc". |
| **Số lần ôn tập quên** | System generated | Có | Có | Đếm số lần học viên quên và phải học lại. |
| **Ngày ôn tập gần nhất** | System generated | Có | Có | Ngày giờ học viên lật thẻ gần nhất. |
| **Ngày cần ôn tiếp theo** | System generated | Có | Có | Tính tự động dựa theo Hộp nhớ (VD: Hộp 1: +1 ngày, Hộp 2: +3 ngày, Hộp 3: +7 ngày...). |
| **Trạng thái ghi nhớ** | System generated | Có | Có | Value list: `CanOnTapNgay`, `DangNho`, `ThanhThao`. |

---

#### 1.4.6 Data Object: Đề thi (`DO_DeThi`)
- **DO Code**: `DO_DeThi`
- **DO Name**: Đề thi
- **DO Objective**: Lưu thông tin cấu trúc một đề thi chuẩn (TOEIC, IELTS, Đề thi thử tổng hợp).

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã đề thi (ID)** | System generated | Có | Có | Khóa chính duy nhất. Format: `TEST_YYYYMMDD_####`. |
| **Tên đề thi** | Free input | Có | Có | Tên gọi rõ ràng. Ví dụ: "TOEIC Full Test 2026 - Đề số 01". |
| **Loại kỳ thi** | Select from list value | Có | Có | Value list: `TOEIC_Listening_Reading`, `IELTS_General`, `IELTS_Academic`, `THPT_QG`. |
| **Thời gian làm bài (Phút)** | Free input | Có | Có | Số phút quy định cho bài thi (VD: 60, 90, 120 phút). |
| **Tổng số câu hỏi** | System generated | Có | Có | Tự động tính từ số bản ghi con `DO_CauHoi`. |
| **Điểm tối đa** | Free input | Có | Có | Thang điểm chuẩn (VD: 990 điểm với TOEIC, 10 điểm với THPT). |
| **Trạng thái đề thi** | Select from list value | Có | Có | Value list: `Nháp`, `Chờ phê duyệt`, `Đã duyệt/Công bố`, `Đóng`. |
| **Ngày tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Người tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Ngày cập nhật** | System generated | Không | Có | Audit trail hệ thống. |
| **Người cập nhật** | System generated | Không | Có | Audit trail hệ thống. |

---

#### 1.4.7 Data Object: Câu hỏi đề thi (`DO_CauHoi`)
- **DO Code**: `DO_CauHoi`
- **DO Name**: Câu hỏi đề thi
- **DO Objective**: Chi tiết nội dung, đáp án và lời giải của từng câu hỏi trong đề thi.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã câu hỏi (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `QUES_####`. |
| **Mã đề thi (Parent ID)** | System generated | Không | Có | Khóa ngoại gắn với `DO_DeThi`. |
| **Số thứ tự câu** | Free input | Có | Có | Vị trí câu trong đề (1, 2, ..., N). |
| **Đoạn văn / Ngữ cảnh** | Free input | Có | Có | Đoạn văn đọc hiểu (Reading Passage) nếu có. |
| **File Audio nghe** | Free input | Có | Có | URL file âm thanh dành cho phần Listening. |
| **Nội dung câu hỏi** | Free input | Có | Có | Đề bài câu hỏi. |
| **Lựa chọn A** | Free input | Có | Có | Phương án lựa chọn A. |
| **Lựa chọn B** | Free input | Có | Có | Phương án lựa chọn B. |
| **Lựa chọn C** | Free input | Có | Có | Phương án lựa chọn C. |
| **Lựa chọn D** | Free input | Có | Có | Phương án lựa chọn D (nếu có). |
| **Đáp án đúng** | Select from list value | Không | Có | Value list: `A`, `B`, `C`, `D`. (Ẩn đối với học viên khi đang làm bài). |
| **Giải thích chi tiết** | Free input | Có | Có | Lời giải phân tích ngữ pháp, từ vựng vì sao chọn đáp án đó. |
| **Điểm của câu** | Free input | Có | Có | Trọng số điểm của câu hỏi. Mặc định: 1.0. |

---

#### 1.4.8 Data Object: Lượt làm bài thi (`DO_LuotLamBai`)
- **DO Code**: `DO_LuotLamBai`
- **DO Name**: Lượt làm bài thi
- **DO Objective**: Ghi nhận một phiên làm bài thi cụ thể của một học viên, lưu thời gian, số câu đúng và tổng điểm đạt được.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã lượt làm bài (ID)** | System generated | Có | Có | Khóa chính duy nhất. Format: `SUB_####`. |
| **Mã người dùng (Parent ID)**| System generated | Không | Có | Tham chiếu học viên thực hiện (`DO_NguoiDung`). |
| **Mã đề thi (Parent ID)** | System generated | Có | Có | Tham chiếu đề thi được làm (`DO_DeThi`). |
| **Thời gian bắt đầu** | System generated | Có | Có | Thời điểm nhấn nút "Bắt đầu làm bài". |
| **Thời gian nộp bài** | System generated | Có | Có | Thời điểm nhấn "Nộp bài" hoặc khi đồng hồ về 00:00. |
| **Thời gian làm bài thực tế**| System generated | Có | Có | Số giây hoặc phút học viên đã tiêu tốn. |
| **Số câu trả lời đúng** | System generated | Có | Có | Tổng số câu học viên chọn trùng với đáp án đúng. |
| **Tổng điểm đạt được** | System generated | Có | Có | Điểm số quy đổi theo thang điểm của đề thi. |
| **Trạng thái bài thi** | Select from list value | Có | Có | Value list: `Đang làm`, `Đã nộp`, `Đã chấm xong`. |

---

#### 1.4.9 Data Object: Chi tiết bài làm thi (`DO_ChiTietBaiLam`)
- **DO Code**: `DO_ChiTietBaiLam`
- **DO Name**: Chi tiết bài làm thi
- **DO Objective**: Lưu phương án chọn của học viên cho từng câu hỏi trong lượt làm bài để đối soát và xem lại lịch sử làm bài.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã chi tiết bài làm (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `SUB_ITEM_####`. |
| **Mã lượt làm bài (Parent ID)**| System generated | Không | Có | Khóa ngoại gắn với `DO_LuotLamBai`. |
| **Mã câu hỏi (Parent ID)** | System generated | Không | Có | Khóa ngoại gắn với `DO_CauHoi`. |
| **Phương án học viên chọn** | Select from list value | Có | Có | Value list: `A`, `B`, `C`, `D`, `Trống` (chưa chọn). |
| **Kết quả chấm** | System generated | Có | Có | Value list: `Đúng`, `Sai`, `Chưa trả lời`. |
| **Điểm đạt được** | System generated | Có | Có | Điểm số tính cho câu hỏi này. |

---

#### 1.4.10 Data Object: Phòng chat (`DO_PhongChat`)
- **DO Code**: `DO_PhongChat`
- **DO Name**: Phòng chat
- **DO Objective**: Quản lý các phòng trao đổi trực tuyến theo chủ đề để cộng đồng học viên cùng thảo luận.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã phòng chat (ID)** | System generated | Có | Có | Khóa chính duy nhất. Format: `ROOM_####`. |
| **Tên phòng chat** | Free input | Có | Có | Tên phòng. Ví dụ: "Luyện thi IELTS Speaking 7.0+". |
| **Mô tả phòng** | Free input | Có | Có | Nội quy và chủ đề trao đổi chính của phòng. |
| **Số thành viên tối đa** | Free input | Có | Có | Giới hạn số người tham gia đồng thời. Mặc định: 100. |
| **Trạng thái phòng** | Select from list value | Có | Có | Value list: `Mở`, `Tạm khóa`, `Đóng`. |
| **Ngày tạo** | System generated | Không | Có | Audit trail hệ thống. |
| **Người tạo** | System generated | Không | Có | Audit trail hệ thống. |

---

#### 1.4.11 Data Object: Tin nhắn chat (`DO_TinNhanChat`)
- **DO Code**: `DO_TinNhanChat`
- **DO Name**: Tin nhắn chat
- **DO Objective**: Lưu trữ các tin nhắn văn bản do người dùng trao đổi trong từng phòng chat.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã tin nhắn (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `MSG_####`. |
| **Mã phòng chat (Parent ID)**| System generated | Không | Có | Tham chiếu phòng chat gửi đến (`DO_PhongChat`). |
| **Mã người gửi (Parent ID)** | System generated | Không | Có | Mã tài khoản gửi tin (`DO_NguoiDung`). |
| **Tên người gửi** | System generated | Có | Không | Lấy tự động từ `DO_NguoiDung` để hiển thị trên khung chat. |
| **Nội dung tin nhắn** | Free input | Có | Có | Nội dung văn bản trao đổi (Tối đa 1000 ký tự). |
| **Thời gian gửi** | System generated | Có | Có | Dấu thời gian ghi nhận lúc tin nhắn đến server WebSocket. |
| **Trạng thái tin nhắn** | Select from list value | Không | Có | Value list: `Đã gửi`, `Đã thu hồi`. |

---

#### 1.4.12 Data Object: Phiên luyện nói AI (`DO_PhienLuyenNoiAI`)
- **DO Code**: `DO_PhienLuyenNoiAI`
- **DO Name**: Phiên luyện nói AI
- **DO Objective**: Quản lý một buổi thực hành giao tiếp hoặc luyện phát âm trực tiếp giữa học viên và AI Tutor.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã phiên luyện nói (ID)** | System generated | Có | Có | Khóa chính duy nhất. Format: `SPK_SESSION_####`. |
| **Mã người dùng (Parent ID)**| System generated | Không | Có | Mã học viên tham gia luyện nói (`DO_NguoiDung`). |
| **Chủ đề hội thoại** | Select from list value | Có | Có | Value list: `Job Interview`, `Daily Talk`, `IELTS Part 1`, `Travel & Food`... |
| **Vai trò của AI (Persona)** | Select from list value | Có | Có | Value list: `Examiner (Giám khảo)`, `Friend (Bạn bè)`, `HR Manager`... |
| **Điểm phát âm ước tính** | System generated | Có | Có | Điểm thang 100 do AI chấm theo độ chuẩn IPA. |
| **Điểm ngữ pháp & từ vựng** | System generated | Có | Có | Điểm thang 100 do AI đánh giá độ đa dạng từ và câu. |
| **Nhận xét tổng quan của AI**| System generated | Có | Có | Tóm tắt điểm mạnh và những lỗi người học hay lặp lại. |
| **Trạng thái phiên** | Select from list value | Có | Có | Value list: `Đang diễn ra`, `Đã hoàn thành`, `Hủy`. |
| **Thời gian bắt đầu** | System generated | Có | Có | Thời điểm mở phòng thoại AI. |
| **Thời gian kết thúc** | System generated | Có | Có | Thời điểm học viên bấm nút kết thúc phiên. |

---

#### 1.4.13 Data Object: Lượt hội đáp AI (`DO_LuotHoiDapAI`)
- **DO Code**: `DO_LuotHoiDapAI`
- **DO Name**: Lượt hội đáp AI
- **DO Objective**: Chi tiết từng cặp câu đối thoại qua lại trong một phiên luyện nói AI.

| Attribute name | Input type | Hiển thị | Store data | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Mã lượt hội đáp (ID)** | System generated | Không | Có | Khóa chính duy nhất. Format: `SPK_TURN_####`. |
| **Mã phiên (Parent ID)** | System generated | Không | Có | Khóa ngoại gắn với `DO_PhienLuyenNoiAI`. |
| **Số thứ tự lượt** | System generated | Có | Có | Số thứ tự tăng dần (1, 2, 3...) của lượt đối đáp. |
| **Audio người học** | System generated | Có | Có | URL lưu trữ đoạn ghi âm giọng nói của người học. |
| **Văn bản người học nói** | System generated | Có | Có | Kết quả chuyển đổi giọng nói sang văn bản (Whisper STT). |
| **Phản hồi của AI (Text)** | System generated | Có | Có | Nội dung câu trả lời/câu hỏi tiếp theo của AI. |
| **Phản hồi của AI (Audio)** | System generated | Có | Có | URL file phát âm giọng đọc của AI (Text-to-Speech). |
| **Chỉ ra lỗi sai ngữ pháp** | System generated | Có | Có | Ghi chú các từ/cụm từ sai ngữ pháp trong câu của học viên. |
| **Đề xuất cách nói hay hơn** | System generated | Có | Có | Câu gợi ý cải thiện (Native speaker suggestion). |

---

## CHƯƠNG 2: XÁC ĐỊNH ACTOR & PHÂN QUYỀN HỆ THỐNG

### 2.1 Danh sách Actor

1. **Người học (Learner / Học viên)**:
   - **Mục tiêu chính**: Đăng ký, đăng nhập tài khoản, tra cứu từ vựng, học ngữ pháp, lật thẻ flashcard theo chu kỳ nhớ, làm bài thi thử đếm giờ, tham gia phòng chat cộng đồng và thực hành giao tiếp tương tác với trợ lý AI.
   - **Hành vi**: Tạo đơn nộp bài thi, tạo bộ flashcard cá nhân, gửi tin nhắn chat, thực hiện phiên nói chuyện với AI.
2. **Biên tập viên / Giáo viên (Content Editor)**:
   - **Mục tiêu chính**: Xây dựng kho học liệu chuẩn mực, biên soạn bộ từ vựng, ngữ pháp, các đề thi thử và bộ thẻ flashcard của hệ thống.
   - **Hành vi**: Thêm/sửa từ vựng, tạo đề thi mới và gửi yêu cầu phê duyệt đề thi.
3. **Quản trị viên (System Admin)**:
   - **Mục tiêu chính**: Đảm bảo toàn bộ hệ thống vận hành an toàn, quản lý tài khoản người dùng, phê duyệt hoặc từ chối các đề thi mới do biên tập viên nộp, kiểm duyệt nội dung phòng chat.
4. **Đối tác AI (AI Engine / AI Assistant)**:
   - **Mục tiêu chính**: Phân tích giọng nói, dịch thuật, chuyển đổi STT/TTS, nhập vai đàm thoại và phân tích chấm điểm ngữ pháp/từ vựng tự động.
5. **Hệ thống tự động (System Scheduler / Batch Process)**:
   - **Mục tiêu chính**: Chạy ngầm định kỳ hàng ngày quét danh sách thẻ Flashcard đến hạn ôn tập để gửi thông báo nhắc nhở cho học viên.

### 2.2 Ma trận phân quyền Actor theo Data Object (CRUD Matrix)

| Data Object | Người học (Learner) | Biên tập viên (Editor) | Quản trị viên (Admin) | Ghi chú nghiệp vụ |
| :--- | :--- | :--- | :--- | :--- |
| `DO_NguoiDung` | R, U (Cá nhân) | R (Cá nhân) | C, R, U, D | Admin quản trị tài khoản, khóa tài khoản vi phạm. |
| `DO_TuVung` | R (Xem, nghe audio) | C, R, U | C, R, U, D | Từ vựng chỉ được quản lý bởi Editor/Admin. |
| `DO_BoTheFlashcard` | C, R, U, D (Bộ cá nhân) | C, R, U (Bộ hệ thống) | C, R, U, D | Học viên tự do tạo bộ thẻ riêng của mình. |
| `DO_LichSuHocFlashcard`| C, R, U (Cá nhân) | Không | R (Báo cáo) | Hệ thống tự cập nhật tiến trình ôn tập SRS. |
| `DO_DeThi` | R (Đề đã công bố) | C, R, U (Tạo đề) | C, R, U, D, Approve | Đề thi cần Admin duyệt trước khi xuất bản. |
| `DO_LuotLamBai` | C, R (Làm bài, xem lại) | R (Thống kê) | R, D (Xóa rác) | Học viên chỉ xem được bài của chính mình. |
| `DO_PhongChat` | R (Tham gia phòng) | R | C, R, U, D | Admin mở hoặc đóng phòng chat. |
| `DO_TinNhanChat` | C, R, D (Thu hồi của mình)| C, R | R, D (Xóa vi phạm) | Hỗ trợ gửi tin nhắn qua WebSocket. |
| `DO_PhienLuyenNoiAI` | C, R (Thực hiện luyện nói)| R (Mẫu tham khảo) | R (Audit/Chi phí token)| Tương tác 1-1 giữa học viên và AI. |

---

## CHƯƠNG 3: DANH SÁCH MÀN HÌNH (SCREEN LIST)

### 3.1 Bảng tổng hợp Screen List

| # | Screen Code | Screen Name | Actor sử dụng | Data Object chính | Screen Objective |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | `SC_0001` | Màn hình Đăng nhập & Đăng ký | Khách, Học viên | `DO_NguoiDung` | Màn hình này được sử dụng để xác thực tài khoản và cấp token truy cập hệ thống. |
| 2 | `SC_0002` | Màn hình Bảng điều khiển học tập (Dashboard) | Học viên | `DO_NguoiDung`, `DO_LichSuHocFlashcard` | Màn hình này được sử dụng để xem tổng quan tiến độ, chuỗi ngày học (streak) và gợi ý bài học hôm nay. |
| 3 | `SC_0003` | Màn hình Học từ vựng theo chủ đề | Học viên | `DO_TuVung`, `DO_ChuDe` | Màn hình này được sử dụng để tra cứu, học phát âm và lưu từ vựng vào bộ nhớ cá nhân. |
| 4 | `SC_0004` | Màn hình Học chuyên đề ngữ pháp | Học viên | `DO_BaiHocNguPhap` | Màn hình này được sử dụng để đọc lý thuyết ngữ pháp và làm mini-quiz thực hành. |
| 5 | `SC_0005` | Màn hình Luyện tập Flashcard (SRS) | Học viên | `DO_BoTheFlashcard`, `DO_TheFlashcard` | Màn hình này được sử dụng để lật thẻ ghi nhớ và đánh giá mức độ nhớ theo thuật toán ngắt quãng. |
| 6 | `SC_0006` | Màn hình Danh sách đề thi & Bộ lọc | Học viên | `DO_DeThi` | Màn hình này được sử dụng để tìm kiếm, chọn đề thi thử theo loại chứng chỉ và độ khó. |
| 7 | `SC_0007` | Màn hình Làm bài thi trực tuyến | Học viên | `DO_DeThi`, `DO_CauHoi`, `DO_LuotLamBai` | Màn hình này được sử dụng để làm bài kiểm tra có đếm giờ và nộp bài trực tuyến. |
| 8 | `SC_0008` | Màn hình Kết quả & Phân tích bài thi | Học viên | `DO_LuotLamBai`, `DO_ChiTietBaiLam` | Màn hình này được sử dụng để xem điểm thi, đáp án đúng và lời giải thích chi tiết từng câu. |
| 9 | `SC_0009` | Màn hình Phòng chat cộng đồng trực tuyến | Học viên, Admin | `DO_PhongChat`, `DO_TinNhanChat` | Màn hình này được sử dụng để trao đổi tin nhắn thời gian thực với những người học khác. |
| 10 | `SC_0010` | Màn hình Luyện nói tương tác với AI Tutor | Học viên | `DO_PhienLuyenNoiAI`, `DO_LuotHoiDapAI` | Màn hình này được sử dụng để thu âm giọng nói, đàm thoại trực tiếp với AI và nhận phản hồi chỉnh sửa. |
| 11 | `SC_0011` | Màn hình Quản lý kho đề thi (Admin/Editor)| Biên tập viên, Admin | `DO_DeThi` | Màn hình này được sử dụng để thêm mới, chỉnh sửa và phê duyệt các bộ đề thi trong hệ thống. |
| 12 | `SC_0012` | Màn hình Quản trị người dùng (Admin) | Admin | `DO_NguoiDung` | Màn hình này được sử dụng để theo dõi danh sách thành viên và phân quyền sử dụng. |

---

### 3.2 Thiết kế Layout chuẩn giao diện Web

#### Khung giao diện Web App:
```text
+--------------------------------------------------------------------------------------------------+
| HEADER: Logo EnglishPro | Trình độ: Intermediate | Chuỗi học: 🔥 7 ngày | Thông báo (3) | Avatar |
+------------------+-------------------------------------------------------------------------------+
| LEFT MENU        | BODY: VÙNG NỘI DUNG CHÍNH                                                     |
| - Tổng quan      | (Form / Thẻ tương tác / Danh sách / Bảng câu hỏi thi / Khung thoại AI)       |
| - Học từ vựng    |                                                                               |
| - Học ngữ pháp   |                                                                               |
| - Flashcard      |                                                                               |
| - Luyện đề thi   |                                                                               |
| - Chat cộng đồng |                                                                               |
| - AI Speaking 🎙️ |                                                                               |
+------------------+-------------------------------------------------------------------------------+
| FOOTER: Bản quyền English Pro - Trợ lý AI đồng hành luyện thi tiếng Anh 24/7                     |
+--------------------------------------------------------------------------------------------------+
```

---

## CHƯƠNG 4: DANH SÁCH USE CASE TỔNG THỂ (USE CASE INVENTORY)

### 4.1 Bảng tổng hợp Use Case

| # | Screen Code | Screen Name | Use Case Code | Use Case Name ("Làm gì bởi Ai") | Actor chính | Mục đích nghiệp vụ |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `SC_0001` | Đăng nhập/Đăng ký | `UC_0001` | Đăng nhập bởi Người học | Học viên | Xác thực danh tính và bắt đầu phiên học tập. |
| 2 | `SC_0001` | Đăng nhập/Đăng ký | `UC_0002` | Đăng ký tài khoản mới bởi Người học | Khách | Tạo tài khoản người học mới vào hệ thống. |
| 3 | `SC_0003` | Học từ vựng | `UC_0003` | Xem danh sách từ vựng theo chủ đề bởi Người học | Học viên | Tra cứu từ, nghe phát âm và xem ví dụ. |
| 4 | `SC_0005` | Luyện Flashcard | `UC_0004` | Học thẻ ghi nhớ Flashcard bởi Người học | Học viên | Lật thẻ, tự đánh giá để thuật toán SRS tính ngày ôn tiếp theo. |
| 5 | `SC_0005` | Luyện Flashcard | `UC_0005` | Tạo bộ thẻ Flashcard cá nhân bởi Người học | Học viên | Tự tạo bộ thẻ từ vựng riêng để ôn luyện. |
| 6 | `SC_0007` | Làm bài thi | `UC_0006` | Nộp bài và chấm điểm đề thi bởi Người học | Học viên | Gửi đáp án đã chọn, hệ thống tự động chấm điểm và tính tổng kết quả. |
| 7 | `SC_0008` | Kết quả thi | `UC_0007` | Xem lời giải chi tiết bài thi bởi Người học | Học viên | Đối chiếu đáp án đã chọn với đáp án chuẩn và đọc giải thích. |
| 8 | `SC_0009` | Phòng chat | `UC_0008` | Gửi tin nhắn trong phòng chat bởi Người học | Học viên | Gửi nội dung tin nhắn thời gian thực qua WebSocket. |
| 9 | `SC_0010` | Luyện nói AI | `UC_0009` | Luyện nói tương tác và nhận phản hồi với AI bởi Người học | Học viên | Thu âm nói tiếng Anh và nhận chấm điểm phát âm, ngữ pháp từ AI. |
| 10 | `SC_0011` | Quản lý đề thi | `UC_0010` | Tạo mới đề thi bởi Biên tập viên | Biên tập viên | Biên soạn đề thi mới kèm ngân hàng câu hỏi. |
| 11 | `SC_0011` | Quản lý đề thi | `UC_0011` | Gửi yêu cầu phê duyệt đề thi bởi Biên tập viên | Biên tập viên | Chuyển trạng thái đề sang "Chờ phê duyệt". |
| 12 | `SC_0011` | Quản lý đề thi | `UC_0012` | Phê duyệt đề thi mới bởi Quản trị viên | Quản trị viên | Đổi trạng thái đề thi sang "Đã duyệt/Công bố". |
| 13 | Hệ thống | Scheduler ngầm | `UC_0013` | Tự động nhắc nhở ôn tập Spaced Repetition bởi System | System | Quét lịch ôn tập hàng ngày và gửi thông báo cho học viên. |
| 14 | Dùng chung | Header | `UC_9001` | Xem danh sách thông báo bởi Người dùng | Người dùng | Xem thông báo nhắc học và cập nhật hệ thống. |
| 15 | Dùng chung | Header | `UC_9002` | Đăng xuất bởi Người dùng | Người dùng | Hủy token phiên làm việc hiện tại. |

---

## CHƯƠNG 5: THIẾT KẾ & ĐẶC TẢ CHI TIẾT MÀN HÌNH (SCREEN DESCRIPTION)

### 5.1 SC_0001: Màn hình Đăng nhập / Đăng ký
- **Mục tiêu màn hình**: Màn hình này được sử dụng để người dùng đăng nhập vào hệ thống hoặc tạo tài khoản mới.
- **Bố cục UI**:
  - *Khu vực A*: Form đăng nhập (Email, Mật khẩu, Nút "Đăng nhập", Nút chuyển "Đăng ký").
  - *Khu vực B*: Đăng nhập nhanh bằng bên thứ ba (Google OAuth2).
  - *Khu vực C*: Thông báo lỗi hoặc trạng thái phản hồi.

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Email | Input text | Yes | Yes | Nhập email đăng nhập. Validate: Đúng định dạng email tiêu chuẩn. |
| 2 | Mật khẩu | Input text (Password) | Yes | Yes | Mật khẩu truy cập. Tối thiểu 8 ký tự. |
| 3 | Nút "Đăng nhập" | Button | Yes | - | Kích hoạt `UC_0001`: Kiểm tra tài khoản, trả về JWT Token và chuyển sang `SC_0002`. |
| 4 | Nút "Đăng ký ngay" | Button | Yes | - | Chuyển đổi form sang chế độ đăng ký mới (`UC_0002`). |
| 5 | Đăng nhập với Google | Button | Yes | - | Điều hướng luồng xác thực Google OAuth2. |

---

### 5.2 SC_0003: Màn hình Học từ vựng theo chủ đề
- **Mục tiêu màn hình**: Màn hình này được sử dụng để người học tra cứu, xem danh sách từ vựng theo chủ đề, nghe phát âm và thêm vào danh sách yêu thích.
- **Bố cục UI**:
  - *Khu vực A (Bộ lọc)*: Dropdown Chủ đề, Dropdown Cấp độ CEFR, Ô tìm kiếm từ.
  - *Khu vực B (Danh sách từ vựng)*: Lưới hiển thị danh sách từ vựng (Từ, IPA, Loại từ, Nghĩa, Nút Audio, Nút "Thêm vào Flashcard").
  - *Khu vực C (Thanh điều hướng phân trang)*: Chuyển trang (Pagination).

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Chủ đề | Dropdown | Yes | No | Lấy danh sách từ `DO_ChuDe`. Mặc định: "Tất cả". |
| 2 | Cấp độ | Dropdown | Yes | No | Value list: `Tất cả`, `A1`, `A2`, `B1`, `B2`, `C1`, `C2`. |
| 3 | Tìm từ vựng | Search box | Yes | No | Nhập từ khóa tiếng Anh hoặc nghĩa tiếng Việt để lọc nhanh. |
| 4 | Lưới từ vựng | Table / Grid view | No | Yes | Hiển thị các từ vựng thỏa mãn điều kiện lọc. |
| 4.1| ↳ Từ & IPA | Column | No | - | Hiển thị [Từ tiếng Anh] in đậm và [Phiên âm IPA] màu xám. |
| 4.2| ↳ Loại từ & Nghĩa | Column | No | - | Hiển thị nhãn [Loại từ] (badge) và [Nghĩa tiếng Việt]. |
| 4.3| ↳ Phát âm | Button (Icon loa) | Yes | - | Bấm để phát file âm thanh từ [Đường dẫn âm thanh]. |
| 4.4| ↳ Thêm vào Flashcard | Button | Yes | - | Cho phép lưu từ này vào bộ flashcard cá nhân của người học. |

---

### 5.3 SC_0005: Màn hình Luyện tập Flashcard (Spaced Repetition)
- **Mục tiêu màn hình**: Màn hình này được sử dụng để người học lật thẻ ôn tập từ vựng hai mặt và tự đánh giá độ thuộc bài để hệ thống tính chu kỳ lặp lại ngắt quãng.
- **Bố cục UI**:
  - *Khu vực A*: Tiến trình học (Số thẻ còn lại trong ngày, Hộp nhớ hiện tại).
  - *Khu vực B*: Thẻ Flashcard trung tâm (Hiệu ứng lật 3D: Mặt trước là Từ vựng + Audio; Mặt sau là Nghĩa + Ví dụ + Tip).
  - *Khu vực C*: Các nút tự đánh giá (4 mức: "Quên - Học lại", "Khó", "Tốt", "Dễ").

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Tiến trình hôm nay | Label | No | Yes | Hiển thị: "Thẻ 5 / 20 cần ôn tập hôm nay". |
| 2 | Mặt trước của thẻ | Card Component | Yes | Yes | Hiển thị [Mặt trước] của `DO_TheFlashcard`. Nhấp chuột để lật sang mặt sau. |
| 3 | Mặt sau của thẻ | Card Component | No | Yes | Hiển thị [Mặt sau], phiên âm, câu ví dụ khi thẻ được lật. |
| 4 | Nút "Lại (Again)" | Button (Màu đỏ) | Yes | - | Đánh giá quên từ. Reset [Hộp nhớ] về 1. Cần ôn lại ngay trong 10 phút. |
| 5 | Nút "Khó (Hard)" | Button (Màu vàng) | Yes | - | Giữ nguyên [Hộp nhớ]. Lên lịch ôn lại sau 1 ngày. |
| 6 | Nút "Tốt (Good)" | Button (Màu xanh lam)| Yes | - | Tăng [Hộp nhớ] lên 1 cấp. Lên lịch ôn lại sau 3-5 ngày. |
| 7 | Nút "Dễ (Easy)" | Button (Màu xanh lục)| Yes | - | Tăng [Hộp nhớ] lên 2 cấp. Lên lịch ôn lại sau 7-14 ngày. |

---

### 5.4 SC_0007: Màn hình Làm bài thi trực tuyến (Exam Interface)
- **Mục tiêu màn hình**: Màn hình này được sử dụng để học viên thực hiện bài kiểm tra trắc nghiệm với thời gian thực và nộp bài chấm điểm.
- **Bố cục UI**:
  - *Khu vực A (Thanh tiêu đề bài thi)*: Tên đề thi, Đồng hồ đếm ngược (Countdown Timer), Nút "Nộp bài".
  - *Khu vực B (Nội dung câu hỏi)*: Khung đọc hiểu / Nghe audio, nội dung câu hỏi và 4 nút chọn Radio A, B, C, D.
  - *Khu vực C (Bảng điều hướng câu hỏi)*: Danh sách số thứ tự từ câu 1 đến N (Đổi màu khi đã chọn đáp án).

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Tên đề thi | Label | No | Yes | Hiển thị [Tên đề thi] từ `DO_DeThi`. |
| 2 | Đồng hồ đếm ngược | Timer Label | No | Yes | Đếm ngược từ [Thời gian làm bài] về 00:00:00. Khi về 0 tự động nộp bài. |
| 3 | Trình phát Audio nghe | Audio player | Yes | No | Phát file nghe cho các câu hỏi Listening. |
| 4 | Bảng chọn đáp án | Radio group | Yes | Yes | Cho phép chọn 1 trong 4 phương án: A, B, C, D. |
| 5 | Nút "Nộp bài" | Button | Yes | - | Hiển thị Modal xác nhận nộp bài. Kích hoạt `UC_0006`. |
| 6 | Bản đồ câu hỏi | Grid Button List | Yes | - | Nhấp vào số câu để cuộn nhanh đến câu hỏi tương ứng. |

---

### 5.5 SC_0009: Màn hình Phòng chat cộng đồng trực tuyến
- **Mục tiêu màn hình**: Màn hình này được sử dụng để học viên kết nối trao đổi kinh nghiệm học tập bằng tiếng Anh theo thời gian thực.
- **Bố cục UI**:
  - *Khu vực A (Sidebar)*: Danh sách các phòng chat (`DO_PhongChat`).
  - *Khu vực B (Khung hội thoại)*: Dòng thời gian tin nhắn (Avatar, Tên người gửi, Nội dung, Thời gian gửi).
  - *Khu vực C (Thanh nhập liệu)*: Ô nhập văn bản, nút gửi tin nhắn.

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Danh sách phòng chat | Navigation List | Yes | Yes | Bấm để chuyển phòng chat WebSocket tương ứng. |
| 2 | Khung tin nhắn | Message Stream | No | Yes | Hiển thị danh sách tin nhắn đẩy về từ WebSocket theo thời gian thực. |
| 3 | Ô nhập tin nhắn | Input text | Yes | Yes | Nhập nội dung chat. Tối đa 1000 ký tự. Hỗ trợ bấm `Enter` để gửi. |
| 4 | Nút "Gửi" | Button | Yes | - | Kích hoạt `UC_0008`: Gửi bản tin STOMP lên server Spring Boot. |

---

### 5.6 SC_0010: Màn hình Luyện nói tương tác với AI Tutor
- **Mục tiêu màn hình**: Màn hình này được sử dụng để người học thực hành phát âm và hội thoại với AI, nhận phân tích lỗi ngữ pháp và thang điểm phát âm.
- **Bố cục UI**:
  - *Khu vực A*: Chủ đề luyện nói & vai trò AI đang đóng (VD: IELTS Speaking Examiner).
  - *Khu vực B (Hội thoại hai chiều)*: Lịch sử đối đáp (Bong bóng thoại của AI kèm audio đọc mẫu $\leftrightarrow$ Bong bóng thoại của học viên kèm phân tích lỗi sai màu đỏ/xanh).
  - *Khu vực C (Bảng điều khiển giọng nói)*: Nút Microphone (Nhấn để nói / Thả để gửi), Sóng âm thanh (Waveform), Gợi ý câu mở đầu.

#### Detail Description:
| No | Label | Field type | Editable | Mandatory | Description |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | Chủ đề hội thoại | Badge / Label | No | Yes | Hiển thị chủ đề hiện tại (VD: "Discussing Favorite Books"). |
| 2 | Khung hội thoại AI | Chat Stream | No | Yes | Hiển thị các cặp thoại từ `DO_LuotHoiDapAI`. |
| 2.1| ↳ Audio AI đọc | Button (Icon loa) | Yes | - | Bấm để nghe lại giọng đọc của AI (giọng bản xứ chuẩn). |
| 2.2| ↳ Lỗi ngữ pháp phát hiện | Alert Box (Inline) | No | - | Hiển thị từ sai và giải thích cách sửa ngữ pháp chuẩn xác. |
| 2.3| ↳ Điểm phát âm lượt này | Badge | No | - | Điểm số đánh giá độ chuẩn xác phát âm (0 - 100%). |
| 3 | Nút Ghi âm (Microphone) | Toggle Button | Yes | - | Nhấn để bắt đầu thu âm từ Micro; Nhấn lần nữa để dừng và gửi sang Whisper AI. |
| 4 | Nút "Kết thúc phiên" | Button | Yes | - | Tổng kết phiên nói, hiển thị bảng đánh giá toàn diện (Score Report). |

---

## CHƯƠNG 6: ĐẶC TẢ USE CASE CHI TIẾT (USE CASE SPECIFICATION)

---

### 6.1 UC_0001 — Đăng nhập bởi Người học

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0001` |
| **UC Name** | Đăng nhập bởi Người học |
| **Mục đích** | Chức năng cho phép Người học nhập Email và Mật khẩu để xác thực và nhận JWT Token truy cập hệ thống. |
| **Trigger** | Người học bấm nút "Đăng nhập" trên màn hình `SC_0001`. |
| **Actor** | Người học (hoặc Người dùng nói chung) |
| **Pre-condition** | ❖ Người dùng đang ở màn hình `SC_0001`.<br>❖ Tài khoản của người dùng đã được đăng ký trước đó. |
| **Post-condition** | ❖ (Success) Hệ thống sinh mã JWT Token, lưu vào Session/Local Storage, chuyển hướng sang `SC_0002`.<br>❖ (Failure) Hệ thống không cấp token, giữ nguyên màn hình và hiển thị thông báo lỗi. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph User["Người học"]
        Start([Bắt đầu]) --> Step1["(1) Nhập Email, Mật khẩu và bấm nút Đăng nhập"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống"]
        Step1 --> Step2["(2) Kiểm tra tính hợp lệ của dữ liệu đầu vào"]
        Step2 --> CheckInput{"Dữ liệu hợp lệ?"}
        CheckInput -- Không hợp lệ --> Step2_1["(2.1) Hiển thị thông báo lỗi tương ứng"]
        Step2_1 --> Step1
        CheckInput -- Hợp lệ --> Step3["(3) Xác thực tài khoản với Cơ sở dữ liệu"]
        Step3 --> CheckAuth{"Thông tin chính xác?"}
        CheckAuth -- Thất bại --> Step3_1["(3.1) Hiển thị lỗi thông tin đăng nhập không đúng"]
        Step3_1 --> Step1
        CheckAuth -- Thành công --> Step4["(4) Sinh JWT Token và chuyển hướng vào Dashboard"]
        Step4 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (2), (2.1) | `BR_01` | **Kiểm tra dữ liệu (Validation rules):**<br>Hệ thống kiểm tra dữ liệu theo logic sau:<br>- Trường hợp [Email] rỗng thì hiển thị error message *"Vui lòng nhập địa chỉ email"绽.<br>- Trường hợp [Email] không đúng định dạng RFC 5322 thì hiển thị error message *"Định dạng email không hợp lệ"绽.<br>- Trường hợp [Mật khẩu] rỗng thì hiển thị error message *"Vui lòng nhập mật khẩu"绽.<br>- Nếu không có lỗi xảy ra thì hệ thống thực hiện luật tiếp theo. |
| (3), (3.1) | `BR_02` | **Xác thực tài khoản (Authentication rules):**<br>Hệ thống kiểm tra tài khoản theo logic sau:<br>- Trường hợp không tìm thấy bản ghi `DO_NguoiDung` thỏa mãn [Email] = giá trị nhập thì hiển thị error message *"Email hoặc mật khẩu không chính xác"绽.<br>- Trường hợp tìm thấy bản ghi nhưng so sánh mật khẩu mã hóa (BCrypt) không khớp thì hiển thị error message *"Email hoặc mật khẩu không chính xác"绽.<br>- Trường hợp [Trạng thái tài khoản] = "Khoa" thì hiển thị error message *"Tài khoản của bạn đã bị khóa. Vui lòng liên hệ hỗ trợ"绽.<br>- Nếu không có lỗi xảy ra thì hệ thống thực hiện luật tiếp theo. |
| (4) | `BR_03` | **Tạo phiên đăng nhập (Generate token rules):**<br>Hệ thống xử lý đăng nhập thành công theo logic sau:<br>- Sinh cặp Access Token và Refresh Token chứa Claims: [Mã người dùng], [Email], [Vai trò].<br>- Cập nhật [Ngày cập nhật] của bản ghi người dùng.<br>- Điều hướng người dùng sang màn hình `SC_0002` (Dashboard). |

---

### 6.2 UC_0004 — Học thẻ ghi nhớ Flashcard bởi Người học

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0004` |
| **UC Name** | Học thẻ ghi nhớ Flashcard bởi Người học |
| **Mục đích** | Chức năng cho phép Người học xem thẻ từ vựng, lật xem đáp án và chọn mức độ nhớ để cập nhật chu kỳ ôn tập Spaced Repetition. |
| **Trigger** | Người học bấm một trong các nút đánh giá ("Lại", "Khó", "Tốt", "Dễ") trên màn hình `SC_0005`. |
| **Actor** | Người học |
| **Pre-condition** | ❖ Người học đã đăng nhập.<br>❖ Có ít nhất 1 thẻ flashcard đến hạn ôn tập trong ngày hiện tại. |
| **Post-condition** | ❖ (Success) Cập nhật bản ghi `DO_LichSuHocFlashcard`, tính toán lại [Ngày cần ôn tiếp theo], chuyển sang thẻ tiếp theo.<br>❖ (Failure) Giữ nguyên trạng thái thẻ nếu có lỗi mạng. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph User["Người học"]
        Start([Bắt đầu]) --> Step1["(1) Xem mặt trước, lật mặt sau và bấm nút đánh giá (Lại/Khó/Tốt/Dễ)"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống"]
        Step1 --> Step2["(2) Tính toán thuật toán lặp lại ngắt quãng (Spaced Repetition)"]
        Step2 --> Step3["(3) Cập nhật dữ liệu tiến trình học DO_LichSuHocFlashcard"]
        Step3 --> Step4["(4) Kiểm tra số lượng thẻ còn lại"]
        Step4 --> HasMore{"Còn thẻ đến hạn?"}
        HasMore -- Còn --> Step4_1["(4.1) Tải thẻ tiếp theo lên màn hình"]
        Step4_1 --> EndNode
        HasMore -- Hết --> Step4_2["(4.2) Hiển thị thông báo hoàn thành mục tiêu ôn tập hôm nay"]
        Step4_2 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (2) | `BR_01` | **Tính toán chu kỳ ôn tập (Spaced Repetition Algorithm rules):**<br>Hệ thống áp dụng thuật toán Leitner biến thể SM-2 theo mức đánh giá của Người học:<br>- Trường hợp Người học chọn "Lại (Again)":<br>  • Đặt lại [Cấp độ ghi nhớ (Hộp nhớ)] = 1.<br>  • Tăng [Số lần ôn tập quên] = [Số lần ôn tập quên] + 1.<br>  • Đặt [Ngày cần ôn tiếp theo] = thời điểm hiện tại + 10 phút.<br>- Trường hợp Người học chọn "Khó (Hard)":<br>  • Giữ nguyên [Cấp độ ghi nhớ (Hộp nhớ)].<br>  • Đặt [Ngày cần ôn tiếp theo] = ngày hiện tại + 1 ngày.<br>- Trường hợp Người học chọn "Tốt (Good)":<br>  • Cập nhật [Cấp độ ghi nhớ (Hộp nhớ)] = min([Hộp nhớ] + 1, 5).<br>  • Tăng [Số lần ôn tập đúng] = [Số lần ôn tập đúng] + 1.<br>  • Nếu [Hộp nhớ] mới = 2 thì [Ngày cần ôn tiếp theo] = hiện tại + 3 ngày.<br>  • Nếu [Hộp nhớ] mới = 3 thì [Ngày cần ôn tiếp theo] = hiện tại + 7 ngày.<br>  • Nếu [Hộp nhớ] mới >= 4 thì [Ngày cần ôn tiếp theo] = hiện tại + 14 ngày.<br>- Trường hợp Người học chọn "Dễ (Easy)":<br>  • Cập nhật [Cấp độ ghi nhớ (Hộp nhớ)] = min([Hộp nhớ] + 2, 5).<br>  • Tăng [Số lần ôn tập đúng] = [Số lần ôn tập đúng] + 1.<br>  • Đặt [Ngày cần ôn tiếp theo] = hiện tại + 21 ngày. |
| (3) | `BR_02` | **Ghi nhận dữ liệu (Progress persistence rules):**<br>Hệ thống thực hiện cập nhật bản ghi `DO_LichSuHocFlashcard`:<br>- Cập nhật [Ngày ôn tập gần nhất] = ngày giờ hiện tại.<br>- Cập nhật [Trạng thái ghi nhớ] = "ThanhThao" nếu [Hộp nhớ] >= 4; ngược lại = "DangNho". |
| (4) | `BR_03` | **Chuyển tiếp trạng thái giao diện (Card transition rules):**<br>- Nếu còn thẻ trong hàng đợi ôn tập hôm nay: Tự động lật mặt trước và nạp thẻ kế tiếp.<br>- Nếu hết thẻ: Hiển thị màn hình chúc mừng "Bạn đã hoàn thành toàn bộ mục tiêu flashcard hôm nay!". |

---

### 6.3 UC_0006 — Nộp bài và chấm điểm đề thi bởi Người học

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0006` |
| **UC Name** | Nộp bài và chấm điểm đề thi bởi Người học |
| **Mục đích** | Chức năng cho phép Người học nộp bài thi đang làm (hoặc do hết giờ làm bài), hệ thống tự động đối chiếu đáp án, tính điểm và lưu kết quả. |
| **Trigger** | Người học bấm nút "Nộp bài" trên `SC_0007` HOẶC Đồng hồ đếm ngược về 00:00:00. |
| **Actor** | Người học (hoặc System khi hết giờ) |
| **Pre-condition** | ❖ Người học đang ở màn hình `SC_0007`.<br>❖ Bản ghi `DO_LuotLamBai` tương ứng có [Trạng thái bài thi] = "Đang làm". |
| **Post-condition** | ❖ (Success) Cập nhật `DO_LuotLamBai` sang [Trạng thái bài thi] = "Đã chấm xong", tạo các bản ghi `DO_ChiTietBaiLam`, chuyển sang màn hình kết quả `SC_0008`.<br>❖ (Failure) Giữ nguyên trạng thái nếu hệ thống gặp lỗi gián đoạn cơ sở dữ liệu. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph User["Người học"]
        Start([Bắt đầu]) --> Step1["(1) Bấm nút Nộp bài trên màn hình SC_0007"]
        Step2["(2) Xác nhận nộp bài trên hộp thoại Confirm"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống"]
        Step1 --> Step1_1["(1.1) Hiển thị hộp thoại cảnh báo câu chưa làm"]
        Step1_1 --> Step2
        Step2 --> Step3["(3) Khóa bài làm và dừng đồng hồ đếm ngược"]
        Step3 --> Step4["(4) Chấm điểm tự động và tính tổng điểm"]
        Step4 --> Step5["(5) Lưu kết quả vào Cơ sở dữ liệu"]
        Step5 --> Step6["(6) Điều hướng sang Màn hình kết quả SC_0008"]
        Step6 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (1.1) | `BR_01` | **Cảnh báo trước khi nộp (Submission confirmation rules):**<br>Hệ thống kiểm tra danh sách câu hỏi:<br>- Đếm số lượng câu chưa chọn đáp án: [Số câu chưa làm].<br>- Nếu Người học chủ động bấm Nộp bài: Hiển thị confirm modal *"Bạn còn [Số câu chưa làm] câu chưa trả lời. Bạn có chắc chắn muốn nộp bài ngay?"綻.<br>- Nếu do hết giờ làm bài: Bỏ qua bước confirm, lập tức cưỡng chế chuyển sang bước nộp bài. |
| (4) | `BR_02` | **Thuật toán chấm điểm tự động (Auto-grading rules):**<br>Hệ thống duyệt qua toàn bộ câu hỏi của đề thi (`DO_CauHoi`):<br>- Với mỗi câu hỏi thứ $i$:<br>  • So sánh [Phương án học viên chọn] với [Đáp án đúng] của `DO_CauHoi`.<br>  • Nếu trùng khớp: Gán [Kết quả chấm] = "Đúng", cộng điểm tương ứng vào [Tổng điểm đạt được], tăng [Số câu trả lời đúng] thêm 1.<br>  • Nếu khác nhau hoặc rỗng: Gán [Kết quả chấm] = "Sai", điểm câu = 0.<br>  • Tạo 1 bản ghi `DO_ChiTietBaiLam` lưu lại chi tiết câu $i$. |
| (5) | `BR_03` | **Lưu phiếu kết quả (Result storage rules):**<br>Hệ thống cập nhật bản ghi `DO_LuotLamBai`:<br>- [Thời gian nộp bài] = ngày giờ hiện tại.<br>- [Thời gian làm bài thực tế] = [Thời gian nộp bài] - [Thời gian bắt đầu].<br>- [Trạng thái bài thi] = "Đã chấm xong".<br>- [Số câu trả lời đúng] = tổng số câu đúng vừa chấm.<br>- [Tổng điểm đạt được] = tổng điểm tính toán.<br>- Điều hướng Người học sang `SC_0008`. |

---

### 6.4 UC_0008 — Gửi tin nhắn trong phòng chat bởi Người học

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0008` |
| **UC Name** | Gửi tin nhắn trong phòng chat bởi Người học |
| **Mục đích** | Chức năng cho phép Người học gửi tin nhắn văn bản vào phòng chat cộng đồng qua giao thức WebSocket STOMP để mọi thành viên trong phòng nhận được tức thì. |
| **Trigger** | Người học gõ nội dung và nhấn phím Enter hoặc bấm nút "Gửi" trên `SC_0009`. |
| **Actor** | Người học |
| **Pre-condition** | ❖ Người học đã đăng nhập.<br>❖ Kết nối WebSocket tới server Spring Boot đang ở trạng thái Connected.<br>❖ Phòng chat đang ở [Trạng thái phòng] = "Mở". |
| **Post-condition** | ❖ (Success) Tạo 1 bản ghi `DO_TinNhanChat`, broadcast tin nhắn tới topic của phòng chat `/topic/room/{roomId}`.<br>❖ (Failure) Tin nhắn không được gửi đi, hiển thị biểu tượng gửi lỗi màu đỏ kèm nút "Thử lại". |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph User["Người học"]
        Start([Bắt đầu]) --> Step1["(1) Nhập nội dung tin nhắn và bấm Gửi"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống (Client & Spring WebSocket)"]
        Step1 --> Step2["(2) Kiểm tra độ dài và nội dung tin nhắn"]
        Step2 --> CheckMsg{"Nội dung hợp lệ?"}
        CheckMsg -- Không hợp lệ --> Step2_1["(2.1) Hiển thị thông báo lỗi tại ô nhập"]
        Step2_1 --> Step1
        CheckMsg -- Hợp lệ --> Step3["(3) Gửi gói tin STOMP lên Backend"]
        Step3 --> Step4["(4) Lưu bản ghi DO_TinNhanChat vào Database"]
        Step4 --> Step5["(5) Broadcast tin nhắn tới tất cả client trong phòng"]
        Step5 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (2), (2.1) | `BR_01` | **Kiểm tra nội dung chat (Message validation rules):**<br>Hệ thống kiểm tra tin nhắn theo logic sau:<br>- Trường hợp [Nội dung tin nhắn] chỉ chứa khoảng trắng hoặc rỗng: Không thực hiện gửi.<br>- Trường hợp độ dài [Nội dung tin nhắn] > 1000 ký tự thì hiển thị error message *"Tin nhắn không được vượt quá 1000 ký tự"绽.<br>- Trường hợp tin nhắn chứa từ ngữ phản cảm (dựa theo danh mục từ khóa lọc): Tự động thay thế bằng ký tự `***`.<br>- Nếu không có lỗi xảy ra thì hệ thống thực hiện luật tiếp theo. |
| (4), (5) | `BR_02` | **Lưu trữ và phát sóng tin nhắn (Broadcast rules):**<br>Hệ thống Spring Boot xử lý theo logic sau:<br>- Tạo 1 bản ghi `DO_TinNhanChat`:<br>  • [Mã tin nhắn] = Sinh tự động `MSG_####`.<br>  • [Mã phòng chat] = ID phòng đang kết nối.<br>  • [Mã người gửi] = ID người dùng đang xác thực qua Token WebSocket.<br>  • [Nội dung tin nhắn] = Chuỗi văn bản đã qua kiểm duyệt.<br>  • [Thời gian gửi] = Thời điểm server tiếp nhận.<br>- Gửi payload JSON tin nhắn tới kênh `/topic/room/{roomId}` qua SimpMessagingTemplate. |

---

### 6.5 UC_0009 — Luyện nói tương tác và nhận phản hồi với AI Tutor bởi Người học

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0009` |
| **UC Name** | Luyện nói tương tác và nhận phản hồi với AI bởi Người học |
| **Mục đích** | Chức năng cho phép Người học thu âm tiếng Anh, hệ thống chuyển giọng nói thành chữ (Whisper STT), AI phân tích ngữ pháp, từ vựng, độ chuẩn phát âm và đưa ra câu thoại phản hồi bằng giọng nói (TTS). |
| **Trigger** | Người học bấm dừng nút Microphone sau khi nói xong một câu trên `SC_0010`. |
| **Actor** | Người học, AI Engine |
| **Pre-condition** | ❖ Người học đã cấp quyền truy cập Microphone cho trình duyệt.<br>❖ Phiên luyện nói `DO_PhienLuyenNoiAI` đang hoạt động. |
| **Post-condition** | ❖ (Success) Tạo 1 bản ghi `DO_LuotHoiDapAI`, hiển thị phân tích lỗi sai và phát âm thanh câu trả lời của AI.<br>❖ (Failure) Hiển thị thông báo không nhận diện được giọng nói và yêu cầu học viên nói lại. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph User["Người học"]
        Start([Bắt đầu]) --> Step1["(1) Nhấn nút Mic, nói câu tiếng Anh và nhấn Dừng"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống & AI Engine"]
        Step1 --> Step2["(2) Đóng gói Audio Blob gửi lên Backend"]
        Step2 --> Step3["(3) Chuyển đổi giọng nói thành văn bản qua Whisper STT"]
        Step3 --> CheckSTT{"Nhận diện được chữ?"}
        CheckSTT -- Không có âm thanh --> Step3_1["(3.1) Báo lỗi 'Không nhận diện được giọng nói'"]
        Step3_1 --> Step1
        CheckSTT -- Thành công --> Step4["(4) Gửi ngữ cảnh sang LLM (Gemini/GPT-4o) để phân tích & đối đáp"]
        Step4 --> Step5["(5) Tạo audio giọng đọc phản hồi của AI qua TTS"]
        Step5 --> Step6["(6) Lưu bản ghi DO_LuotHoiDapAI và hiển thị lên màn hình SC_0010"]
        Step6 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (3), (3.1) | `BR_01` | **Chuyển đổi âm thanh sang chữ (Speech-to-Text rules):**<br>Hệ thống kiểm tra dữ liệu thu âm:<br>- Trường hợp file âm thanh có độ dài < 1 giây hoặc mức âm lượng không đủ ngưỡng (silence): Hiển thị error message *"Âm thanh quá nhỏ hoặc chưa rõ, vui lòng thử nói lại"绽.<br>- Gửi file âm thanh sang Whisper API để trích xuất văn bản tiếng Anh: [Văn bản người học nói]. |
| (4) | `BR_02` | **Phân tích ngôn ngữ và tạo phản hồi (AI Prompting & Feedback rules):**<br>Hệ thống gọi LLM với System Instruction chuyên biệt:<br>- Cung cấp lịch sử đối thoại của phiên hiện tại.<br>- Yêu cầu LLM thực hiện 3 tác vụ trong 1 phản hồi JSON:<br>  1. Phản hồi đối thoại tự nhiên phù hợp với vai trò (Persona).<br>  2. Đánh giá ngữ pháp: Chỉ ra lỗi sai (nếu có), giải thích lý do.<br>  3. Đề xuất câu nói tự nhiên hơn (Better alternative).<br>  4. Ước tính điểm phát âm/ngữ pháp lượt này (thang 0-100). |
| (5), (6) | `BR_03` | **Lưu trữ và phát âm thanh (Audio response rules):**<br>Hệ thống xử lý hoàn tất:<br>- Tạo bản ghi `DO_LuotHoiDapAI` với đầy đủ thông tin phân tích.<br>- Chuyển câu thoại trả lời của AI thành âm thanh (TTS).<br>- Tự động phát âm thanh câu trả lời của AI qua loa của học viên.<br>- Cập nhật điểm tích lũy trung bình của phiên `DO_PhienLuyenNoiAI`. |

---

### 6.6 UC_0012 — Phê duyệt đề thi mới bởi Quản trị viên (Approval Workflow)

> *Áp dụng chuẩn quy trình phê duyệt nghiệp vụ theo Chương 6.4 của sách.*

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0012` |
| **UC Name** | Phê duyệt đề thi mới bởi Quản trị viên |
| **Mục đích** | Chức năng cho phép Quản trị viên kiểm tra nội dung đề thi do Biên tập viên nộp và phê duyệt để công bố ra toàn hệ thống cho học viên làm bài. |
| **Trigger** | Quản trị viên bấm nút "Phê duyệt" trên màn hình chi tiết đề thi `SC_0011`. |
| **Actor** | Quản trị viên (Admin) |
| **Pre-condition** | ❖ Quản trị viên đã đăng nhập và có quyền Admin.<br>❖ Đề thi cần duyệt tồn tại trong hệ thống.<br>❖ [Trạng thái đề thi] = "Chờ phê duyệt". |
| **Post-condition** | ❖ (Success) Cập nhật bản ghi `DO_DeThi` sang [Trạng thái đề thi] = "Đã duyệt/Công bố", ghi nhận audit trail.<br>❖ (Failure) Giữ nguyên trạng thái nếu có lỗi validate. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph Admin["Quản trị viên"]
        Start([Bắt đầu]) --> Step1["(1) Mở đề thi ở trạng thái Chờ phê duyệt"]
        Step1 --> Step2["(2) Xem kiểm tra ngân hàng câu hỏi và bấm nút Phê duyệt"]
        EndNode([Kết thúc])
    end

    subgraph System["Hệ thống"]
        Step2 --> Step3["(3) Kiểm tra điều kiện phê duyệt"]
        Step3 --> CheckApprove{"Đủ điều kiện duyệt?"}
        CheckApprove -- Không hợp lệ --> Step3_1["(3.1) Hiển thị thông báo lỗi"]
        Step3_1 --> Step1
        CheckApprove -- Hợp lệ --> Step4["(4) Cập nhật trạng thái đề = 'Đã duyệt/Công bố'"]
        Step4 --> Step5["(5) Gửi thông báo tới Biên tập viên tạo đề"]
        Step5 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (3), (3.1) | `BR_01` | **Kiểm tra điều kiện duyệt đề (Approval validation rules):**<br>Hệ thống kiểm tra theo logic sau:<br>- Trường hợp [Trạng thái đề thi] khác "Chờ phê duyệt" thì hiển thị error message *"Đề thi không ở trạng thái chờ duyệt"绽.<br>- Trường hợp [Tổng số câu hỏi] của đề thi < 10 câu thì hiển thị error message *"Đề thi chưa đủ số lượng câu hỏi tối thiểu (tối thiểu 10 câu)"绽.<br>- Trường hợp tồn tại câu hỏi con chưa có [Đáp án đúng] thì hiển thị error message *"Vẫn còn câu hỏi chưa được gán đáp án đúng"绽.<br>- Nếu không có lỗi xảy ra thì hệ thống thực hiện luật tiếp theo. |
| (4), (5) | `BR_02` | **Cập nhật trạng thái và thông báo (Approval execution rules):**<br>Hệ thống xử lý phê duyệt theo logic sau:<br>- Cập nhật bản ghi `DO_DeThi`:<br>  • [Trạng thái đề thi] = "Đã duyệt/Công bố".<br>  • [Người cập nhật] = Mã của Quản trị viên đang đăng nhập.<br>  • [Ngày cập nhật] = Ngày giờ hiện tại.<br>- Tự động tạo 1 thông báo (`DO_ThongBao`) gửi đến tài khoản Biên tập viên tạo đề: *"Đề thi [Tên đề thi] của bạn đã được phê duyệt và công bố thành công"绽.<br>- Hiển thị thông báo toast: *"Phê duyệt đề thi thành công"绽. |

---

### 6.7 UC_0013 — Tự động nhắc nhở ôn tập Spaced Repetition bởi System (Batch Job)

> *Áp dụng chuẩn Use Case chạy chủ động bởi System theo Chương 6.5 của sách.*

#### A) Thông tin Use Case
| Item | Nội dung |
| :--- | :--- |
| **UC Code** | `UC_0013` |
| **UC Name** | Tự động nhắc nhở ôn tập Spaced Repetition bởi System |
| **Mục đích** | Hệ thống tự động quét dữ liệu tiến trình Flashcard, xác định các học viên có thẻ đến hạn ôn tập trong ngày và gửi thông báo đẩy/email nhắc nhở. |
| **Trigger** | Đến 08:00 sáng hàng ngày theo múi giờ hệ thống (GMT+7), Cron Job `DailySpacedRepetitionReminderJob` được kích hoạt tự động. |
| **Actor** | System |
| **Pre-condition** | ❖ Scheduler Job `DailySpacedRepetitionReminderJob` ở trạng thái Active.<br>❖ Hệ thống kết nối cơ sở dữ liệu và Mail Server bình thường. |
| **Post-condition** | ❖ (Success) Gửi thông báo đến danh sách học viên có thẻ đến hạn ôn tập, ghi log kết quả thành công.<br>❖ (Failure) Ghi log lỗi chi tiết, không làm thay đổi dữ liệu nghiệp vụ của thẻ flashcard. |

#### B) Activity Diagram

```mermaid
flowchart TD
    subgraph System["Hệ thống (Cron Scheduler)"]
        Start([08:00 AM Hàng ngày]) --> Step1["(1) Kích hoạt Job DailySpacedRepetitionReminderJob"]
        Step1 --> Step2["(2) Quét bản ghi DO_LichSuHocFlashcard có Ngày cần ôn <= Hiện tại"]
        Step2 --> Step3["(3) Gom nhóm số lượng thẻ cần ôn theo từng Mã người dùng"]
        Step3 --> HasUsers{"Có học viên cần ôn?"}
        HasUsers -- Không --> Step3_1["(3.1) Ghi log 'Không có thẻ đến hạn' và kết thúc"]
        HasUsers -- Có --> Step4["(4) Gửi in-app notification và email nhắc nhở cho từng học viên"]
        Step4 --> Step5["(5) Ghi nhận kết quả thực thi Job = Success vào log hệ thống"]
        Step3_1 --> EndNode([Kết thúc])
        Step5 --> EndNode
    end
```

#### C) Business Rules

| Step | BR Code | Description |
| :--- | :--- | :--- |
| (2), (3) | `BR_01` | **Lọc dữ liệu thẻ đến hạn (Batch data retrieval rules):**<br>Hệ thống thực hiện truy vấn cơ sở dữ liệu theo logic sau:<br>- Lấy toàn bộ các bản ghi `DO_LichSuHocFlashcard` thỏa mãn:<br>  • [Ngày cần ôn tiếp theo] <= Ngày hiện tại (00:00:00).<br>  • [Trạng thái ghi nhớ] != "ThanhThao".<br>- Gom nhóm (Group by) theo [Mã người dùng] và tính biến số `<Số thẻ cần ôn hôm nay>`. |
| (4) | `BR_02` | **Gửi thông báo nhắc học (Notification dispatch rules):**<br>Với mỗi học viên có `<Số thẻ cần ôn hôm nay>` > 0:<br>- Tạo 1 bản ghi thông báo nội bộ hệ thống:<br>  • Tiêu đề: *"Hôm nay bạn có [Số thẻ cần ôn hôm nay] từ vựng cần ôn tập!"*<br>  • Nội dung: *"Hãy dành 5 phút lật thẻ để không bị quên từ vựng theo chu kỳ nhớ nhé!"*<br>  • Link điều hướng: `/flashcards/study`<br>- Gửi 1 email thông báo nếu học viên bật tính năng nhận email thông báo học tập. |
| (5) | `BR_03` | **Ghi nhận lịch sử Job (Audit logging rules):**<br>- Ghi 1 bản ghi log hệ thống với các trường: [Tên job] = "DailySpacedRepetitionReminderJob", [Thời điểm chạy thực tế], [Tổng số học viên được gửi thông báo], [Kết quả] = "Success".<br>- Trường hợp gặp sự cố: Ghi log [Mã lỗi], [Stack trace], [Kết quả] = "Failure". |

---

## CHƯƠNG 7: BỘ KHUNG AI INSTRUCTION & CẤU TRÚC THƯ MỤC DỰ ÁN

### 7.1 Cấu trúc thư mục chuẩn dự án AI-native
Để đội ngũ phát triển và các trợ lý AI phối hợp nhịp nhàng, cấu trúc mã nguồn và tài liệu của dự án được tổ chức theo quy chuẩn thống nhất:

```text
EnglishPro_System/
├── Code/                                # Thư mục chứa mã nguồn ứng dụng
│   ├── backend/                         # Java Spring Boot 3.x project
│   │   ├── src/main/java/com/englishpro/
│   │   │   ├── config/                  # SecurityConfig, WebSocketConfig, AIClientConfig
│   │   │   ├── controller/              # AuthController, VocabController, ExamController, ChatController, AISpeakingController
│   │   │   ├── dto/                     # Request/Response Data Transfer Objects
│   │   │   ├── entity/                  # JPA Entities map trực tiếp với Data Objects
│   │   │   ├── repository/              # Spring Data JPA Repositories
│   │   │   ├── service/                 # Nghiệp vụ: SpacedRepetitionService, ExamGradingService, AIService
│   │   │   └── scheduler/               # DailySpacedRepetitionReminderJob
│   │   └── pom.xml (hoặc build.gradle)
│   └── frontend/                        # React SPA (Vite + TypeScript)
│       ├── src/
│       │   ├── components/              # Card, Modal, AudioPlayer, Waveform, Header, Sidebar
│       │   ├── pages/                   # Login, Dashboard, VocabPage, FlashcardStudy, ExamPage, ChatRoom, AISpeakingRoom
│       │   ├── hooks/                   # useWebSocket, useAudioRecorder, useSpeechRecognition
│       │   ├── services/                # Axios API clients
│       │   └── store/                   # Zustand stores (useAuthStore, useExamStore)
│       └── package.json
├── Requirement/                         # Nguồn sự thật nghiệp vụ (Single Source of Truth)
│   ├── DataObject/                      # Các file đặc tả Data Objects
│   ├── ScreenDescription/               # Các file đặc tả Screen Description
│   ├── UseCase/                         # Các file đặc tả Use Case Specification
│   └── AppLuyenTiengAnh_Requirement.md  # Tài liệu tổng thể này
└── AI Instruction/                      # Quy tắc vận hành và guardrails dành riêng cho AI
    └── 01_Project_Context_Instruction.md
```

---

### 7.2 File AI Instruction mẫu: `01_Project_Context_Instruction.md`

Nội dung dưới đây được lưu vào `AI Instruction/01_Project_Context_Instruction.md` để đóng vai trò làm kim chỉ nam khi prompt AI lập trình:

```markdown
# Project Context & Coding Instruction for AI

## 1. Project Overview
- **Project Name:** EnglishPro & AI Tutor
- **Project Type:** Web application for learning English, taking standardized tests, flashcard spaced repetition, community chatting, and AI-powered speaking practice.
- **Main Objective:** Implement clean, robust, and production-ready source code strictly following the requirements in the `Requirement/` directory.

## 2. Technology Stack
- **Backend:** Java 17+, Spring Boot 3.x
  - Frameworks: Spring Web, Spring Security (JWT), Spring Data JPA, Spring WebSocket (STOMP), Spring AI.
  - Validation: Hibernate Validator (Jakarta Validation).
- **Frontend:** React 18+ with TypeScript, Vite
  - Styling: Tailwind CSS (Modern clean design, accessible color contrast).
  - State Management: Zustand / React Query.
  - Icons: Lucide React.
  - Realtime: Stompjs + SockJS Client.
- **Database:** PostgreSQL 15+
  - Connection Config: `localhost:5432`, db: `EnglishProDB`, user: `postgres`.
- **AI Integrations:**
  - Whisper API for Speech-to-Text.
  - OpenAI / Gemini API for natural conversation analysis and grammar feedback.

## 3. UI/UX Direction
- **Style:** Modern EdTech Application (Clean, energetic, high contrast, readable typography).
- **Responsiveness:** Full responsive support for Desktop, Tablet, and Mobile.
- **Status indicators:** Badges with distinct semantic colors (Green = Success/Thuộc, Yellow = Khó, Red = Lại/Sai).

## 4. Working Rules for AI
1. **Source of Truth:** Always read and verify against `Requirement/` documents before writing code. Never invent arbitrary business logic.
2. **Directory Separation:** All backend code goes into `Code/backend/`; all frontend code goes into `Code/frontend/`. Never mix requirements with code.
3. **Naming Convention:**
   - Java: PascalCase for Classes, camelCase for methods/variables, UPPER_SNAKE_CASE for constants.
   - Database: snake_case for tables and columns matching Data Object attributes.
   - React: PascalCase for Components, camelCase for hooks and utilities.
4. **Validation First:** Implement all validation checks strictly as specified in the Use Case Business Rules before processing business logic.
5. **No Blind Assumptions:** If any database or API secret is missing, flag it clearly with placeholder instructions in `.env.example` or `application.yml.example`.
```

---
*Tài liệu được hoàn thiện và xuất bản tự động theo cấu trúc chuẩn Business Analyst hiện đại.*
