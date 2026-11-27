package com.englishpro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "flashcard_progress")
public class FlashcardProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "card_id", nullable = false)
    private FlashcardItem card;

    private int boxLevel = 1; // 1 to 5 (Leitner Box)
    private int correctCount = 0;
    private int incorrectCount = 0;

    private LocalDateTime lastReviewedAt = LocalDateTime.now();
    private LocalDateTime nextReviewAt = LocalDateTime.now();
    private String status = "CanOnTapNgay"; // CanOnTapNgay, DangNho, ThanhThao

    public FlashcardProgress() {}

    public FlashcardProgress(User user, FlashcardItem card) {
        this.user = user;
        this.card = card;
        this.boxLevel = 1;
        this.nextReviewAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public FlashcardItem getCard() { return card; }
    public void setCard(FlashcardItem card) { this.card = card; }
    public int getBoxLevel() { return boxLevel; }
    public void setBoxLevel(int boxLevel) { this.boxLevel = boxLevel; }
    public int getCorrectCount() { return correctCount; }
    public void setCorrectCount(int correctCount) { this.correctCount = correctCount; }
    public int getIncorrectCount() { return incorrectCount; }
    public void setIncorrectCount(int incorrectCount) { this.incorrectCount = incorrectCount; }
    public LocalDateTime getLastReviewedAt() { return lastReviewedAt; }
    public void setLastReviewedAt(LocalDateTime lastReviewedAt) { this.lastReviewedAt = lastReviewedAt; }
    public LocalDateTime getNextReviewAt() { return nextReviewAt; }
    public void setNextReviewAt(LocalDateTime nextReviewAt) { this.nextReviewAt = nextReviewAt; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
