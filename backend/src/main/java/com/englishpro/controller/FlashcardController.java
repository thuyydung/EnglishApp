package com.englishpro.controller;

import com.englishpro.dto.FlashcardReviewRequest;
import com.englishpro.entity.FlashcardDeck;
import com.englishpro.entity.FlashcardItem;
import com.englishpro.entity.FlashcardProgress;
import com.englishpro.service.FlashcardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/flashcards")
@CrossOrigin(origins = "*")
public class FlashcardController {

    @Autowired
    private FlashcardService flashcardService;

    @GetMapping("/decks")
    public ResponseEntity<List<FlashcardDeck>> getDecks(@RequestParam(required = false, defaultValue = "1") Long userId) {
        return ResponseEntity.ok(flashcardService.getDecks(userId));
    }

    @GetMapping("/decks/{deckId}/cards")
    public ResponseEntity<List<FlashcardItem>> getCardsInDeck(@PathVariable Long deckId) {
        return ResponseEntity.ok(flashcardService.getCardsInDeck(deckId));
    }

    @GetMapping("/due")
    public ResponseEntity<List<FlashcardProgress>> getDueCards(@RequestParam(required = false, defaultValue = "1") Long userId) {
        return ResponseEntity.ok(flashcardService.getDueCards(userId));
    }

    @PostMapping("/review")
    public ResponseEntity<FlashcardProgress> reviewCard(@RequestBody FlashcardReviewRequest request) {
        return ResponseEntity.ok(flashcardService.reviewCard(request));
    }

    @PostMapping("/decks")
    public ResponseEntity<FlashcardDeck> createDeck(@RequestBody Map<String, Object> body) {
        String title = (String) body.get("title");
        String description = (String) body.get("description");
        Long userId = Long.valueOf(body.getOrDefault("userId", 1).toString());
        return ResponseEntity.ok(flashcardService.createCustomDeck(title, description, userId));
    }
}
