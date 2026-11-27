import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Award, 
  Play, 
  RotateCcw,
  Bot
} from 'lucide-react';
import { SpeakingTurn, SpeakingSession, User } from '../types';
import { aiSpeakingService } from '../services/api';
import { speakEnglish } from '../services/speech';

interface AISpeakingPageProps {
  user: User | null;
}

export const AISpeakingPage: React.FC<AISpeakingPageProps> = ({ user }) => {
  const [topic, setTopic] = useState<string>('Daily Conversation');
  const [persona, setPersona] = useState<string>('IELTS Examiner');
  const [session, setSession] = useState<SpeakingSession | null>(null);
  const [turns, setTurns] = useState<SpeakingTurn[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);
  const turnsEndRef = useRef<HTMLDivElement>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    turnsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, isAnalyzing]);

  const handleStartSession = async () => {
    const newSession = await aiSpeakingService.startSession(user?.id || 1, topic, persona);
    setSession(newSession);
    setTurns([]);

    // Welcome greeting from AI
    const greetings: Record<string, string> = {
      'IELTS Examiner': "Hello, welcome to your IELTS Speaking test simulation. Let's begin Part 1. Could you tell me a little bit about yourself and where you live?",
      'Friendly Partner': "Hey there! Great to meet you. I'm super excited to chat in English with you today! What topic are you interested in discussing?",
      'Job Interviewer': "Good day. Thank you for attending this interview. To start off, could you briefly introduce your background and experience?",
    };

    const initialGreeting = greetings[persona] || "Hello! Let's practice speaking English together. What would you like to share?";
    
    // Play greeting
    speakEnglish(initialGreeting);

    setTurns([
      {
        turnNumber: 0,
        userTranscript: '',
        aiResponseText: initialGreeting,
        grammarCorrections: 'Sẵn sàng ghi âm câu trả lời của bạn.',
        betterPhrasing: 'Hãy nói tự nhiên và phát âm rõ từng âm tiết.',
        pronunciationScore: 100,
        currentBandScore: 6.5,
      }
    ]);
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert('Trình duyệt của bạn chưa hỗ trợ Web Speech API. Bạn có thể gõ nội dung bên dưới để AI phân tích!');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setTranscript('');
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.warn('Recognition already started', err);
      }
    }
  };

  const handleSendTurn = async () => {
    if (!session || !transcript.trim()) return;

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }

    const currentText = transcript;
    setTranscript('');
    setIsAnalyzing(true);

    const turnResponse = await aiSpeakingService.processTurn(session.id, currentText, topic, persona);
    setTurns((prev) => [...prev, turnResponse]);
    setIsAnalyzing(false);

    // Speak AI's response aloud
    speakEnglish(turnResponse.aiResponseText);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center space-x-2">
            <span>Phòng Luyện Nói Tương Tác Cùng AI Tutor</span>
            <span className="px-2.5 py-0.5 text-xs bg-blue-100 text-blue-700 font-extrabold rounded-full">AI-Native</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Nhận diện giọng nói tức thì, chấm điểm phát âm &amp; ngữ pháp, kèm gợi ý diễn đạt chuẩn người bản xứ
          </p>
        </div>
      </div>

      {!session ? (
        /* Setup Room Form */
        <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-blue-200 shadow-lg text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Bot className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">Thiết Lập Phiên Luyện Nói</h3>
            <p className="text-xs text-slate-500 mt-1">Chọn chủ đề và vai trò trợ lý AI bạn muốn nhập vai đối đáp</p>
          </div>

          <div className="space-y-4 text-left">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">Chủ đề thảo luận:</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500"
              >
                <option value="Daily Conversation">Daily Conversation (Giao tiếp thường nhật)</option>
                <option value="IELTS Speaking Part 1 & 2">IELTS Speaking Part 1 & 2 (Luyện thi IELTS)</option>
                <option value="Job Interview Simulation">Job Interview Simulation (Phỏng vấn xin việc)</option>
                <option value="Travel & Cultures">Travel & Cultures (Du lịch & Văn hóa)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">Vai trò của AI (Persona):</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'IELTS Examiner', label: 'Giám khảo IELTS', desc: 'Chặt chẽ, chấm band điểm' },
                  { id: 'Friendly Partner', label: 'Bạn bè bản xứ', desc: 'Tự nhiên, thân thiện' },
                  { id: 'Job Interviewer', label: 'Nhà tuyển dụng', desc: 'Chuyên nghiệp, tình huống' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPersona(p.id)}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      persona === p.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/15'
                        : 'bg-white hover:bg-blue-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs">{p.label}</div>
                    <div className={`text-[10px] mt-0.5 ${persona === p.id ? 'text-blue-100' : 'text-slate-400'}`}>{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleStartSession}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Bắt đầu phiên trò chuyện</span>
          </button>
        </div>
      ) : (
        /* Active Speaking Room */
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {/* Left Area: Chat & Analysis Feed (3 cols on xl) */}
          <div className="lg:col-span-2 xl:col-span-3 space-y-4">
            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6 lg:p-8 flex flex-col h-[560px] lg:h-[620px]">
              {/* Room Top Bar */}
              <div className="flex items-center justify-between border-b border-blue-100 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs font-bold text-slate-800">Chủ đề: {session.topic}</span>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  {session.persona}
                </span>
              </div>

              {/* Turns Stream */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {turns.map((turn, idx) => (
                  <div key={idx} className="space-y-3">
                    {/* User speech */}
                    {turn.userTranscript && (
                      <div className="flex justify-end">
                        <div className="bg-blue-600 text-white p-4 rounded-2xl rounded-tr-xs max-w-lg text-sm shadow-md shadow-blue-500/10">
                          <div className="text-[10px] font-semibold text-blue-200 uppercase mb-1">Bạn đã nói:</div>
                          <div>"{turn.userTranscript}"</div>
                        </div>
                      </div>
                    )}

                    {/* AI Speech Bubble */}
                    <div className="flex justify-start">
                      <div className="bg-slate-50 border border-blue-100 text-slate-800 p-4 rounded-2xl rounded-tl-xs max-w-xl text-sm shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-[11px] font-bold text-blue-700 flex items-center space-x-1">
                            <Bot className="w-3.5 h-3.5" />
                            <span>AI Tutor ({session.persona})</span>
                          </div>
                          <button
                            onClick={() => speakEnglish(turn.aiResponseText)}
                            className="text-xs text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Nghe lại</span>
                          </button>
                        </div>

                        <div className="font-medium text-slate-900 leading-relaxed">
                          {turn.aiResponseText}
                        </div>

                        {/* In-depth Grammar & Phrasing Corrections */}
                        {turn.turnNumber > 0 && (
                          <div className="pt-2 border-t border-slate-200/60 space-y-2 text-xs">
                            <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-800">
                              <span className="font-bold flex items-center space-x-1">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                <span>Phân tích ngữ pháp:</span>
                              </span>
                              <div className="mt-0.5">{turn.grammarCorrections}</div>
                            </div>

                            <div className="p-2.5 rounded-xl bg-blue-50/80 border border-blue-200 text-blue-900">
                              <span className="font-bold flex items-center space-x-1">
                                <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                <span>Gợi ý cách nói tự nhiên hơn:</span>
                              </span>
                              <div className="mt-0.5 italic">{turn.betterPhrasing}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {isAnalyzing && (
                  <div className="text-center py-2 text-xs text-blue-600 font-semibold animate-pulse">
                    AI đang lắng nghe và phân tích ngữ pháp...
                  </div>
                )}
                <div ref={turnsEndRef} />
              </div>

              {/* Bottom Microphone Control */}
              <div className="pt-4 border-t border-blue-100 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={toggleRecording}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold transition-all shrink-0 ${
                    isRecording
                      ? 'bg-rose-600 animate-pulse shadow-lg shadow-rose-600/30'
                      : 'bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20'
                  }`}
                  title={isRecording ? 'Bấm để dừng ghi âm' : 'Bấm để bắt đầu nói tiếng Anh'}
                >
                  {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>

                <input
                  type="text"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendTurn()}
                  placeholder={isRecording ? 'Đang lắng nghe giọng nói của bạn...' : 'Nói qua Micro hoặc gõ câu tiếng Anh tại đây...'}
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />

                <button
                  onClick={handleSendTurn}
                  disabled={!transcript.trim()}
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-bold rounded-2xl shadow-md transition-all shrink-0"
                >
                  Gửi AI
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Scoring & Analytics Widget (1 col) */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm space-y-4">
              <h4 className="font-bold text-sm text-slate-800 flex items-center space-x-2">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Bảng Đánh Giá Năng Lực Trực Tiếp</span>
              </h4>

              <div className="p-4 bg-gradient-to-tr from-blue-700 to-blue-500 rounded-2xl text-white text-center shadow-md">
                <div className="text-xs uppercase font-semibold text-blue-100">Ước tính Band điểm</div>
                <div className="text-3xl font-black mt-1">IELTS {turns.length > 1 ? turns[turns.length - 1].currentBandScore : '6.5'}</div>
                <div className="text-[11px] text-blue-100 mt-1">Dựa trên từ vựng &amp; độ mạch lạc</div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>Độ chuẩn phát âm (Pronunciation)</span>
                    <span className="text-blue-700 font-bold">{turns.length > 1 ? `${Math.round(turns[turns.length - 1].pronunciationScore)}%` : '85%'}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${turns.length > 1 ? turns[turns.length - 1].pronunciationScore : 85}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>Độ chính xác ngữ pháp (Grammar)</span>
                    <span className="text-emerald-700 font-bold">88%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>Độ đa dạng từ vựng (Vocabulary)</span>
                    <span className="text-indigo-700 font-bold">80%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSession(null)}
                className="w-full mt-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Kết thúc &amp; đổi chủ đề</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
