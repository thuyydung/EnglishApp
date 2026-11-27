package com.englishpro.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "flashcard_decks")
public class FlashcardDeck {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user; // null if system deck

    private String deckType = "HeThongChung"; // HeThongChung, CaNhan
    private String status = "Công bố"; // Công bố, Nháp
    private String color = "#2563eb"; // Blue theme color

    private LocalDateTime createdAt = LocalDateTime.now();

    public FlashcardDeck() {}

    public FlashcardDeck(String title, String description, User user, String deckType) {
        this.title = title;
        this.description = description;
        this.user = user;
        this.deckType = deckType;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getDeckType() { return deckType; }
    public void setDeckType(String deckType) { this.deckType = deckType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
