package com.englishpro.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "speaking_turns")
public class SpeakingTurn {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    @JsonIgnore
    private SpeakingSession session;

    private int turnNumber;

    @Column(columnDefinition = "TEXT")
    private String userTranscript; // Lời học viên nói sau khi Whisper STT trích xuất

    @Column(columnDefinition = "TEXT")
    private String aiResponseText; // Câu đối đáp trả lời của AI

    @Column(columnDefinition = "TEXT")
    private String grammarCorrections; // Phân tích chỉ ra lỗi sai ngữ pháp

    @Column(columnDefinition = "TEXT")
    private String betterPhrasing; // Gợi ý cách nói hay hơn

    private double turnPronunciationScore = 80.0;
    private LocalDateTime createdAt = LocalDateTime.now();

    public SpeakingTurn() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public SpeakingSession getSession() { return session; }
    public void setSession(SpeakingSession session) { this.session = session; }
    public int getTurnNumber() { return turnNumber; }
    public void setTurnNumber(int turnNumber) { this.turnNumber = turnNumber; }
    public String getUserTranscript() { return userTranscript; }
    public void setUserTranscript(String userTranscript) { this.userTranscript = userTranscript; }
    public String getAiResponseText() { return aiResponseText; }
    public void setAiResponseText(String aiResponseText) { this.aiResponseText = aiResponseText; }
    public String getGrammarCorrections() { return grammarCorrections; }
    public void setGrammarCorrections(String grammarCorrections) { this.grammarCorrections = grammarCorrections; }
    public String getBetterPhrasing() { return betterPhrasing; }
    public void setBetterPhrasing(String betterPhrasing) { this.betterPhrasing = betterPhrasing; }
    public double getTurnPronunciationScore() { return turnPronunciationScore; }
    public void setTurnPronunciationScore(double turnPronunciationScore) { this.turnPronunciationScore = turnPronunciationScore; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
