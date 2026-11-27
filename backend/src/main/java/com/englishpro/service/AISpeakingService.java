package com.englishpro.service;

import com.englishpro.dto.SpeakingTurnRequest;
import com.englishpro.dto.SpeakingTurnResponse;
import com.englishpro.entity.SpeakingSession;
import com.englishpro.entity.SpeakingTurn;
import com.englishpro.entity.User;
import com.englishpro.repository.SpeakingSessionRepository;
import com.englishpro.repository.SpeakingTurnRepository;
import com.englishpro.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AISpeakingService {

    @Autowired
    private SpeakingSessionRepository sessionRepository;

    @Autowired
    private SpeakingTurnRepository turnRepository;

    @Autowired
    private UserRepository userRepository;

    public SpeakingSession startSession(Long userId, String topic, String persona) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Người dùng không tồn tại"));

        SpeakingSession session = new SpeakingSession();
        session.setUser(user);
        session.setTopic(topic != null ? topic : "Daily Conversation");
        session.setPersona(persona != null ? persona : "IELTS Examiner");
        session.setStatus("Đang diễn ra");
        session.setStartTime(LocalDateTime.now());

        return sessionRepository.save(session);
    }

    public SpeakingTurnResponse processTurn(SpeakingTurnRequest request) {
        SpeakingSession session = sessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new RuntimeException("Phiên luyện nói không tồn tại"));

        List<SpeakingTurn> existingTurns = turnRepository.findBySessionIdOrderByTurnNumberAsc(session.getId());
        int turnNumber = existingTurns.size() + 1;

        String transcript = request.getUserTranscript() != null ? request.getUserTranscript().trim() : "";
        if (transcript.isEmpty()) {
            transcript = "Hello, I am ready to practice speaking with you.";
        }

        // Intelligent language analysis
        String grammarFeedback = analyzeGrammar(transcript);
        String betterAlternative = suggestBetterAlternative(transcript);
        String aiReply = generateAIResponse(transcript, session.getPersona(), session.getTopic(), turnNumber);
        double pronunciationScore = calculatePronunciationScore(transcript);
        double bandEstimate = Math.min(9.0, Math.max(5.0, 5.0 + (pronunciationScore / 25.0)));

        SpeakingTurn turn = new SpeakingTurn();
        turn.setSession(session);
        turn.setTurnNumber(turnNumber);
        turn.setUserTranscript(transcript);
        turn.setAiResponseText(aiReply);
        turn.setGrammarCorrections(grammarFeedback);
        turn.setBetterPhrasing(betterAlternative);
        turn.setTurnPronunciationScore(pronunciationScore);

        turnRepository.save(turn);

        // Update session average
        double avgPronun = (session.getPronunciationScore() * (turnNumber - 1) + pronunciationScore) / turnNumber;
        session.setPronunciationScore(Math.round(avgPronun * 10.0) / 10.0);
        session.setOverallBand(Math.round(bandEstimate * 10.0) / 10.0);
        sessionRepository.save(session);

        return new SpeakingTurnResponse(
                turnNumber,
                transcript,
                aiReply,
                grammarFeedback,
                betterAlternative,
                pronunciationScore,
                bandEstimate
        );
    }

    public SpeakingSession endSession(Long sessionId) {
        SpeakingSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Phiên luyện nói không tồn tại"));

        session.setStatus("Đang hoàn thành");
        session.setEndTime(LocalDateTime.now());
        session.setOverallFeedback("Bạn đã hoàn thành phiên luyện nói xuất sắc! Điểm phát âm trung bình đạt " +
                session.getPronunciationScore() + "/100. Hãy tiếp tục duy trì tốc độ nói và mở rộng vốn từ vựng nối câu (linking words) để tăng band điểm.");

        return sessionRepository.save(session);
    }

    private String analyzeGrammar(String text) {
        String lower = text.toLowerCase();
        if (lower.contains("i is") || lower.contains("he are") || lower.contains("they is")) {
            return "Lỗi chia động từ 'to be' chưa phù hợp với chủ ngữ (Subject-Verb agreement).";
        } else if (lower.contains("she go") || lower.contains("he want") || lower.contains("it make")) {
            return "Thiếu 's/es' khi chia động từ ở thì hiện tại đơn với ngôi thứ 3 số ít.";
        } else if (lower.contains("more better") || lower.contains("more easier")) {
            return "Tránh dùng 'more' kết hợp với tính từ ngắn có đuôi '-er'.";
        } else if (text.split("\\s+").length < 4) {
            return "Câu hơi ngắn. Bạn nên triển khai thêm ý bằng cách thêm trạng từ chỉ thời gian hoặc lý do (Because, Although).";
        }
        return "Ngữ pháp rất chuẩn xác và cấu trúc câu tự nhiên!";
    }

    private String suggestBetterAlternative(String text) {
        String lower = text.toLowerCase();
        if (lower.contains("i think")) {
            return text.replaceFirst("(?i)i think", "From my perspective") + " (giúp tăng tính học thuật)";
        } else if (lower.contains("very good")) {
            return text.replaceFirst("(?i)very good", "exceptional") + " (dùng từ vựng nâng cao)";
        } else if (lower.contains("i like")) {
            return text.replaceFirst("(?i)i like", "I am particularly passionate about") + " (cách diễn đạt tự nhiên hơn)";
        }
        return "You expressed this naturally: \"" + text + "\"";
    }

    private String generateAIResponse(String userText, String persona, String topic, int turn) {
        if ("IELTS Examiner".equalsIgnoreCase(persona)) {
            if (turn == 1) {
                return "That's an interesting point. Let's delve deeper into " + topic + ". Can you elaborate on how this has impacted your daily life recently?";
            } else if (turn == 2) {
                return "I see. Moving on to part two, why do you believe many people find this challenging, and what solutions would you propose?";
            } else {
                return "Thank you for sharing your perspective. That concludes this section. Your fluency and vocabulary usage were quite impressive!";
            }
        } else if ("Job Interviewer".equalsIgnoreCase(persona)) {
            return "Thank you for that response. Could you provide a concrete example from your past experience where you applied that skill successfully?";
        } else {
            return "That sounds awesome! I completely agree with your thoughts. What other hobbies or activities do you enjoy during your free time?";
        }
    }

    private double calculatePronunciationScore(String transcript) {
        int wordCount = transcript.split("\\s+").length;
        if (wordCount <= 3) return 70.0;
        if (wordCount <= 7) return 82.0;
        if (wordCount <= 15) return 88.0;
        return 92.5;
    }
}
