import React, { useState, useEffect } from 'react';
import { FileCheck2, Clock, Award, Play, Filter, Sparkles } from 'lucide-react';
import { Exam } from '../types';
import { examService } from '../services/api';

interface ExamListPageProps {
  onStartExam: (examId: number) => void;
}

export const ExamListPage: React.FC<ExamListPageProps> = ({ onStartExam }) => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [selectedType, setSelectedType] = useState<string>('ALL');

  useEffect(() => {
    loadExams();
  }, [selectedType]);

  const loadExams = async () => {
    const list = await examService.getExams(selectedType);
    setExams(list);
  };

  return (
    <div className="space-y-7 w-full pb-10">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100/70 text-blue-700 rounded-full text-xs font-bold tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>BỘ ĐỀ LUYỆN THI CHUẨN MA TRẬN QUỐC TẾ &amp; BỘ GD&amp;ĐT</span>
        </div>
        <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
          Ngân Hàng Đề Thi Chuẩn Hóa
        </h2>
        <p className="text-base text-slate-600 max-w-4xl">
          Luyện đề bấm giờ thực tế (TOEIC, IELTS, THPT Quốc Gia) với bài đọc phong phú, hệ thống tự động chấm điểm và giải thích cặn kẽ từng câu hỏi.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2.5">
        {[
          { id: 'ALL', label: 'Tất cả kỳ thi' },
          { id: 'TOEIC', label: 'TOEIC Reading (495 điểm)' },
          { id: 'IELTS', label: 'IELTS Academic (Band 9.0)' },
          { id: 'THPT', label: 'Tốt Nghiệp THPT (10 điểm)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedType(tab.id)}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              selectedType === tab.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.01]'
                : 'bg-white hover:bg-blue-50 text-slate-700 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {exams.map((exam) => (
          <div
            key={exam.id}
            className="bg-white p-7 rounded-3xl border border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 text-xs font-black bg-blue-50 text-blue-700 border border-blue-200 rounded-xl">
                  {exam.examType}
                </span>
                <span className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                  <Award className="w-4 h-4" />
                  <span>Thang điểm: {exam.maxScore}</span>
                </span>
              </div>

              <h3 className="text-lg lg:text-xl font-black text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                {exam.title}
              </h3>
              <p className="text-sm text-slate-500 mt-2.5 line-clamp-2 leading-relaxed">
                {exam.description}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-slate-600 font-semibold">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{exam.durationMinutes} phút</span>
              </div>

              <button
                onClick={() => onStartExam(exam.id)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-600/25 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Bắt đầu làm bài</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
