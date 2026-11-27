import React from 'react';
import { 
  BookMarked, 
  Layers, 
  FileCheck2, 
  Mic, 
  TrendingUp, 
  Flame, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Sparkles,
  GraduationCap
} from 'lucide-react';
import { User } from '../types';
import { VOCABULARIES_DATA } from '../data/vocabData';
import { GRAMMAR_LESSONS_DATA } from '../data/grammarData';
import { FLASHCARD_DECKS_DATA } from '../data/flashcardData';
import { EXAMS_DATA } from '../data/examData';

interface DashboardProps {
  user: User | null;
  onNavigate: (tab: string) => void;
}

export const DashboardPage: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  return (
    <div className="space-y-8 w-full pb-10">
      {/* Welcome Hero Banner (Blue & White Full-Width) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 p-8 sm:p-10 lg:p-12 text-white shadow-xl shadow-blue-500/15">
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white/15 backdrop-blur-md rounded-full text-xs sm:text-sm font-bold text-blue-100 border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Mục tiêu luyện thi: {user?.studyTarget || 'IELTS & TOEIC'} Master 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Chào mừng trở lại, {user?.fullName || 'Học viên'}! 👋
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl">
            Kho học liệu hiện có <span className="font-extrabold text-white underline decoration-white/40">{VOCABULARIES_DATA.length.toLocaleString()} từ vựng Oxford</span>, {GRAMMAR_LESSONS_DATA.length} chuyên đề ngữ pháp, {FLASHCARD_DECKS_DATA.length} bộ thẻ flashcard và {EXAMS_DATA.length} đề thi chuẩn hóa đang sẵn sàng cho bạn.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('vocab')}
              className="px-6 py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all flex items-center space-x-2 cursor-pointer"
            >
              <BookMarked className="w-5 h-5 text-blue-600" />
              <span>Học Từ vựng Oxford ({VOCABULARIES_DATA.length.toLocaleString()})</span>
            </button>
            <button
              onClick={() => onNavigate('speaking')}
              className="px-6 py-3.5 bg-blue-900/60 hover:bg-blue-900/80 text-white font-bold text-sm sm:text-base rounded-2xl border border-white/25 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Mic className="w-5 h-5 text-blue-200" />
              <span>Luyện nói với AI Tutor 🎙️</span>
            </button>
          </div>
        </div>

        {/* Decorative background blur circle */}
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Metric Cards - 4 Columns Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          onClick={() => onNavigate('vocab')}
          className="bg-white p-6 rounded-3xl border border-blue-100/90 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer flex items-center space-x-4 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <BookMarked className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">{VOCABULARIES_DATA.length.toLocaleString()}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Từ vựng Oxford 5000</div>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('grammar')}
          className="bg-white p-6 rounded-3xl border border-blue-100/90 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer flex items-center space-x-4 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">{GRAMMAR_LESSONS_DATA.length} Chuyên đề</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Ngữ pháp trọng tâm</div>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('flashcard')}
          className="bg-white p-6 rounded-3xl border border-blue-100/90 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer flex items-center space-x-4 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Layers className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">{FLASHCARD_DECKS_DATA.length} Chủ đề</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Bộ thẻ Flashcard SRS</div>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('exams')}
          className="bg-white p-6 rounded-3xl border border-blue-100/90 hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer flex items-center space-x-4 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <FileCheck2 className="w-8 h-8" />
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">{EXAMS_DATA.length} Đề thi</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">TOEIC, IELTS &amp; THPT</div>
          </div>
        </div>
      </div>

      {/* Main Action Hub - 3 Columns Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Recommended Learning */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-black text-slate-900 text-xl">Lộ trình học &amp; Luyện tập đề xuất</h3>
              <span className="text-sm font-bold text-blue-600 hover:underline cursor-pointer">Bắt đầu ngay</span>
            </div>

            <div className="space-y-4">
              <div 
                onClick={() => onNavigate('vocab')}
                className="p-5 rounded-2xl border border-blue-100 hover:border-blue-400 hover:bg-blue-50/40 transition-all flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <BookMarked className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Tra cứu &amp; Học 5,943 Từ Vựng Oxford</h4>
                    <p className="text-sm text-slate-500 mt-1">Phân cấp A1 – C2 theo 9 chủ đề chuyên biệt với phát âm chuẩn Web Speech</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-1" />
              </div>

              <div 
                onClick={() => onNavigate('exams')}
                className="p-5 rounded-2xl border border-blue-100 hover:border-blue-400 hover:bg-blue-50/40 transition-all flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Thi thử TOEIC &amp; IELTS Bấm giờ thực tế</h4>
                    <p className="text-sm text-slate-500 mt-1">Đề thi đầy đủ bài đọc, tự động chấm điểm và giải thích chi tiết từng câu hỏi</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-1" />
              </div>

              <div 
                onClick={() => onNavigate('grammar')}
                className="p-5 rounded-2xl border border-blue-100 hover:border-blue-400 hover:bg-blue-50/40 transition-all flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">20 Chuyên đề Ngữ Pháp Trọng Tâm</h4>
                    <p className="text-sm text-slate-500 mt-1">Công thức chuẩn, ví dụ minh họa và mini quiz tự động chấm điểm</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Speaking Widget & Community */}
        <div className="space-y-4">
          {/* AI Partner Card */}
          <div className="bg-gradient-to-b from-blue-50 via-white to-white p-7 rounded-3xl border border-blue-200 shadow-xs text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Mic className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="font-black text-slate-900 text-xl">Luyện Nói Cùng AI Tutor</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Trò chuyện trực tiếp bằng micro. AI chấm điểm phát âm, ngữ pháp và gợi ý cách diễn đạt đạt Band 7.5+ tức thì.
            </p>
            <button
              onClick={() => onNavigate('speaking')}
              className="mt-3 w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/25 transition-all cursor-pointer"
            >
              Vào phòng hội thoại AI
            </button>
          </div>

          {/* Chat Community Card */}
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Cộng đồng học trực tuyến</span>
              </span>
              <span className="text-blue-600 font-bold">4 phòng chat</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Lịch sử tin nhắn được lưu trữ vĩnh viễn trên máy của bạn. Nhận phản hồi tức thì từ bạn bè và mentor.
            </p>
            <button
              onClick={() => onNavigate('chat')}
              className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
            >
              Mở Chat Cộng Đồng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
