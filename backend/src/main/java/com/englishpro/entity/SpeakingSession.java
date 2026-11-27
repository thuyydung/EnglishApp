package com.englishpro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "speaking_sessions")
public class SpeakingSession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String topic = "Daily Conversation";
    private String persona = "IELTS Examiner"; // IELTS Examiner, Friendly Partner, Job Interviewer
    
    private double pronunciationScore = 0.0; // 0 - 100
    private double grammarScore = 0.0; // 0 - 100
    private double vocabularyScore = 0.0; // 0 - 100
    private double overallBand = 6.0; // IELTS Band (0.0 - 9.0)

    @Column(columnDefinition = "TEXT")
    private String overallFeedback;

    private String status = "Đang diễn ra"; // Đang diễn ra, Đã hoàn thành

    private LocalDateTime startTime = LocalDateTime.now();
    private LocalDateTime endTime;

    @OneToMany(mappedBy = "session", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<SpeakingTurn> turns = new ArrayList<>();

    public SpeakingSession() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    public String getPersona() { return persona; }
    public void setPersona(String persona) { this.persona = persona; }
    public double getPronunciationScore() { return pronunciationScore; }
    public void setPronunciationScore(double pronunciationScore) { this.pronunciationScore = pronunciationScore; }
    public double getGrammarScore() { return grammarScore; }
    public void setGrammarScore(double grammarScore) { this.grammarScore = grammarScore; }
    public double getVocabularyScore() { return vocabularyScore; }
    public void setVocabularyScore(double vocabularyScore) { this.vocabularyScore = vocabularyScore; }
    public double getOverallBand() { return overallBand; }
    public void setOverallBand(double overallBand) { this.overallBand = overallBand; }
    public String getOverallFeedback() { return overallFeedback; }
    public void setOverallFeedback(String overallFeedback) { this.overallFeedback = overallFeedback; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public List<SpeakingTurn> getTurns() { return turns; }
    public void setTurns(List<SpeakingTurn> turns) { this.turns = turns; }
}
