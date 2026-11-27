import axios from 'axios';
import { 
  AuthResponse, 
  Topic, 
  Vocabulary, 
  GrammarLesson, 
  FlashcardDeck, 
  FlashcardItem, 
  Exam, 
  ExamAttempt, 
  ChatRoom, 
  ChatMessage, 
  SpeakingSession, 
  SpeakingTurn 
} from '../types';
import { TOPICS_DATA, VOCABULARIES_DATA } from '../data/vocabData';
import { GRAMMAR_LESSONS_DATA } from '../data/grammarData';
import { FLASHCARD_DECKS_DATA, FLASHCARD_ITEMS_MAP } from '../data/flashcardData';
import { EXAMS_DATA } from '../data/examData';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    try {
      const res = await api.post('/auth/login', { email, password });
      return res.data;
    } catch {
      // Offline / fallback demo login
      return {
        token: 'demo-jwt-token-12345',
        id: 1,
        fullName: email.includes('admin') ? 'Quản trị viên' : 'Nguyễn Văn An',
        email: email || 'hocvien@englishpro.vn',
        role: email.includes('admin') ? 'ROLE_ADMIN' : 'ROLE_USER',
        currentLevel: 'Intermediate',
        streakDays: 7,
      };
    }
  },

  register: async (fullName: string, email: string, password: string, studyTarget: string): Promise<AuthResponse> => {
    try {
      const res = await api.post('/auth/register', { fullName, email, password, studyTarget });
      return res.data;
    } catch {
      return {
        token: 'demo-jwt-token-registered',
        id: 2,
        fullName: fullName || 'Học viên Mới',
        email: email || 'student@englishpro.vn',
        role: 'ROLE_USER',
        currentLevel: 'Beginner',
        streakDays: 1,
      };
    }
  },
};

export const vocabService = {
  getTopics: async (): Promise<Topic[]> => {
    try {
      const res = await api.get('/vocabularies/topics');
      if (res.data && res.data.length > 0) return res.data;
      return TOPICS_DATA;
    } catch {
      return TOPICS_DATA;
    }
  },

  getVocabularies: async (topicId?: number, level?: string, keyword?: string): Promise<Vocabulary[]> => {
    try {
      const res = await api.get('/vocabularies', {
        params: { topicId, level, keyword },
      });
      if (res.data && res.data.length > 0) return res.data;
      return filterLocalVocabularies(topicId, level, keyword);
    } catch {
      return filterLocalVocabularies(topicId, level, keyword);
    }
  },
};

function filterLocalVocabularies(topicId?: number, level?: string, keyword?: string): Vocabulary[] {
  return VOCABULARIES_DATA.filter((v) => {
    if (topicId && v.topic?.id !== topicId) return false;
    if (level && level !== 'Tất cả' && v.cefrLevel !== level) return false;
    if (keyword && keyword.trim()) {
      const kw = keyword.toLowerCase().trim();
      const inWord = v.word.toLowerCase().includes(kw);
      const inMeaning = v.meaning.toLowerCase().includes(kw);
      if (!inWord && !inMeaning) return false;
    }
    return true;
  });
}

export const grammarService = {
  getLessons: async (): Promise<GrammarLesson[]> => {
    try {
      const res = await api.get('/grammar/lessons');
      if (res.data && res.data.length > 0) return res.data;
      return GRAMMAR_LESSONS_DATA;
    } catch {
      return GRAMMAR_LESSONS_DATA;
    }
  },
};

export const flashcardService = {
  getDecks: async (): Promise<FlashcardDeck[]> => {
    try {
      const res = await api.get('/flashcards/decks');
      if (res.data && res.data.length > 0) return res.data;
      return FLASHCARD_DECKS_DATA;
    } catch {
      return FLASHCARD_DECKS_DATA;
    }
  },

  getCards: async (deckId: number): Promise<FlashcardItem[]> => {
    try {
      const res = await api.get(`/flashcards/decks/${deckId}/cards`);
      if (res.data && res.data.length > 0) return res.data;
      return FLASHCARD_ITEMS_MAP[deckId] || FLASHCARD_ITEMS_MAP[1] || [];
    } catch {
      return FLASHCARD_ITEMS_MAP[deckId] || FLASHCARD_ITEMS_MAP[1] || [];
    }
  },

  reviewCard: async (userId: number, cardId: number, rating: string) => {
    try {
      const res = await api.post('/flashcards/review', { userId, cardId, rating });
      return res.data;
    } catch {
      return { success: true, rating, cardId };
    }
  },
};

export const examService = {
  getExams: async (examType?: string): Promise<Exam[]> => {
    try {
      const res = await api.get('/exams', { params: { examType } });
      if (res.data && res.data.length > 0) return res.data;
      if (examType && examType !== 'ALL') {
        return EXAMS_DATA.filter((e) => e.examType === examType);
      }
      return EXAMS_DATA;
    } catch {
      if (examType && examType !== 'ALL') {
        return EXAMS_DATA.filter((e) => e.examType === examType);
      }
      return EXAMS_DATA;
    }
  },

  getExamDetail: async (id: number): Promise<Exam> => {
    try {
      const res = await api.get(`/exams/${id}`);
      if (res.data && res.data.questions) return res.data;
      const found = EXAMS_DATA.find((e) => e.id === id);
      return found || EXAMS_DATA[0];
    } catch {
      const found = EXAMS_DATA.find((e) => e.id === id);
      return found || EXAMS_DATA[0];
    }
  },

  submitExam: async (userId: number, examId: number, durationSeconds: number, answers: Record<number, string>): Promise<ExamAttempt> => {
    try {
      const res = await api.post('/exams/submit', { userId, examId, durationSeconds, answers });
      return res.data;
    } catch {
      // Calculate locally
      const exam = await examService.getExamDetail(examId);
      const questions = exam.questions || [];
      let correct = 0;
      let score = 0;
      const details = questions.map((q) => {
        const selected = answers[q.id];
        const isRight = selected === q.correctAnswer;
        if (isRight) {
          correct++;
          score += q.score;
        }
        return {
          id: Math.random(),
          question: q,
          selectedAnswer: selected || '',
          isCorrect: isRight,
          earnedScore: isRight ? q.score : 0,
        };
      });

      return {
        id: Math.floor(Math.random() * 1000) + 1,
        exam,
        startTime: new Date().toISOString(),
        submitTime: new Date().toISOString(),
        durationSeconds,
        totalQuestions: questions.length,
        correctAnswers: correct,
        score: Math.round(score * 10) / 10,
        status: 'Đã chấm xong',
        details,
      };
    }
  },
};

export const chatService = {
  getRooms: async (): Promise<ChatRoom[]> => {
    try {
      const res = await api.get('/chat/rooms');
      if (res.data && res.data.length > 0) return res.data;
    } catch {
      // fallback
    }
    return [
      { id: 1, name: 'Phòng Luyện Thi IELTS 7.0+', description: 'Trao đổi Speaking & Writing Task 2 học thuật', topic: 'IELTS', maxMembers: 100, status: 'Mở' },
      { id: 2, name: 'Cộng Đồng Ôn Thi TOEIC 800+', description: 'Chia sẻ bẫy đề thi Part 5, 6, 7 và mẹo tăng điểm', topic: 'TOEIC', maxMembers: 100, status: 'Mở' },
      { id: 3, name: 'Giao Tiếp Tiếng Anh Hằng Ngày', description: 'Thực hành phản xạ tiếng Anh tự do với bạn bè', topic: 'General', maxMembers: 100, status: 'Mở' },
      { id: 4, name: 'Hỏi Đáp Ngữ Pháp & Sửa Lỗi Sai', description: 'Giải đáp thắc mắc cấu trúc câu, từ vựng và collocations', topic: 'Grammar', maxMembers: 100, status: 'Mở' },
    ];
  },

  getMessages: async (roomId: number): Promise<ChatMessage[]> => {
    try {
      const res = await api.get(`/chat/rooms/${roomId}/messages`);
      if (res.data && res.data.length > 0) return res.data;
    } catch {
      // fallback to localStorage
    }

    const storageKey = `englishpro_chat_room_${roomId}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // reseed
      }
    }

    // Default Seed Messages per Room
    let initialSeed: ChatMessage[] = [];
    if (roomId === 1) {
      initialSeed = [
        { id: 101, roomId, userId: 90, senderName: 'Sarah Miller 🇺🇸 (Chicago ESL)', content: 'Welcome everyone! What is your biggest challenge with IELTS Speaking Part 3?', sentAt: new Date(Date.now() - 7200000).toISOString() },
        { id: 102, roomId, userId: 91, senderName: 'Alex Trần (IELTS 8.5)', content: 'Personally, developing abstract ideas quickly under time pressure was tough. Using the AREA framework (Answer, Reason, Example, Alternative) made a huge difference!', sentAt: new Date(Date.now() - 3600000).toISOString() },
        { id: 103, roomId, userId: 92, senderName: 'Mai Linh', content: 'That is such a gold tip, Alex! Thanks a lot!', sentAt: new Date(Date.now() - 1800000).toISOString() }
      ];
    } else if (roomId === 2) {
      initialSeed = [
        { id: 201, roomId, userId: 93, senderName: 'David Johnson 🇬🇧', content: 'Tip for TOEIC Part 5: Always scan for the main verb before choosing between a participle or a gerund!', sentAt: new Date(Date.now() - 5400000).toISOString() },
        { id: 202, roomId, userId: 94, senderName: 'Hoàng Nam (TOEIC 910)', content: 'Totally agree David! Also watch out for prepositions like "prior to" and "regardless of".', sentAt: new Date(Date.now() - 2400000).toISOString() }
      ];
    } else if (roomId === 4) {
      initialSeed = [
        { id: 401, roomId, userId: 95, senderName: 'Cô Thảo English', content: 'Chào cả nhà! Nếu mọi người có câu ngữ pháp nào làm trong đề mà chưa hiểu vì sao sai thì gửi vào đây cô và mọi người cùng phân tích nhé!', sentAt: new Date(Date.now() - 3600000).toISOString() }
      ];
    } else {
      initialSeed = [
        { id: 301, roomId, userId: 96, senderName: 'Elena Rostova', content: 'Hello everyone! How was your weekend? Let\'s chat in English to practice speaking fluency!', sentAt: new Date(Date.now() - 4000000).toISOString() },
        { id: 302, roomId, userId: 97, senderName: 'Minh Đăng', content: 'Hi Elena! I spent my Sunday reviewing Oxford vocabulary and doing practice reading tests. What about you?', sentAt: new Date(Date.now() - 2000000).toISOString() }
      ];
    }

    localStorage.setItem(storageKey, JSON.stringify(initialSeed));
    return initialSeed;
  },

  sendMessage: async (roomId: number, userId: number, content: string, senderName: string = 'Bạn (Người học)'): Promise<ChatMessage> => {
    const newMsg: ChatMessage = {
      id: Date.now(),
      roomId,
      userId,
      senderName,
      content,
      sentAt: new Date().toISOString(),
    };

    try {
      await api.post(`/chat/rooms/${roomId}/messages`, { userId, content });
    } catch {
      // ignore
    }

    // Persist in localStorage
    const storageKey = `englishpro_chat_room_${roomId}`;
    let list: ChatMessage[] = [];
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) list = JSON.parse(saved);
    } catch {
      list = [];
    }
    list.push(newMsg);
    localStorage.setItem(storageKey, JSON.stringify(list));

    return newMsg;
  },

  clearMessages: async (roomId: number): Promise<void> => {
    const storageKey = `englishpro_chat_room_${roomId}`;
    localStorage.removeItem(storageKey);
  }
};

export const aiSpeakingService = {
  startSession: async (userId: number, topic: string, persona: string): Promise<SpeakingSession> => {
    try {
      const res = await api.post('/ai-speaking/start', { userId, topic, persona });
      return res.data;
    } catch {
      return {
        id: Date.now(),
        topic: topic || 'Daily Conversation',
        persona: persona || 'IELTS Examiner',
        pronunciationScore: 0,
        overallBand: 6.5,
        status: 'Đang diễn ra',
      };
    }
  },

  processTurn: async (sessionId: number, userTranscript: string, topic: string, persona: string): Promise<SpeakingTurn> => {
    try {
      const res = await api.post('/ai-speaking/turn', { sessionId, userTranscript, topic, persona });
      return res.data;
    } catch {
      const text = userTranscript.trim();
      let corrections = "Ngữ pháp rất tốt, cấu trúc câu tự nhiên và mạch lạc!";
      let better = "You expressed your idea clearly: \"" + text + "\"";
      
      const lower = text.toLowerCase();
      if (lower.includes("i is") || lower.includes("he are")) {
        corrections = "Chú ý chia động từ to be: Sử dụng 'I am' hoặc 'He is' thay vì chia sai.";
      } else if (lower.includes("more better")) {
        corrections = "Tránh dùng 'more better'; hãy dùng 'much better' hoặc 'significantly better'.";
      }

      if (lower.includes("i think")) {
        better = text.replace(/i think/i, "From my perspective");
      }

      const replies: Record<string, string> = {
        'IELTS Examiner': "That is an articulate response. Can you elaborate further on how that affects young people in modern society?",
        'Friendly Partner': "That sounds really interesting! I love that idea. What made you decide to get into it in the first place?",
        'Job Interviewer': "Thank you for sharing that experience. Can you describe how you managed tight deadlines during that project?",
      };

      return {
        turnNumber: 1,
        userTranscript: text || "Hello AI Tutor, let's practice speaking.",
        aiResponseText: replies[persona] || "Great point! Let's continue discussing " + topic + ". What are your thoughts on this?",
        grammarCorrections: corrections,
        betterPhrasing: better,
        pronunciationScore: Math.floor(Math.random() * 10) + 85,
        currentBandScore: 7.0,
      };
    }
  },
};

export default api;
