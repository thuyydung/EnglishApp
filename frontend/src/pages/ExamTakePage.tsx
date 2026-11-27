import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle, ArrowLeft, Send, Check } from 'lucide-react';
import { Exam, ExamAttempt } from '../types';
import { examService } from '../services/api';

interface ExamTakePageProps {
  examId: number;
  onFinish: (attempt: ExamAttempt) => void;
  onCancel: () => void;
}

export const ExamTakePage: React.FC<ExamTakePageProps> = ({ examId, onFinish, onCancel }) => {
  const [exam, setExam] = useState<Exam | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 mins default
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadExam();
  }, [examId]);

  const loadExam = async () => {
    setLoading(true);
    const data = await examService.getExamDetail(examId);
    setExam(data);
    setTimeLeft(data.durationMinutes * 60);
    setLoading(false);
  };

  // Countdown Timer
  useEffect(() => {
    if (loading || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    setShowConfirmModal(false);
    if (!exam) return;
    const elapsedSeconds = exam.durationMinutes * 60 - timeLeft;
    const attempt = await examService.submitExam(1, exam.id, Math.max(elapsedSeconds, 1), answers);
    onFinish(attempt);
  };

  if (loading || !exam) {
    return <div className="py-16 text-center text-slate-500 text-base font-bold">Đang nạp đề thi...</div>;
  }

  const questions = exam.questions || [];
  const currentQ = questions[currentQuestionIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-6 w-full pb-10">
      {/* Exam Header Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-blue-100 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sticky top-20 z-30">
        <div>
          <button
            onClick={onCancel}
            className="text-xs sm:text-sm font-bold text-slate-500 hover:text-blue-600 flex items-center space-x-1.5 mb-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát bài thi</span>
          </button>
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tight">{exam.title}</h2>
        </div>

        <div className="flex items-center space-x-3.5">
          {/* Timer Badge */}
          <div className={`px-5 py-2.5 rounded-2xl flex items-center space-x-2 font-mono font-bold text-base shadow-xs ${
            timeLeft < 180 ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse' : 'bg-blue-50 text-blue-700 border border-blue-200'
          }`}>
            <Clock className="w-5 h-5" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          <button
            onClick={() => setShowConfirmModal(true)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-500/20 transition-all flex items-center space-x-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Nộp bài ({answeredCount}/{questions.length})</span>
          </button>
        </div>
      </div>

      {/* Main Workspace (Questions & Navigation) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Question Content (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {currentQ && (
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-blue-100 shadow-sm space-y-6">
              {/* Question Heading */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm font-black text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
                  Câu hỏi {currentQuestionIdx + 1} / {questions.length}
                </span>
                <span className="text-xs font-semibold text-slate-400">Điểm số: {currentQ.score} điểm</span>
              </div>

              {/* Passage if any */}
              {currentQ.passage && (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl text-sm lg:text-base text-slate-800 whitespace-pre-line leading-relaxed font-sans shadow-2xs">
                  {currentQ.passage}
                </div>
              )}

              {/* Question Text */}
              <div className="text-lg lg:text-xl font-bold text-slate-900 leading-snug">
                {currentQ.questionText}
              </div>

              {/* Options A, B, C, D */}
              <div className="space-y-3">
                {[
                  { key: 'A', text: currentQ.optionA },
                  { key: 'B', text: currentQ.optionB },
                  { key: 'C', text: currentQ.optionC },
                  { key: 'D', text: currentQ.optionD },
                ].filter(opt => !!opt.text).map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handleSelectOption(currentQ.id, opt.key)}
                      className={`w-full p-4 sm:p-5 rounded-2xl border text-left text-base font-medium transition-all flex items-center space-x-4 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20 scale-[1.005]'
                          : 'bg-white hover:bg-blue-50/70 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                        isSelected ? 'bg-white text-blue-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {opt.key}
                      </div>
                      <span className="leading-snug">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Nav */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-100">
                <button
                  disabled={currentQuestionIdx === 0}
                  onClick={() => setCurrentQuestionIdx((prev) => prev - 1)}
                  className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:text-blue-600 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ← Câu trước
                </button>
                <button
                  disabled={currentQuestionIdx === questions.length - 1}
                  onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                  className="px-6 py-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm font-bold rounded-2xl transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  Câu tiếp theo →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Question Map Navigator (1 col) */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm sticky top-36">
            <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider mb-4">
              Mục lục câu hỏi ({answeredCount}/{questions.length})
            </h4>
            <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 gap-2.5">
              {questions.map((q, idx) => {
                const isCurrent = currentQuestionIdx === idx;
                const isAnswered = !!answers[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`h-10 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-blue-600 bg-blue-600 text-white shadow-sm'
                        : isAnswered
                        ? 'bg-blue-100 text-blue-800 border border-blue-300 font-extrabold'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span>
                <span>Đã làm</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-slate-200 inline-block"></span>
                <span>Chưa làm</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl border border-blue-100 text-center space-y-5 animate-in fade-in zoom-in duration-150">
            <div className="w-14 h-14 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Xác nhận nộp bài thi?</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Bạn đã hoàn thành <span className="font-bold text-blue-600">{answeredCount}/{questions.length}</span> câu hỏi. Thời gian làm bài còn lại là <span className="font-bold text-slate-700">{formatTime(timeLeft)}</span>.
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold rounded-2xl transition-colors cursor-pointer"
              >
                Tiếp tục làm bài
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
