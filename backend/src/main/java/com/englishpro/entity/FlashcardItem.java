package com.englishpro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "flashcard_items")
public class FlashcardItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "deck_id", nullable = false)
    private FlashcardDeck deck;

    @Column(nullable = false)
    private String frontText; // Từ vựng / Thuật ngữ

    @Column(columnDefinition = "TEXT", nullable = false)
    private String backText; // Nghĩa tiếng Việt, ví dụ

    private String phonetic;
    private String hint;
    private int sortOrder = 1;

    private LocalDateTime createdAt = LocalDateTime.now();

    public FlashcardItem() {}

    public FlashcardItem(FlashcardDeck deck, String frontText, String backText, String phonetic, String hint, int sortOrder) {
        this.deck = deck;
        this.frontText = frontText;
        this.backText = backText;
        this.phonetic = phonetic;
        this.hint = hint;
        this.sortOrder = sortOrder;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public FlashcardDeck getDeck() { return deck; }
    public void setDeck(FlashcardDeck deck) { this.deck = deck; }
    public String getFrontText() { return frontText; }
    public void setFrontText(String frontText) { this.frontText = frontText; }
    public String getBackText() { return backText; }
    public void setBackText(String backText) { this.backText = backText; }
    public String getPhonetic() { return phonetic; }
    public void setPhonetic(String phonetic) { this.phonetic = phonetic; }
    public String getHint() { return hint; }
    public void setHint(String hint) { this.hint = hint; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
