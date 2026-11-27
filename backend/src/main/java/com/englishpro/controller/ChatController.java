package com.englishpro.controller;

import com.englishpro.dto.ChatMessageDto;
import com.englishpro.entity.ChatRoom;
import com.englishpro.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @GetMapping("/api/chat/rooms")
    public ResponseEntity<List<ChatRoom>> getRooms() {
        return ResponseEntity.ok(chatService.getActiveRooms());
    }

    @GetMapping("/api/chat/rooms/{roomId}/messages")
    public ResponseEntity<List<ChatMessageDto>> getMessages(@PathVariable Long roomId) {
        return ResponseEntity.ok(chatService.getRecentMessages(roomId));
    }

    @PostMapping("/api/chat/rooms/{roomId}/messages")
    public ResponseEntity<ChatMessageDto> postMessage(@PathVariable Long roomId, @RequestBody Map<String, Object> body) {
        Long userId = Long.valueOf(body.getOrDefault("userId", 1).toString());
        String content = (String) body.get("content");
        return ResponseEntity.ok(chatService.sendMessage(roomId, userId, content));
    }

    @MessageMapping("/chat.sendMessage")
    public void handleWsMessage(@Payload Map<String, Object> payload) {
        Long roomId = Long.valueOf(payload.get("roomId").toString());
        Long userId = Long.valueOf(payload.get("userId").toString());
        String content = (String) payload.get("content");
        chatService.sendMessage(roomId, userId, content);
    }
}
