import React from 'react';
import { BookOpen, Bell, Flame, User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white border-b border-blue-100 sticky top-0 z-40 shadow-xs w-full">
      <div className="w-full px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-700 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-500/25">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-black bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent tracking-tight">
              EnglishPro
            </span>
            <span className="ml-2 px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-full">
              AI Tutor
            </span>
          </div>
        </div>

        {/* User Badges & Actions */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          {/* Streak Badge */}
          <div className="hidden sm:flex items-center space-x-1.5 px-3.5 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-amber-700 font-bold text-xs shadow-xs">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Chuỗi học: {user?.streakDays || 7} ngày</span>
          </div>

          {/* Level Badge */}
          <div className="hidden md:flex items-center px-3.5 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-blue-700 font-bold text-xs">
            <span>Trình độ: {user?.currentLevel || 'Intermediate'}</span>
          </div>

          {/* Notifications */}
          <button 
            title="Thông báo"
            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
            </div>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-slate-800 leading-tight">{user?.fullName || 'Học viên'}</div>
              <div className="text-[11px] text-slate-500 leading-tight">{user?.email || 'student@englishpro.vn'}</div>
            </div>
            <button
              onClick={onLogout}
              title="Đăng xuất"
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
