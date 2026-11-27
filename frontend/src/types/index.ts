export interface User {
  id: number;
  fullName: string;
  email: string;
  role: string;
  currentLevel?: string;
  studyTarget?: string;
  streakDays?: number;
}

export interface AuthResponse {
  token: string;
  id: number;
  fullName: string;
  email: string;
  role: string;
  currentLevel: string;
  streakDays: number;
}

export interface Topic {
  id: number;
  name: string;
  code: string;
  description: string;
  icon: string;
}

export interface Vocabulary {
  id: number;
  word: string;
  partOfSpeech: string;
  phonetic: string;
  meaning: string;
  definition?: string;
  exampleSentence: string;
  exampleMeaning?: string;
  audioUrl?: string;
  cefrLevel: string;
  levelCategory?: string;
  topicId?: number;
  topicName?: string;
  topic?: Topic;
}

export interface GrammarLesson {
  id: number;
  title: string;
  level: string;
  summary: string;
  content: string;
  formula: string;
  practiceQuizJson: string;
}

export interface FlashcardDeck {
  id: number;
  title: string;
  description: string;
  deckType: string;
  status: string;
  color: string;
}

export interface FlashcardItem {
  id: number;
  frontText: string;
  backText: string;
  phonetic?: string;
  hint?: string;
  sortOrder: number;
}

export interface FlashcardProgress {
  id: number;
  card: FlashcardItem;
  boxLevel: number;
  correctCount: number;
  incorrectCount: number;
  status: string;
  nextReviewAt: string;
}

export interface Question {
  id: number;
  questionNumber: number;
  passage?: string;
  audioUrl?: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD?: string;
  correctAnswer?: string;
  explanation?: string;
  score: number;
}

export interface Exam {
  id: number;
  title: string;
  examType: string;
  durationMinutes: number;
  maxScore: number;
  status: string;
  description: string;
  questions?: Question[];
}

export interface ExamAnswerDetail {
  id: number;
  question: Question;
  selectedAnswer: string;
  isCorrect: boolean;
  earnedScore: number;
}

export interface ExamAttempt {
  id: number;
  exam: Exam;
  startTime: string;
  submitTime: string;
  durationSeconds: number;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  status: string;
  details?: ExamAnswerDetail[];
}

export interface ChatRoom {
  id: number;
  name: string;
  description: string;
  topic: string;
  maxMembers: number;
  status: string;
}

export interface ChatMessage {
  id: number;
  roomId: number;
  userId: number;
  senderName: string;
  content: string;
  sentAt: string;
}

export interface SpeakingTurn {
  turnNumber: number;
  userTranscript: string;
  aiResponseText: string;
  grammarCorrections: string;
  betterPhrasing: string;
  pronunciationScore: number;
  currentBandScore: number;
}

export interface SpeakingSession {
  id: number;
  topic: string;
  persona: string;
  pronunciationScore: number;
  overallBand: number;
  status: string;
}
