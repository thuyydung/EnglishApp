import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Volume2, 
  Plus, 
  Check, 
  ArrowLeft, 
  BookMarked, 
  FolderOpen, 
  Sparkles,
  Briefcase,
  Home,
  Plane,
  FileText,
  Cpu,
  GraduationCap,
  Globe,
  Heart,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Vocabulary } from '../types';
import { CEFR_LEVELS, TOPICS_DATA, VOCABULARIES_DATA, TopicExtended, LevelCategory } from '../data/vocabData';
import { speakEnglish } from '../services/speech';

export const VocabPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedTopic, setSelectedTopic] = useState<TopicExtended | null>(null);
  const [keyword, setKeyword] = useState<string>('');
  const [partOfSpeechFilter, setPartOfSpeechFilter] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [savedCards, setSavedCards] = useState<Record<number, boolean>>({});

  const pageSize = 18;

  // Filter topics by selected Level
  const currentTopics = useMemo(() => {
    return TOPICS_DATA;
  }, []);

  // Filter words by selected Topic, Level, Part of Speech, and Search Keyword
  const filteredWords = useMemo(() => {
    return VOCABULARIES_DATA.filter((v) => {
      // Level filter
      if (selectedLevel !== 'ALL' && v.levelCategory !== selectedLevel) {
        return false;
      }
      // Topic filter
      if (selectedTopic && v.topicId !== selectedTopic.id) {
        return false;
      }
      // Part of speech filter
      if (partOfSpeechFilter !== 'ALL' && !v.partOfSpeech.toLowerCase().includes(partOfSpeechFilter.toLowerCase())) {
        return false;
      }
      // Search keyword
      if (keyword.trim()) {
        const kw = keyword.toLowerCase().trim();
        const matchWord = v.word.toLowerCase().includes(kw);
        const matchMeaning = v.meaning.toLowerCase().includes(kw);
        const matchDef = (v.definition || '').toLowerCase().includes(kw);
        return matchWord || matchMeaning || matchDef;
      }
      return true;
    });
  }, [selectedLevel, selectedTopic, partOfSpeechFilter, keyword]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredWords.length / pageSize));
  const paginatedWords = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredWords.slice(start, start + pageSize);
  }, [filteredWords, currentPage, pageSize]);

  // Reset page when filters change
  const handleLevelChange = (levelId: string) => {
    setSelectedLevel(levelId);
    setCurrentPage(1);
  };

  const handleTopicSelect = (topic: TopicExtended | null) => {
    setSelectedTopic(topic);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setKeyword(val);
    setCurrentPage(1);
  };

  const handlePosChange = (pos: string) => {
    setPartOfSpeechFilter(pos);
    setCurrentPage(1);
  };

  const handleSaveToDeck = (wordId: number) => {
    setSavedCards((prev) => ({ ...prev, [wordId]: true }));
  };

  const renderTopicIcon = (iconName: string) => {
    const cls = "w-6 h-6 text-blue-600";
    switch (iconName) {
      case 'Home': return <Home className={cls} />;
      case 'Heart': return <Heart className={cls} />;
      case 'Plane': return <Plane className={cls} />;
      case 'Briefcase': return <Briefcase className={cls} />;
      case 'Cpu': return <Cpu className={cls} />;
      case 'GraduationCap': return <GraduationCap className={cls} />;
      case 'Globe': return <Globe className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      default: return <BookOpen className={cls} />;
    }
  };

  return (
    <div className="space-y-7 w-full pb-10">
      {/* View 1: Topics Directory under Level */}
      {!selectedTopic ? (
        <>
          {/* Header */}
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100/70 text-blue-700 rounded-full text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DỮ LIỆU OXFORD 5000 CHUẨN QUỐC TẾ ({VOCABULARIES_DATA.length.toLocaleString()} TỪ)</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Kho Từ Vựng Phân Cấp Theo Trình Độ &amp; Chủ Đề
            </h2>
            <p className="text-base text-slate-600 max-w-4xl">
              Khám phá hệ sinh thái từ vựng chuẩn khung tham chiếu Châu Âu (CEFR A1 – C2). Chọn chủ đề chuyên sâu hoặc trình độ mục tiêu để mở rộng vốn từ.
            </p>
          </div>

          {/* Level Tabs Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CEFR_LEVELS.map((level) => {
              const isCurrent = selectedLevel === level.id;
              return (
                <button
                  key={level.id}
                  onClick={() => handleLevelChange(level.id)}
                  className={`p-5 rounded-2xl border text-left transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-500/25 scale-[1.01]'
                      : 'bg-white hover:bg-blue-50/70 border-slate-200 text-slate-700 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-base lg:text-lg">{level.name}</span>
                    <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                      isCurrent ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {level.count.toLocaleString()} từ
                    </span>
                  </div>
                  <p className={`text-xs lg:text-sm mt-2 line-clamp-2 leading-relaxed ${isCurrent ? 'text-blue-100' : 'text-slate-500'}`}>
                    {level.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Topics Grid */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 pb-3">
              <div>
                <h3 className="text-lg lg:text-xl font-black text-slate-900 flex items-center space-x-2">
                  <BookMarked className="w-5 h-5 text-blue-600" />
                  <span>Danh Mục 9 Chủ Đề Chuyên Sâu</span>
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">Bấm vào bất kỳ chủ đề nào để xem trọn bộ từ vựng và luyện tập</p>
              </div>

              {/* Quick direct search across all topics */}
              <button
                onClick={() => handleTopicSelect(TOPICS_DATA[0])}
                className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-xl text-sm font-bold flex items-center space-x-2 transition-all self-start"
              >
                <Search className="w-4 h-4 text-blue-600" />
                <span>Tra cứu toàn bộ {VOCABULARIES_DATA.length.toLocaleString()} từ</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentTopics.map((topic) => (
                <div
                  key={topic.id}
                  onClick={() => handleTopicSelect(topic)}
                  className="bg-white p-6 rounded-3xl border border-blue-100/90 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center shadow-xs">
                        {renderTopicIcon(topic.icon)}
                      </div>
                      <span className="px-3 py-1 text-xs lg:text-sm font-black bg-blue-100 text-blue-800 border border-blue-200 rounded-full">
                        {topic.wordCount.toLocaleString()} từ vựng
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {topic.name}
                    </h4>
                    <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                    <span>Mở danh sách từ</span>
                    <span className="text-base font-black">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* View 2: Words Inside Selected Topic with Pagination and Filters */
        <div className="space-y-6">
          {/* Breadcrumb & Navigation */}
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="inline-flex items-center space-x-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors mb-2 group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span>Quay lại chọn danh mục chủ đề</span>
                </button>
                <div className="flex items-center space-x-3">
                  <h2 className="text-2xl lg:text-3xl font-black text-slate-900">
                    {selectedTopic.name}
                  </h2>
                  <span className="text-sm font-extrabold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {filteredWords.length.toLocaleString()} từ
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{selectedTopic.description}</p>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-96">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Tra cứu từ vựng tiếng Anh hoặc nghĩa..."
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Filter Bar: Level & Part of Speech */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              {/* Level Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Cấp độ:</span>
                {CEFR_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => handleLevelChange(lvl.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedLevel === lvl.id
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {lvl.name}
                  </button>
                ))}
              </div>

              {/* Part of Speech Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Từ loại:</span>
                {[
                  { id: 'ALL', label: 'Tất cả' },
                  { id: 'Danh từ', label: 'Danh từ (N)' },
                  { id: 'Động từ', label: 'Động từ (V)' },
                  { id: 'Tính từ', label: 'Tính từ (Adj)' },
                  { id: 'Trạng từ', label: 'Trạng từ (Adv)' },
                ].map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => handlePosChange(pos.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      partOfSpeechFilter === pos.id
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-sm text-slate-600 px-1">
            <div>
              Hiển thị <span className="font-bold text-blue-700">{filteredWords.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</span> – <span className="font-bold text-blue-700">{Math.min(currentPage * pageSize, filteredWords.length)}</span> trong tổng số <span className="font-bold text-slate-900">{filteredWords.length.toLocaleString()}</span> từ vựng
            </div>
            <div className="text-xs text-slate-500">
              Trang {currentPage} / {totalPages}
            </div>
          </div>

          {/* Word List Grid */}
          {filteredWords.length === 0 ? (
            <div className="bg-white p-16 text-center rounded-3xl border border-slate-200 space-y-3">
              <Search className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-slate-700 font-bold text-base">Không tìm thấy từ vựng nào khớp với bộ lọc.</p>
              <p className="text-slate-400 text-sm">Hãy thử thay đổi từ khóa tìm kiếm hoặc chọn lại cấp độ CEFR.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedWords.map((vocab) => {
                const isSaved = savedCards[vocab.id];
                return (
                  <div
                    key={vocab.id}
                    className="bg-white p-6 rounded-3xl border border-blue-100 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between group relative"
                  >
                    <div>
                      {/* Top Header of Card */}
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2.5">
                            <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                              {vocab.word}
                            </h3>
                            <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded-lg">
                              {vocab.partOfSpeech}
                            </span>
                          </div>
                          {vocab.phonetic && (
                            <div className="text-sm font-mono text-blue-600 font-semibold mt-1">
                              {vocab.phonetic}
                            </div>
                          )}
                        </div>

                        {/* Speaker Button */}
                        <button
                          onClick={() => speakEnglish(vocab.word)}
                          title="Nghe phát âm chuẩn (US/UK Web Speech)"
                          className="p-3 bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 rounded-2xl border border-blue-100 transition-all shadow-xs shrink-0"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Vietnamese Meaning / Core Gloss */}
                      <div className="mt-4 p-3.5 rounded-2xl bg-blue-50/80 border border-blue-100/90 text-base font-bold text-blue-950 leading-snug">
                        {vocab.meaning}
                      </div>

                      {/* Oxford Definition if distinct */}
                      {vocab.definition && vocab.definition !== vocab.meaning && (
                        <div className="mt-3 text-xs text-slate-500 leading-relaxed">
                          <span className="font-semibold text-slate-700">Định nghĩa Oxford:</span> {vocab.definition}
                        </div>
                      )}

                      {/* Example Sentence */}
                      {vocab.exampleSentence && (
                        <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm">
                          <div className="italic text-slate-800 font-medium leading-relaxed">
                            "{vocab.exampleSentence}"
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-1 text-xs font-black bg-slate-100 text-slate-700 rounded-lg">
                          CEFR: <span className="text-blue-600">{vocab.cefrLevel}</span>
                        </span>
                      </div>

                      <button
                        onClick={() => handleSaveToDeck(vocab.id)}
                        disabled={isSaved}
                        className={`px-3.5 py-2 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-all ${
                          isSaved
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 shadow-xs'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>Đã lưu vào Flashcard</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Lưu Flashcard</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-bold rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-700 disabled:opacity-40 disabled:hover:bg-white flex items-center space-x-1 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Trang trước</span>
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-bold rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-700 disabled:opacity-40 disabled:hover:bg-white flex items-center space-x-1 transition-all"
                >
                  <span>Trang sau</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Page Number Pills */}
              <div className="flex items-center space-x-1.5">
                {[...Array(Math.min(7, totalPages))].map((_, i) => {
                  let pNum = i + 1;
                  if (totalPages > 7) {
                    if (currentPage > 4 && currentPage < totalPages - 3) {
                      pNum = currentPage - 3 + i;
                    } else if (currentPage >= totalPages - 3) {
                      pNum = totalPages - 6 + i;
                    }
                  }
                  const isCur = currentPage === pNum;
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                        isCur
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-semibold text-slate-500">
                Tổng cộng <span className="font-bold text-slate-800">{totalPages}</span> trang
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
