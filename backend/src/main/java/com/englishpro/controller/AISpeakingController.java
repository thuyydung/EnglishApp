package com.englishpro.controller;

import com.englishpro.dto.SpeakingTurnRequest;
import com.englishpro.dto.SpeakingTurnResponse;
import com.englishpro.entity.SpeakingSession;
import com.englishpro.service.AISpeakingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai-speaking")
@CrossOrigin(origins = "*")
public class AISpeakingController {

    @Autowired
    private AISpeakingService aiSpeakingService;

    @PostMapping("/start")
    public ResponseEntity<SpeakingSession> startSession(@RequestBody Map<String, Object> body) {
        Long userId = Long.valueOf(body.getOrDefault("userId", 1).toString());
        String topic = (String) body.getOrDefault("topic", "Daily Conversation");
        String persona = (String) body.getOrDefault("persona", "IELTS Examiner");
        return ResponseEntity.ok(aiSpeakingService.startSession(userId, topic, persona));
    }

    @PostMapping("/turn")
    public ResponseEntity<SpeakingTurnResponse> processTurn(@RequestBody SpeakingTurnRequest request) {
        return ResponseEntity.ok(aiSpeakingService.processTurn(request));
    }

    @PostMapping("/end")
    public ResponseEntity<SpeakingSession> endSession(@RequestBody Map<String, Object> body) {
        Long sessionId = Long.valueOf(body.get("sessionId").toString());
        return ResponseEntity.ok(aiSpeakingService.endSession(sessionId));
    }
}
