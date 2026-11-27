import React, { useState } from 'react';
import { 
  Layers, 
  RotateCcw, 
  Volume2, 
  CheckCircle2, 
  ChevronRight, 
  HelpCircle, 
  ArrowLeft,
  Briefcase,
  Plane,
  Cpu,
  GraduationCap,
  Zap,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { FlashcardItem } from '../types';
import { FLASHCARD_DECKS_DATA, FLASHCARD_ITEMS_MAP, FlashcardDeckExtended } from '../data/flashcardData';
import { flashcardService } from '../services/api';
import { speakEnglish } from '../services/speech';

export const FlashcardPage: React.FC = () => {
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeckExtended | null>(null);
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const handleSelectDeck = async (deck: FlashcardDeckExtended) => {
    setSelectedDeck(deck);
    const cardList = await flashcardService.getCards(deck.id);
    setCards(cardList);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setIsCompleted(false);
  };

  const handleRate = async (rating: string) => {
    if (cards.length === 0) return;
    const currentCard = cards[currentIndex];
    await flashcardService.reviewCard(1, currentCard.id, rating);

    if (currentIndex + 1 < cards.length) {
      setCurrentIndex((prev) => prev + 1);
      setIsFlipped(false);
      setShowHint(false);
    } else {
      setIsCompleted(true);
    }
  };

  const renderDeckIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-blue-600" />;
      case 'Plane': return <Plane className="w-6 h-6 text-blue-600" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-blue-600" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-blue-600" />;
      case 'Zap': return <Zap className="w-6 h-6 text-blue-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-blue-600" />;
      default: return <BookOpen className="w-6 h-6 text-blue-600" />;
    }
  };

  const currentCard = cards[currentIndex];

  return (
    <div className="space-y-6 w-full">
      {/* View 1: Decks by Topic Catalogue */}
      {!selectedDeck ? (
        <>
          <div>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-800 tracking-tight">
              Danh Mục Bộ Thẻ Flashcard Theo Chủ Đề
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Chọn chủ đề bạn muốn rèn luyện để bắt đầu quá trình ghi nhớ ngắt quãng (Spaced Repetition System)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {FLASHCARD_DECKS_DATA.map((deck) => (
              <div
                key={deck.id}
                onClick={() => handleSelectDeck(deck)}
                className="bg-white p-6 rounded-3xl border border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center">
                      {renderDeckIcon(deck.iconName)}
                    </div>
                    <span className="px-3 py-1 text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      {deck.totalCards} thẻ
                    </span>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {deck.deckType}
                  </span>
                  <h3 className="text-lg lg:text-xl font-black text-slate-900 group-hover:text-blue-700 transition-colors mt-1">
                    {deck.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {deck.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Chu kỳ nhớ Leitner</span>
                  <button className="px-4 py-2 bg-blue-600 group-hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center space-x-1.5">
                    <span>Học ngay</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* View 2: Active Flashcard Study Room */
        <div className="space-y-6 max-w-2xl mx-auto">
          {/* Top navigation back */}
          <div className="flex items-center justify-between border-b border-blue-100 pb-3">
            <button
              onClick={() => setSelectedDeck(null)}
              className="inline-flex items-center space-x-2 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Đổi chủ đề Flashcard khác</span>
            </button>
            <div className="text-xs font-bold text-slate-700">
              Chủ đề: <span className="text-blue-600">{selectedDeck.title}</span>
            </div>
          </div>

          {cards.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-3xl border border-slate-200">
              <p className="text-slate-500 text-sm">Đang nạp thẻ học...</p>
            </div>
          ) : isCompleted ? (
            /* Completion Screen */
            <div className="bg-white p-12 rounded-3xl border border-blue-100 shadow-xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Hoàn thành chủ đề xuất sắc! 🎉</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                Bạn đã ôn tập xong toàn bộ {cards.length} thẻ trong chủ đề <span className="font-bold text-slate-700">{selectedDeck.title}</span>. Lịch ôn tập ngắt quãng tiếp theo đã được hệ thống lưu trữ!
              </p>
              <div className="flex justify-center space-x-3 pt-4">
                <button
                  onClick={() => setSelectedDeck(null)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                >
                  Chọn chủ đề khác
                </button>
                <button
                  onClick={() => {
                    setCurrentIndex(0);
                    setIsFlipped(false);
                    setIsCompleted(false);
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ôn lại chủ đề này</span>
                </button>
              </div>
            </div>
          ) : (
            /* Card Presentation */
            <div className="space-y-4">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Thẻ {currentIndex + 1} / {cards.length}</span>
                <span>{Math.round(((currentIndex + 1) / cards.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
                ></div>
              </div>

              {/* 3D Interactive Flip Card */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full h-84 bg-white rounded-3xl border border-blue-200 shadow-xl hover:shadow-2xl transition-all p-8 flex flex-col justify-between cursor-pointer select-none text-center relative overflow-hidden group"
              >
                {/* Header label */}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-bold text-blue-600 flex items-center space-x-1">
                    <Layers className="w-4 h-4" />
                    <span>{isFlipped ? 'MẶT SAU: GIẢI NGHĨA' : 'MẶT TRƯỚC: TỪ VỰNG'}</span>
                  </span>
                  <span className="text-[11px] bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold">
                    Bấm để lật thẻ ↻
                  </span>
                </div>

                {/* Content */}
                <div className="my-auto">
                  {!isFlipped ? (
                    <div className="space-y-3">
                      <h3 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                        {currentCard?.frontText}
                      </h3>
                      {currentCard?.phonetic && (
                        <p className="text-sm font-mono text-slate-500">{currentCard.phonetic}</p>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentCard?.frontText || '');
                        }}
                        className="mt-2 p-3 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-2xl inline-flex items-center justify-center transition-all shadow-xs"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-xl lg:text-2xl font-black text-blue-900 bg-blue-50 p-4 rounded-2xl border border-blue-200">
                        {currentCard?.backText}
                      </div>
                      {currentCard?.hint && showHint && (
                        <div className="text-xs text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200 font-medium">
                          💡 {currentCard.hint}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                  {currentCard?.hint && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint(!showHint);
                      }}
                      className="text-xs text-slate-500 hover:text-amber-600 flex items-center space-x-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{showHint ? 'Ẩn gợi ý' : 'Xem mẹo nhớ'}</span>
                    </button>
                  )}
                  <span className="text-[11px] ml-auto">Bấm thẻ hoặc phím Space để lật</span>
                </div>
              </div>

              {/* Rating Actions */}
              {isFlipped ? (
                <div className="grid grid-cols-4 gap-2 pt-2">
                  <button
                    onClick={() => handleRate('AGAIN')}
                    className="py-3 px-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-2xl text-xs font-bold transition-all text-center"
                  >
                    <div>Lại (Quên)</div>
                    <div className="text-[10px] font-normal text-rose-500">10 phút</div>
                  </button>
                  <button
                    onClick={() => handleRate('HARD')}
                    className="py-3 px-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-2xl text-xs font-bold transition-all text-center"
                  >
                    <div>Khó</div>
                    <div className="text-[10px] font-normal text-amber-500">1 ngày</div>
                  </button>
                  <button
                    onClick={() => handleRate('GOOD')}
                    className="py-3 px-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-2xl text-xs font-bold transition-all text-center"
                  >
                    <div>Tốt</div>
                    <div className="text-[10px] font-normal text-blue-500">3 ngày</div>
                  </button>
                  <button
                    onClick={() => handleRate('EASY')}
                    className="py-3 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-2xl text-xs font-bold transition-all text-center"
                  >
                    <div>Dễ</div>
                    <div className="text-[10px] font-normal text-emerald-500">7 ngày</div>
                  </button>
                </div>
              ) : (
                <div className="text-center pt-2">
                  <button
                    onClick={() => setIsFlipped(true)}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Lật xem nghĩa mặt sau</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
