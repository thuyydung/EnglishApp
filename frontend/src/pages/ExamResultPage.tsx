import React from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, ArrowLeft, Clock } from 'lucide-react';
import { ExamAttempt } from '../types';

interface ExamResultPageProps {
  attempt: ExamAttempt;
  onRetake: () => void;
  onBackToList: () => void;
}

export const ExamResultPage: React.FC<ExamResultPageProps> = ({ attempt, onRetake, onBackToList }) => {
  const details = attempt.details || [];
  const percent = attempt.totalQuestions > 0 ? Math.round((attempt.correctAnswers / attempt.totalQuestions) * 100) : 0;

  return (
    <div className="space-y-8 w-full max-w-6xl mx-auto pb-12">
      {/* Result Hero Banner */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-blue-100 shadow-sm text-center relative overflow-hidden">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-blue-700 to-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-500/25 mb-4">
          <Award className="w-10 h-10" />
        </div>

        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Kết Quả Bài Thi Trực Tuyến</h2>
        <p className="text-base text-slate-500 mt-1 font-medium">{attempt.exam?.title}</p>

        {/* Score metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-xl mx-auto">
          <div className="p-5 rounded-3xl bg-blue-50 border border-blue-100 text-center">
            <div className="text-3xl lg:text-4xl font-black text-blue-700">{attempt.score}</div>
            <div className="text-xs font-bold text-blue-600/90 mt-1 uppercase tracking-wider">Điểm số đạt được</div>
          </div>

          <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-100 text-center">
            <div className="text-3xl lg:text-4xl font-black text-emerald-700">{attempt.correctAnswers}/{attempt.totalQuestions}</div>
            <div className="text-xs font-bold text-emerald-600/90 mt-1 uppercase tracking-wider">Số câu đúng ({percent}%)</div>
          </div>

          <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-3xl lg:text-4xl font-black text-slate-700 flex items-center justify-center space-x-1">
              <Clock className="w-6 h-6 text-slate-500" />
              <span>{Math.round(attempt.durationSeconds / 60)}p</span>
            </div>
            <div className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">Thời gian làm bài</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button
            onClick={onBackToList}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold rounded-2xl transition-colors flex items-center space-x-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về danh sách đề</span>
          </button>
          <button
            onClick={onRetake}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all flex items-center space-x-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại đề thi này</span>
          </button>
        </div>
      </div>

      {/* Answer Explanations List */}
      <div className="space-y-5">
        <h3 className="text-xl lg:text-2xl font-black text-slate-900">Lời Giải &amp; Phân Tích Chi Tiết Từng Câu</h3>

        {details.map((item, idx) => {
          const q = item.question;
          const isCorrect = item.isCorrect;
          return (
            <div
              key={idx}
              className={`bg-white p-6 sm:p-7 rounded-3xl border transition-all space-y-5 ${
                isCorrect ? 'border-emerald-200 shadow-2xs' : 'border-rose-200 shadow-2xs'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start space-x-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shrink-0 ${
                    isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="text-base lg:text-lg font-bold text-slate-900 leading-snug">{q.questionText}</span>
                </div>
                {isCorrect ? (
                  <span className="px-3 py-1.5 text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl flex items-center space-x-1 shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Đúng (+{item.earnedScore}đ)</span>
                  </span>
                ) : (
                  <span className="px-3 py-1.5 text-xs font-black bg-rose-50 text-rose-700 border border-rose-200 rounded-xl flex items-center space-x-1 shrink-0">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>Sai (0đ)</span>
                  </span>
                )}
              </div>

              {/* Passage if any */}
              {q.passage && (
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {q.passage}
                </div>
              )}

              {/* Option comparisons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 font-semibold text-xs block mb-1">Bạn đã chọn:</span>
                  <span className={`font-black text-base ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {item.selectedAnswer ? `Phương án ${item.selectedAnswer}` : 'Chưa trả lời'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                  <span className="text-blue-600 font-semibold text-xs block mb-1">Đáp án chính xác:</span>
                  <span className="font-black text-base text-blue-900">
                    Phương án {q.correctAnswer}
                  </span>
                </div>
              </div>

              {/* Explanation */}
              {q.explanation && (
                <div className="p-5 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 border border-blue-100 rounded-2xl text-sm text-slate-800 leading-relaxed space-y-1">
                  <span className="font-black text-blue-900 text-sm block">💡 Giải thích chi tiết:</span>
                  <p>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
