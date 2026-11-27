import { Vocabulary, Topic } from '../types';
import rawOxfordData from './oxfordVocabData.json';

export interface LevelCategory {
  id: string;
  name: string;
  code: string;
  description: string;
  badgeColor: string;
  count: number;
}

export const CEFR_LEVELS: LevelCategory[] = [
  { 
    id: 'ALL', 
    name: 'Tất Cả Cấp Độ', 
    code: 'OXFORD 5000', 
    description: 'Trọn bộ kho từ vựng chuẩn đại học Oxford chuẩn quốc tế', 
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    count: 5943
  },
  { 
    id: 'A1-A2', 
    name: 'Căn Bản (A1 - A2)', 
    code: 'BEGINNER', 
    description: 'Từ vựng nền tảng thường nhật, giao tiếp cơ bản và đời sống gia đình', 
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    count: 2066
  },
  { 
    id: 'B1-B2', 
    name: 'Trung Cấp (B1 - B2)', 
    code: 'INTERMEDIATE', 
    description: 'Từ vựng văn phòng, công nghệ, kinh doanh và luyện thi TOEIC 650-800', 
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    count: 2473
  },
  { 
    id: 'C1-C2', 
    name: 'Nâng Cao (C1 - C2)', 
    code: 'ADVANCED', 
    description: 'Từ vựng học thuật, nghiên cứu chuyên sâu, thành ngữ và mục tiêu IELTS 7.5+', 
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    count: 1404
  },
];

export interface TopicExtended extends Topic {
  levelId?: string;
  wordCount: number;
}

export const TOPICS_DATA: TopicExtended[] = [
  { 
    id: 1, 
    code: 'DAILY_LIFE', 
    name: 'Đời Sống, Con Người & Gia Đình', 
    description: 'Sinh hoạt thường ngày, thành viên gia đình, trang phục và cuộc sống gia đình', 
    icon: 'Home', 
    wordCount: 2052 
  },
  { 
    id: 2, 
    code: 'FOOD_HEALTH', 
    name: 'Ẩm Thực, Y Tế & Sức Khỏe', 
    description: 'Món ăn, nhà hàng, dinh dưỡng, thể thao, chăm sóc cơ thể và y tế', 
    icon: 'Heart', 
    wordCount: 1243 
  },
  { 
    id: 9, 
    code: 'GENERAL_CORE', 
    name: 'Từ Vựng Cốt Lõi & Đa Năng', 
    description: 'Các động từ hành động, tính từ mô tả và từ vựng cốt lõi thường gặp nhất', 
    icon: 'BookOpen', 
    wordCount: 653 
  },
  { 
    id: 3, 
    code: 'TRAVEL_NATURE', 
    name: 'Du Lịch, Giao Thông & Tự Nhiên', 
    description: 'Sân bay, khách sạn, phương tiện di chuyển, khí hậu và sinh thái thế giới', 
    icon: 'Plane', 
    wordCount: 579 
  },
  { 
    id: 5, 
    code: 'TECH_MEDIA', 
    name: 'Công Nghệ, Kỹ Thuật Số & Truyền Thông', 
    description: 'Trí tuệ nhân tạo (AI), máy tính, phần mềm, mạng xã hội và truyền thông số', 
    icon: 'Cpu', 
    wordCount: 536 
  },
  { 
    id: 4, 
    code: 'WORK_BUSINESS', 
    name: 'Công Sở, Thương Mại & Tài Chính', 
    description: 'Giao tiếp văn phòng, đàm phán hợp đồng, kinh doanh, ngân hàng và đầu tư', 
    icon: 'Briefcase', 
    wordCount: 309 
  },
  { 
    id: 8, 
    code: 'COMM_ARTS', 
    name: 'Giao Tiếp, Cảm Xúc & Nghệ Thuật', 
    description: 'Kỹ năng đối thoại, biểu cảm tâm trạng, âm nhạc, điện ảnh và hội họa', 
    icon: 'Sparkles', 
    wordCount: 283 
  },
  { 
    id: 7, 
    code: 'SOCIETY_LAW', 
    name: 'Xã Hội, Pháp Luật & Văn Hóa', 
    description: 'Quy tắc pháp lý, chính sách cộng đồng, an ninh và văn hóa các quốc gia', 
    icon: 'Globe', 
    wordCount: 150 
  },
  { 
    id: 6, 
    code: 'EDU_SCIENCE', 
    name: 'Giáo Dục, Học Thuật & Khoa Học', 
    description: 'Từ vựng nghiên cứu học viện, thí nghiệm khoa học và luyện đề thi chuẩn', 
    icon: 'GraduationCap', 
    wordCount: 138 
  },
];

// Cast and export the complete 5,943 Oxford vocabulary dataset
export const VOCABULARIES_DATA: Vocabulary[] = (rawOxfordData as any[]).map((item) => {
  const matchedTopic = TOPICS_DATA.find((t) => t.id === item.topicId) || TOPICS_DATA[0];
  return {
    id: item.id,
    word: item.word,
    partOfSpeech: item.partOfSpeech,
    phonetic: item.phonetic,
    meaning: item.meaning,
    definition: item.definition,
    exampleSentence: item.exampleSentence,
    exampleMeaning: '',
    cefrLevel: item.cefrLevel,
    levelCategory: item.levelCategory,
    topicId: item.topicId,
    topicName: item.topicName,
    topic: matchedTopic,
    audioUrl: item.audioUrl,
  };
});
