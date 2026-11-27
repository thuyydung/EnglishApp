import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { VocabPage } from './pages/VocabPage';
import { GrammarPage } from './pages/GrammarPage';
import { FlashcardPage } from './pages/FlashcardPage';
import { ExamListPage } from './pages/ExamListPage';
import { ExamTakePage } from './pages/ExamTakePage';
import { ExamResultPage } from './pages/ExamResultPage';
import { ChatPage } from './pages/ChatPage';
import { AISpeakingPage } from './pages/AISpeakingPage';
import { LoginPage } from './pages/LoginPage';
import { User, ExamAttempt } from './types';

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Exam sub-states
  const [takingExamId, setTakingExamId] = useState<number | null>(null);
  const [examResult, setExamResult] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setActiveTab('dashboard');
    setTakingExamId(null);
    setExamResult(null);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col font-sans">
      {/* Top Navigation - Full Width */}
      <Navbar user={user} onLogout={handleLogout} activeTab={activeTab} />

      {/* Main App Container - Full Width Desktop */}
      <div className="flex-1 w-full flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setTakingExamId(null);
            setExamResult(null);
          }} 
        />

        {/* Dynamic Main Workspace - Expansive Desktop View */}
        <main className="flex-1 p-6 lg:p-8 xl:p-10 w-full overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardPage user={user} onNavigate={setActiveTab} />
          )}

          {activeTab === 'vocab' && <VocabPage />}

          {activeTab === 'grammar' && <GrammarPage />}

          {activeTab === 'flashcard' && <FlashcardPage />}

          {activeTab === 'exams' && (
            <>
              {examResult ? (
                <ExamResultPage 
                  attempt={examResult}
                  onRetake={() => {
                    setTakingExamId(examResult.exam.id);
                    setExamResult(null);
                  }}
                  onBackToList={() => {
                    setExamResult(null);
                    setTakingExamId(null);
                  }}
                />
              ) : takingExamId ? (
                <ExamTakePage
                  examId={takingExamId}
                  onFinish={(attempt) => {
                    setExamResult(attempt);
                    setTakingExamId(null);
                  }}
                  onCancel={() => setTakingExamId(null)}
                />
              ) : (
                <ExamListPage onStartExam={(id) => setTakingExamId(id)} />
              )}
            </>
          )}

          {activeTab === 'chat' && <ChatPage user={user} />}

          {activeTab === 'speaking' && <AISpeakingPage user={user} />}
        </main>
      </div>
    </div>
  );
};

export default App;
