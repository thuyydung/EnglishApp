-- ========================================================
-- DATABASE SETUP SCRIPT FOR APPLUYENTHITIENGANH
-- TARGET: MySQL 8.x
-- DATABASE NAME: appluyenthi_db
-- ========================================================

CREATE DATABASE IF NOT EXISTS appluyenthi_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE appluyenthi_db;

-- 1. Bảng Người dùng
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'ROLE_USER',
    current_level VARCHAR(50) DEFAULT 'Intermediate',
    study_target VARCHAR(50) DEFAULT 'TOEIC',
    status VARCHAR(50) DEFAULT 'HoatDong',
    streak_days INT DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Bảng Chủ đề
CREATE TABLE IF NOT EXISTS topics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50),
    description TEXT,
    icon VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Bảng Từ vựng
CREATE TABLE IF NOT EXISTS vocabularies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    topic_id BIGINT,
    word VARCHAR(255) NOT NULL,
    part_of_speech VARCHAR(50),
    phonetic VARCHAR(100),
    meaning TEXT,
    example_sentence TEXT,
    example_meaning TEXT,
    audio_url VARCHAR(500),
    cefr_level VARCHAR(10) DEFAULT 'B1',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE SET NULL
);

-- 4. Bảng Bài học ngữ pháp
CREATE TABLE IF NOT EXISTS grammar_lessons (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    level VARCHAR(50) DEFAULT 'Intermediate',
    summary TEXT,
    content LONGTEXT,
    formula TEXT,
    practice_quiz_json TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 5. Bảng Bộ thẻ Flashcard
CREATE TABLE IF NOT EXISTS flashcard_decks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    user_id BIGINT,
    deck_type VARCHAR(50) DEFAULT 'HeThongChung',
    status VARCHAR(50) DEFAULT 'Công bố',
    color VARCHAR(50) DEFAULT '#2563eb',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 6. Bảng Thẻ Flashcard
CREATE TABLE IF NOT EXISTS flashcard_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    deck_id BIGINT NOT NULL,
    front_text VARCHAR(255) NOT NULL,
    back_text TEXT NOT NULL,
    phonetic VARCHAR(100),
    hint VARCHAR(255),
    sort_order INT DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (deck_id) REFERENCES flashcard_decks(id) ON DELETE CASCADE
);

-- 7. Bảng Lịch sử học Flashcard (Spaced Repetition)
CREATE TABLE IF NOT EXISTS flashcard_progress (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    card_id BIGINT NOT NULL,
    box_level INT DEFAULT 1,
    correct_count INT DEFAULT 0,
    incorrect_count INT DEFAULT 0,
    last_reviewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    next_review_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) DEFAULT 'CanOnTapNgay',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (card_id) REFERENCES flashcard_items(id) ON DELETE CASCADE
);

-- 8. Bảng Đề thi
CREATE TABLE IF NOT EXISTS exams (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    exam_type VARCHAR(50) DEFAULT 'TOEIC',
    duration_minutes INT DEFAULT 60,
    max_score DOUBLE DEFAULT 100.0,
    status VARCHAR(50) DEFAULT 'Công bố',
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 9. Bảng Câu hỏi
CREATE TABLE IF NOT EXISTS questions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    exam_id BIGINT NOT NULL,
    question_number INT DEFAULT 1,
    passage TEXT,
    audio_url VARCHAR(500),
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT,
    correct_answer VARCHAR(10) NOT NULL,
    explanation TEXT,
    score DOUBLE DEFAULT 1.0,
    FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);

-- 10. Bảng Lượt làm bài thi
CREATE TABLE IF NOT EXISTS exam_attempts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    exam_id BIGINT NOT NULL,
    start_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    submit_time DATETIME,
    duration_seconds INT DEFAULT 0,
    total_questions INT DEFAULT 0,
    correct_answers INT DEFAULT 0,
    score DOUBLE DEFAULT 0.0,
    status VARCHAR(50) DEFAULT 'Đang làm',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);

-- 11. Bảng Chi tiết bài làm thi
CREATE TABLE IF NOT EXISTS exam_answer_details (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    attempt_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    selected_answer VARCHAR(10),
    is_correct BOOLEAN DEFAULT FALSE,
    earned_score DOUBLE DEFAULT 0.0,
    FOREIGN KEY (attempt_id) REFERENCES exam_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 12. Bảng Phòng chat
CREATE TABLE IF NOT EXISTS chat_rooms (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    topic VARCHAR(100) DEFAULT 'General',
    max_members INT DEFAULT 100,
    status VARCHAR(50) DEFAULT 'Mở',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 13. Bảng Tin nhắn chat
CREATE TABLE IF NOT EXISTS chat_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Đã gửi',
    sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES chat_rooms(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 14. Bảng Phiên luyện nói AI
CREATE TABLE IF NOT EXISTS speaking_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    topic VARCHAR(100) DEFAULT 'Daily Conversation',
    persona VARCHAR(100) DEFAULT 'IELTS Examiner',
    pronunciation_score DOUBLE DEFAULT 0.0,
    grammar_score DOUBLE DEFAULT 0.0,
    vocabulary_score DOUBLE DEFAULT 0.0,
    overall_band DOUBLE DEFAULT 6.0,
    overall_feedback TEXT,
    status VARCHAR(50) DEFAULT 'Đang diễn ra',
    start_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    end_time DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 15. Bảng Lượt đối đáp AI
CREATE TABLE IF NOT EXISTS speaking_turns (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id BIGINT NOT NULL,
    turn_number INT DEFAULT 1,
    user_transcript TEXT,
    ai_response_text TEXT,
    grammar_corrections TEXT,
    better_phrasing TEXT,
    turn_pronunciation_score DOUBLE DEFAULT 80.0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES speaking_sessions(id) ON DELETE CASCADE
);
