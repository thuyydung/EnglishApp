import React from 'react';
import { 
  LayoutDashboard, 
  BookMarked, 
  GraduationCap, 
  Layers, 
  FileCheck2, 
  MessageSquare, 
  Mic 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'vocab', label: 'Học Từ vựng (Theo chủ đề)', icon: BookMarked },
    { id: 'grammar', label: 'Học Ngữ pháp (Chuyên đề)', icon: GraduationCap },
    { id: 'flashcard', label: 'Flashcard SRS (Bộ thẻ)', icon: Layers },
    { id: 'exams', label: 'Luyện Đề thi', icon: FileCheck2 },
    { id: 'chat', label: 'Chat Cộng đồng', icon: MessageSquare },
    { id: 'speaking', label: 'Luyện nói AI 🎙️', icon: Mic, highlight: true },
  ];

  return (
    <aside className="w-64 lg:w-72 bg-white border-r border-blue-100 flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)] p-4 lg:p-5 shadow-xs">
      <div className="space-y-1.5">
        <div className="px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Chương trình học
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-2xl font-medium text-sm transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-bold'
                  : item.highlight
                  ? 'text-blue-700 bg-blue-50 hover:bg-blue-100 font-bold border border-blue-200'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/70 font-semibold'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : item.highlight ? 'text-blue-600' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Banner AI Companion */}
      <div className="p-4 rounded-3xl bg-gradient-to-br from-blue-50 via-blue-50/80 to-blue-100/70 border border-blue-200 text-center">
        <div className="w-11 h-11 mx-auto mb-2 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
          <Mic className="w-5 h-5 animate-pulse" />
        </div>
        <h4 className="text-xs font-bold text-blue-900">AI Speaking Partner</h4>
        <p className="text-[11px] text-blue-700/80 mt-1 leading-snug">Luyện phát âm &amp; phản xạ tiếng Anh 24/7 cùng AI</p>
        <button
          onClick={() => setActiveTab('speaking')}
          className="mt-3 w-full py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-all"
        >
          Bắt đầu ngay
        </button>
      </div>
    </aside>
  );
};
