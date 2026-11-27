package com.englishpro.controller;

import com.englishpro.entity.Topic;
import com.englishpro.entity.Vocabulary;
import com.englishpro.service.VocabularyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vocabularies")
@CrossOrigin(origins = "*")
public class VocabularyController {

    @Autowired
    private VocabularyService vocabularyService;

    @GetMapping("/topics")
    public ResponseEntity<List<Topic>> getTopics() {
        return ResponseEntity.ok(vocabularyService.getAllTopics());
    }

    @GetMapping
    public ResponseEntity<List<Vocabulary>> getVocabularies(
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) String level,
            @RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(vocabularyService.getVocabularies(topicId, level, keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vocabulary> getById(@PathVariable Long id) {
        return ResponseEntity.ok(vocabularyService.getVocabularyById(id));
    }
}
