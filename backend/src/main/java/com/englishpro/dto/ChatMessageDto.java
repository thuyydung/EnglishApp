package com.englishpro.dto;

import java.time.LocalDateTime;

public class ChatMessageDto {
    private Long id;
    private Long roomId;
    private Long userId;
    private String senderName;
    private String content;
    private LocalDateTime sentAt;

    public ChatMessageDto() {}

    public ChatMessageDto(Long id, Long roomId, Long userId, String senderName, String content, LocalDateTime sentAt) {
        this.id = id;
        this.roomId = roomId;
        this.userId = userId;
        this.senderName = senderName;
        this.content = content;
        this.sentAt = sentAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getRoomId() { return roomId; }
    public void setRoomId(Long roomId) { this.roomId = roomId; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getSenderName() { return senderName; }
    public void setSenderName(String senderName) { this.senderName = senderName; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public LocalDateTime getSentAt() { return sentAt; }
    public void setSentAt(LocalDateTime sentAt) { this.sentAt = sentAt; }
}
