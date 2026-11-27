import React, { useState, useEffect, useMemo } from 'react';
import { GraduationCap, CheckCircle2, XCircle, ArrowLeft, Lightbulb, BookOpen, Check } from 'lucide-react';
import { GrammarLesson } from '../types';
import { grammarService } from '../services/api';

export const GrammarPage: React.FC = () => {
  const [lessons, setLessons] = useState<GrammarLesson[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<boolean>(false);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    const list = await grammarService.getLessons();
    setLessons(list);
  };

  const filteredLessons = useMemo(() => {
    if (selectedLevel === 'ALL') return lessons;
    return lessons.filter((l) => l.level.includes(selectedLevel) || l.level === selectedLevel);
  }, [lessons, selectedLevel]);

  const parseQuiz = (jsonStr: string) => {
    try {
      return JSON.parse(jsonStr);
    } catch {
      return [];
    }
  };

  return (
    <div className="space-y-7 w-full pb-10">
      {/* View 1: Lesson Catalog */}
      {!selectedLesson ? (
        <>
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100/70 text-blue-700 rounded-full text-xs font-bold tracking-wide">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>HỆ THỐNG 20 CHUYÊN ĐỀ NGỮ PHÁP TOÀN DIỆN</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Chuyên Đề Ngữ Pháp Trọng Tâm Luyện Thi
            </h2>
            <p className="text-base text-slate-600 max-w-4xl">
              Nắm vững cấu trúc câu, 12 thì tiếng Anh, thể bị động, câu điều kiện và các cấu trúc nâng cao thường xuyên xuất hiện trong bài thi TOEIC &amp; IELTS.
            </p>
          </div>

          {/* Level Filter Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            {[
              { id: 'ALL', label: 'Tất Cả 20 Chuyên Đề' },
              { id: 'A1-A2', label: 'Căn Bản (A1 - A2)' },
              { id: 'B1-B2', label: 'Trung Cấp (B1 - B2)' },
              { id: 'C1', label: 'Nâng Cao (B2 - C1)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedLevel(tab.id)}
                className={`px-5 py-2.5 rounded-2xl font-bold text-sm lg:text-base transition-all ${
                  selectedLevel === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.01]'
                    : 'bg-white hover:bg-blue-50/70 border border-slate-200 text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => {
                  setSelectedLesson(lesson);
                  setSelectedAnswers({});
                  setSubmittedQuiz(false);
                }}
                className="bg-white p-6 rounded-3xl border border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="px-3 py-1 text-xs font-black bg-blue-50 text-blue-700 border border-blue-200 rounded-xl">
                      {lesson.level}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center text-blue-600">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {lesson.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2.5 line-clamp-2 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                  <span>Học lý thuyết &amp; Làm Quiz</span>
                  <span className="text-base font-black">→</span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* View 2: Lesson Detail View */
        <div className="space-y-6">
          <button
            onClick={() => setSelectedLesson(null)}
            className="inline-flex items-center space-x-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Quay lại danh sách 20 chuyên đề ngữ pháp</span>
          </button>

          <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-blue-100 shadow-sm space-y-8">
            {/* Lesson Title Header */}
            <div className="space-y-2 border-b border-blue-100 pb-6">
              <span className="px-3 py-1 text-xs font-black bg-blue-100 text-blue-800 rounded-full">
                Trình độ: {selectedLesson.level}
              </span>
              <h2 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
                {selectedLesson.title}
              </h2>
              <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                {selectedLesson.summary}
              </p>
            </div>

            {/* Formula Highlight Box */}
            {selectedLesson.formula && (
              <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl space-y-2">
                <div className="text-xs font-black text-blue-800 flex items-center space-x-2 tracking-wider">
                  <Lightbulb className="w-4 h-4 text-blue-600" />
                  <span>CÔNG THỨC &amp; NGUYÊN TẮC CỐT LÕI</span>
                </div>
                <div className="text-base lg:text-lg font-mono font-bold text-blue-950 whitespace-pre-line leading-relaxed">
                  {selectedLesson.formula}
                </div>
              </div>
            )}

            {/* Content Body */}
            <div className="text-base text-slate-800 leading-relaxed whitespace-pre-line space-y-4">
              {selectedLesson.content}
            </div>

            {/* Mini Practice Quiz */}
            <div className="border-t border-blue-100 pt-8 space-y-6">
              <div className="flex items-center space-x-3">
                <h3 className="text-xl lg:text-2xl font-black text-slate-900">
                  Mini Quiz Thực Hành Trọng Tâm
                </h3>
                <span className="text-xs font-bold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                  Kiểm tra ngay
                </span>
              </div>

              <div className="space-y-5">
                {parseQuiz(selectedLesson.practiceQuizJson).map((q: any, idx: number) => {
                  const correctAns = q.answer || q.correct;
                  const explainText = q.explanation || q.explain;
                  const chosen = selectedAnswers[idx];
                  const isCorrect = chosen === correctAns;

                  return (
                    <div key={idx} className="p-6 bg-slate-50/80 border border-slate-200 rounded-3xl space-y-4">
                      <div className="text-base font-bold text-slate-900">
                        <span className="text-blue-600 font-black mr-2">Câu {idx + 1}:</span>
                        {q.question}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options.map((opt: string) => {
                          const isThisSelected = chosen === opt;
                          return (
                            <button
                              key={opt}
                              disabled={submittedQuiz}
                              onClick={() => setSelectedAnswers((prev) => ({ ...prev, [idx]: opt }))}
                              className={`p-4 rounded-2xl text-sm font-bold text-left border transition-all ${
                                isThisSelected
                                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/25 scale-[1.01]'
                                  : 'bg-white hover:bg-blue-50 border-slate-200 text-slate-700'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Feedback if submitted */}
                      {submittedQuiz && (
                        <div className={`p-4 rounded-2xl text-sm font-medium flex items-start space-x-3 ${
                          isCorrect 
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' 
                            : 'bg-rose-50 text-rose-900 border border-rose-200'
                        }`}>
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div className="font-black text-base">
                              {isCorrect ? 'Tuyệt vời! Bạn đã chọn chính xác.' : `Chưa đúng! Đáp án đúng: ${correctAns}`}
                            </div>
                            <div className="mt-1 text-slate-600 leading-relaxed">
                              {explainText}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!submittedQuiz ? (
                <button
                  onClick={() => setSubmittedQuiz(true)}
                  className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm lg:text-base font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
                >
                  Kiểm tra đáp án &amp; Chấm điểm Quiz
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSubmittedQuiz(false);
                    setSelectedAnswers({});
                  }}
                  className="px-8 py-3.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm lg:text-base font-bold rounded-2xl transition-all cursor-pointer"
                >
                  Làm lại Quiz này
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
