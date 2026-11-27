package com.englishpro.service;

import com.englishpro.dto.ChatMessageDto;
import com.englishpro.entity.ChatMessage;
import com.englishpro.entity.ChatRoom;
import com.englishpro.entity.User;
import com.englishpro.repository.ChatMessageRepository;
import com.englishpro.repository.ChatRoomRepository;
import com.englishpro.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatService {

    @Autowired
    private ChatRoomRepository roomRepository;

    @Autowired
    private ChatMessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    public List<ChatRoom> getActiveRooms() {
        return roomRepository.findByStatus("Mở");
    }

    public List<ChatMessageDto> getRecentMessages(Long roomId) {
        List<ChatMessage> list = messageRepository.findTop50ByRoomIdOrderBySentAtAsc(roomId);
        return list.stream().map(m -> new ChatMessageDto(
                m.getId(),
                m.getRoom().getId(),
                m.getUser().getId(),
                m.getUser().getFullName(),
                m.getContent(),
                m.getSentAt()
        )).collect(Collectors.toList());
    }

    public ChatMessageDto sendMessage(Long roomId, Long userId, String content) {
        ChatRoom room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Phòng chat không tồn tại"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Người dùng không tồn tại"));

        ChatMessage message = new ChatMessage(room, user, content);
        message = messageRepository.save(message);

        ChatMessageDto dto = new ChatMessageDto(
                message.getId(),
                room.getId(),
                user.getId(),
                user.getFullName(),
                message.getContent(),
                message.getSentAt()
        );

        // Broadcast to WebSocket subscribers on topic
        messagingTemplate.convertAndSend("/topic/room/" + roomId, dto);

        return dto;
    }
}
