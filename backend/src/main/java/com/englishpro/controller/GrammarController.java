package com.englishpro.controller;

import com.englishpro.entity.GrammarLesson;
import com.englishpro.service.GrammarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grammar")
@CrossOrigin(origins = "*")
public class GrammarController {

    @Autowired
    private GrammarService grammarService;

    @GetMapping("/lessons")
    public ResponseEntity<List<GrammarLesson>> getAllLessons() {
        return ResponseEntity.ok(grammarService.getAllLessons());
    }

    @GetMapping("/lessons/{id}")
    public ResponseEntity<GrammarLesson> getLessonById(@PathVariable Long id) {
        return ResponseEntity.ok(grammarService.getLessonById(id));
    }
}
