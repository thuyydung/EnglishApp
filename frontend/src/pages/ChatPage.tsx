import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Users, Hash, Trash2, Sparkles, CheckCheck } from 'lucide-react';
import { ChatRoom, ChatMessage, User } from '../types';
import { chatService } from '../services/api';

interface ChatPageProps {
  user: User | null;
}

export const ChatPage: React.FC<ChatPageProps> = ({ user }) => {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadRooms();
  }, []);

  useEffect(() => {
    if (selectedRoom) {
      loadMessages(selectedRoom.id);
    }
  }, [selectedRoom]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const loadRooms = async () => {
    const list = await chatService.getRooms();
    setRooms(list);
    if (list.length > 0) {
      setSelectedRoom(list[0]);
    }
  };

  const loadMessages = async (roomId: number) => {
    const msgs = await chatService.getMessages(roomId);
    setMessages(msgs);
  };

  // Helper to generate context-rich responses from community members
  const generatePeerResponse = (userText: string, room: ChatRoom) => {
    const lower = userText.toLowerCase();

    if (room.id === 1) {
      // IELTS Room
      if (lower.includes('speaking') || lower.includes('nói') || lower.includes('phát âm')) {
        return {
          sender: 'Sarah Miller 🇺🇸 (Chicago ESL)',
          content: 'For IELTS Speaking, try recording yourself for 2 minutes! Notice your filler sounds like "uhm/uh" and replace them with pausing naturally. That will immediately boost your Fluency & Coherence score!'
        };
      }
      if (lower.includes('writing') || lower.includes('task 2') || lower.includes('viết')) {
        return {
          sender: 'Alex Trần (IELTS 8.5)',
          content: 'In Writing Task 2, avoid memorized templates. Instead, ensure your topic sentences directly answer the question prompt and back them up with specific real-world examples.'
        };
      }
      return {
        sender: 'Alex Trần (IELTS 8.5)',
        content: `Great point! When practicing for IELTS, always aim to use idiomatic vocabulary and less common lexical items naturally in context. Keep up the high energy!`
      };
    }

    if (room.id === 2) {
      // TOEIC Room
      if (lower.includes('ngữ pháp') || lower.includes('grammar') || lower.includes('part 5')) {
        return {
          sender: 'David Johnson 🇬🇧',
          content: 'For TOEIC Part 5, always determine the part of speech required first before translating word-for-word. It saves you at least 15 seconds per question!'
        };
      }
      if (lower.includes('nghe') || lower.includes('listening') || lower.includes('part 1') || lower.includes('part 2')) {
        return {
          sender: 'Hoàng Nam (TOEIC 910)',
          content: 'Mẹo Part 2 TOEIC: Tránh chọn đáp án có từ phát âm giống hệt (same-sounding words) trong câu hỏi vì 85% đó là bẫy của đề thi!'
        };
      }
      return {
        sender: 'David Johnson 🇬🇧',
        content: `Thanks for sharing! Consistent daily practice with 10-15 reading questions is the fastest way to break past the 750+ TOEIC plateau.`
      };
    }

    if (room.id === 4) {
      // Grammar Room
      return {
        sender: 'Cô Thảo English',
        content: `Chào em! Câu hỏi rất hay. Khi làm các dạng bài ngữ pháp này, em hãy luôn chú ý đến thì của câu và sự hòa hợp giữa chủ ngữ - động từ (Subject-Verb Agreement) nhé!`
      };
    }

    // General English Room
    if (lower.includes('hi') || lower.includes('hello') || lower.includes('chào')) {
      return {
        sender: 'Elena Rostova 🇪🇺',
        content: 'Hi there! Nice to meet you in the study room! How long have you been learning English on English Pro?'
      };
    }

    return {
      sender: 'Sarah Miller 🇺🇸 (Chicago ESL)',
      content: `That's wonderful! Your sentence was well expressed. Practicing daily in this chat room is a fantastic way to develop natural communicative reflexes!`
    };
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedRoom) return;

    const userText = inputText.trim();
    setInputText('');

    const userName = user?.fullName || 'Bạn (Người học)';
    const newMsg = await chatService.sendMessage(selectedRoom.id, user?.id || 1, userText, userName);
    setMessages((prev) => [...prev, newMsg]);

    // Choose responder
    const peerReply = generatePeerResponse(userText, selectedRoom);
    setIsTyping(`${peerReply.sender} đang soạn tin nhắn trả lời...`);

    // Simulate natural human peer delay (1.2s)
    setTimeout(async () => {
      const botMsg = await chatService.sendMessage(
        selectedRoom.id,
        999,
        peerReply.content,
        peerReply.sender
      );
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(null);
    }, 1300);
  };

  const handleClearHistory = async () => {
    if (!selectedRoom) return;
    if (window.confirm(`Bạn có chắc muốn làm mới lịch sử chat của phòng "${selectedRoom.name}"?`)) {
      await chatService.clearMessages(selectedRoom.id);
      loadMessages(selectedRoom.id);
    }
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] bg-white rounded-3xl border border-blue-100 shadow-sm flex flex-col md:flex-row overflow-hidden w-full">
      {/* Sidebar: Rooms List */}
      <div className="w-full md:w-80 lg:w-96 border-b md:border-b-0 md:border-r border-blue-100 flex flex-col shrink-0 bg-slate-50/50">
        <div className="p-5 border-b border-blue-100 bg-white">
          <h3 className="font-black text-slate-900 text-lg flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <span>Phòng Chat Cộng Đồng</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Giao lưu, thảo luận và nhận phản hồi tức thì từ cộng đồng
          </p>
        </div>

        <div className="p-3 space-y-2 overflow-y-auto flex-1">
          {rooms.map((room) => {
            const isSelected = selectedRoom?.id === room.id;
            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className={`w-full p-4 rounded-2xl text-left transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.01]'
                    : 'bg-white hover:bg-blue-50/80 border border-slate-200/80 text-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Hash className={`w-4 h-4 ${isSelected ? 'text-blue-200' : 'text-blue-600'}`} />
                  <span className="font-extrabold text-sm lg:text-base truncate">{room.name}</span>
                </div>
                <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                  {room.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-white">
        {selectedRoom ? (
          <>
            {/* Room Header */}
            <div className="p-4 lg:px-6 border-b border-blue-100 bg-blue-50/40 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-base shadow-xs">
                  #
                </div>
                <div>
                  <h4 className="font-black text-base lg:text-lg text-slate-900">{selectedRoom.name}</h4>
                  <p className="text-xs text-slate-500">{selectedRoom.description}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-1.5 text-xs text-emerald-700 font-bold bg-emerald-100/70 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Đang hoạt động</span>
                </div>

                <button
                  onClick={handleClearHistory}
                  title="Làm mới lịch sử chat của phòng này"
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-5 lg:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
              {messages.map((msg) => {
                const isMe = msg.userId === user?.id || msg.senderName.includes('Bạn');
                const isInstructor = msg.senderName.includes('Cô') || msg.senderName.includes('Mentor');
                const isNativeSpeaker = msg.senderName.includes('🇺🇸') || msg.senderName.includes('🇬🇧');

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center space-x-2 mb-1 px-1">
                      <span className={`text-xs font-bold ${
                        isMe 
                          ? 'text-blue-700' 
                          : isInstructor 
                            ? 'text-purple-700 font-black' 
                            : isNativeSpeaker
                              ? 'text-indigo-700 font-extrabold'
                              : 'text-slate-700'
                      }`}>
                        {msg.senderName}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <div
                      className={`max-w-xl lg:max-w-2xl px-5 py-3.5 rounded-3xl text-sm lg:text-base leading-relaxed shadow-xs ${
                        isMe
                          ? 'bg-blue-600 text-white rounded-br-xs'
                          : isInstructor
                            ? 'bg-purple-50 text-purple-950 border border-purple-200/80 rounded-bl-xs'
                            : 'bg-white text-slate-900 border border-slate-200/90 rounded-bl-xs'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center space-x-2 text-xs font-semibold text-blue-600 bg-blue-50/80 border border-blue-100 px-4 py-2 rounded-2xl w-fit animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-spin" />
                  <span>{isTyping}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-blue-100 bg-white flex items-center space-x-3 shrink-0">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Nhắn tin trong #${selectedRoom.name}...`}
                className="flex-1 px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm lg:text-base focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder:text-slate-400"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-2xl font-bold text-sm lg:text-base flex items-center space-x-2 shadow-md shadow-blue-500/25 transition-all shrink-0 cursor-pointer"
              >
                <span>Gửi</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
            Chọn một phòng chat để bắt đầu thảo luận
          </div>
        )}
      </div>
    </div>
  );
};
