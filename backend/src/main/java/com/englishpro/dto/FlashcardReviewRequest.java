package com.englishpro.dto;

public class FlashcardReviewRequest {
    private Long userId;
    private Long cardId;
    private String rating; // AGAIN, HARD, GOOD, EASY

    public FlashcardReviewRequest() {}

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getCardId() { return cardId; }
    public void setCardId(Long cardId) { this.cardId = cardId; }
    public String getRating() { return rating; }
    public void setRating(String rating) { this.rating = rating; }
}
