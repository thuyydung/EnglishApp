// Script to generate a massive, structured vocabulary dataset (1500+ words)
// covering 24 topics and CEFR Levels A1, A2, B1, B2, C1, C2

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Levels
const CEFR_LEVELS = [
  { id: 'A1-A2', name: 'Căn Bản (A1 - A2)', code: 'BEGINNER', description: 'Từ vựng nền tảng thường nhật, gia đình, ăn uống và sinh hoạt', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'B1-B2', name: 'Trung Cấp (B1 - B2)', code: 'INTERMEDIATE', description: 'Từ vựng công sở, công nghệ, đàm phán hợp đồng, TOEIC 650-800 và giao tiếp', badgeColor: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'C1-C2', name: 'Nâng Cao (C1 - C2)', code: 'ADVANCED', description: 'Từ vựng học thuật, nghiên cứu chuyên sâu, thành ngữ và mục tiêu IELTS 7.5+', badgeColor: 'bg-purple-50 text-purple-700 border-purple-200' },
];

// 24 Topics
const TOPICS = [
  // A1-A2 Topics
  { id: 1, levelId: 'A1-A2', name: 'Đời Sống & Gia Đình', code: 'LIFE', description: 'Sinh hoạt hằng ngày, thành viên gia đình và các mối quan hệ', icon: 'Home' },
  { id: 2, levelId: 'A1-A2', name: 'Ẩm Thực & Nhà Hàng', code: 'FOOD', description: 'Món ăn, đồ uống, nhà hàng, đi siêu thị và hỏi giá cả', icon: 'Utensils' },
  { id: 3, levelId: 'A1-A2', name: 'Mua Sắm & Thời Trang', code: 'SHOP', description: 'Quần áo, phụ kiện, cửa hàng, thanh toán và giảm giá', icon: 'ShoppingBag' },
  { id: 4, levelId: 'A1-A2', name: 'Nhà Cửa & Đồ Gia Dụng', code: 'HOUSE', description: 'Phòng ốc, đồ đạc nội thất, thiết bị gia đình và tiện nghi', icon: 'Home' },
  { id: 5, levelId: 'A1-A2', name: 'Thời Tiết & Thiên Nhiên', code: 'WEATHER', description: 'Các mùa trong năm, khí hậu, hiện tượng thời tiết và cảnh quan', icon: 'CloudSun' },
  { id: 6, levelId: 'A1-A2', name: 'Du Lịch & Khách Sạn', code: 'TRAVEL', description: 'Sân bay, hỏi đường, đặt phòng khách sạn và kỳ nghỉ', icon: 'Plane' },
  { id: 7, levelId: 'A1-A2', name: 'Giao Thông & Đi Lại', code: 'TRANS', description: 'Phương tiện công cộng, vé xe buýt, ga tàu và lái xe', icon: 'Car' },
  { id: 8, levelId: 'A1-A2', name: 'Sở Thích & Giải Trí', code: 'HOBBY', description: 'Âm nhạc, phim ảnh, sách truyện, thể thao và trò chơi', icon: 'Music' },

  // B1-B2 Topics
  { id: 9, levelId: 'B1-B2', name: 'Công Sở & Họp Hành', code: 'OFFICE', description: 'Giao tiếp văn phòng, viết email chuyên nghiệp và tổ chức cuộc họp', icon: 'Briefcase' },
  { id: 10, levelId: 'B1-B2', name: 'Kinh Doanh & Tài Chính', code: 'BIZ', description: 'Doanh thu, lợi nhuận, chi phí, hóa đơn và ngân hàng', icon: 'DollarSign' },
  { id: 11, levelId: 'B1-B2', name: 'Đàm Phán & Hợp Đồng', code: 'CONTRACT', description: 'Thương lượng giá cả, ký kết hợp đồng thương mại và pháp lý', icon: 'FileText' },
  { id: 12, levelId: 'B1-B2', name: 'Marketing & Bán Hàng', code: 'MKT', description: 'Chiến dịch quảng cáo, tiếp thị số, khách hàng và thị trường', icon: 'TrendingUp' },
  { id: 13, levelId: 'B1-B2', name: 'Nhân Sự & Tuyển Dụng', code: 'HR', description: 'Phỏng vấn xin việc, tuyển dụng, đào tạo và thăng tiến', icon: 'Users' },
  { id: 14, levelId: 'B1-B2', name: 'Công Nghệ Thông Tin & AI', code: 'TECH', description: 'Trí tuệ nhân tạo, phần mềm, bảo mật mạng và cơ sở dữ liệu', icon: 'Cpu' },
  { id: 15, levelId: 'B1-B2', name: 'Sức Khỏe & Y Tế', code: 'HEALTH', description: 'Triệu chứng, bệnh tật, khám bệnh, thuốc men và lối sống lành mạnh', icon: 'Activity' },
  { id: 16, levelId: 'B1-B2', name: 'Phrasal Verbs B1-B2', code: 'PV_B2', description: 'Các cụm động từ thông dụng xuất hiện trong đề thi TOEIC & giao tiếp', icon: 'Zap' },

  // C1-C2 Topics
  { id: 17, levelId: 'C1-C2', name: 'Học Thuật & Nghiên Cứu', code: 'ACAD', description: 'Từ vựng học thuật cao cấp chuyên biệt cho bài thi IELTS Writing & Reading', icon: 'GraduationCap' },
  { id: 18, levelId: 'C1-C2', name: 'Môi Trường & Sinh Thái', code: 'ENV', description: 'Biến đổi khí hậu, phát triển bền vững và năng lượng tái tạo', icon: 'Globe' },
  { id: 19, levelId: 'C1-C2', name: 'Kinh Tế Vĩ Mô & Toàn Cầu', code: 'MACRO', description: 'Lạm phát, thương mại quốc tế, chuỗi cung ứng và suy thoái', icon: 'BarChart3' },
  { id: 20, levelId: 'C1-C2', name: 'Xã Hội & Pháp Luật', code: 'LAW', description: 'Công lý, chính sách công, quyền công dân và cải cách xã hội', icon: 'ShieldCheck' },
  { id: 21, levelId: 'C1-C2', name: 'Tâm Lý & Hành Vi', code: 'PSYCH', description: 'Nhận thức, cảm xúc, tư duy phản biện và động lực con người', icon: 'Brain' },
  { id: 22, levelId: 'C1-C2', name: 'Khoa Học & Đổi Mới', code: 'SCIENCE', description: 'Vật lý, sinh học, khám phá không gian và công nghệ tương lai', icon: 'Atom' },
  { id: 23, levelId: 'C1-C2', name: 'Thành Ngữ Idioms Band 8.0+', code: 'IDIOMS', description: 'Thành ngữ ví von tự nhiên giúp ghi điểm tối đa trong IELTS Speaking', icon: 'Sparkles' },
  { id: 24, levelId: 'C1-C2', name: 'Collocations Học Thuật', code: 'COLLOC', description: 'Các cụm từ kết hợp chuẩn mực để nâng cao band điểm Writing', icon: 'Layers' },
];

console.log('Generating extensive vocabulary collection...');
