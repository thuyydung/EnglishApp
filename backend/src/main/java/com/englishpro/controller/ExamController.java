package com.englishpro.controller;

import com.englishpro.dto.ExamSubmitRequest;
import com.englishpro.entity.Exam;
import com.englishpro.entity.ExamAttempt;
import com.englishpro.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin(origins = "*")
public class ExamController {

    @Autowired
    private ExamService examService;

    @GetMapping
    public ResponseEntity<List<Exam>> getExams(@RequestParam(required = false) String examType) {
        return ResponseEntity.ok(examService.getAvailableExams(examType));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Exam> getExamDetail(@PathVariable Long id) {
        return ResponseEntity.ok(examService.getExamWithQuestions(id));
    }

    @PostMapping("/submit")
    public ResponseEntity<ExamAttempt> submitExam(@RequestBody ExamSubmitRequest request) {
        return ResponseEntity.ok(examService.submitExam(request));
    }

    @GetMapping("/attempts/{attemptId}")
    public ResponseEntity<ExamAttempt> getAttemptResult(@PathVariable Long attemptId) {
        return ResponseEntity.ok(examService.getAttemptDetail(attemptId));
    }

    @GetMapping("/user-attempts")
    public ResponseEntity<List<ExamAttempt>> getUserAttempts(@RequestParam(required = false, defaultValue = "1") Long userId) {
        return ResponseEntity.ok(examService.getUserAttempts(userId));
    }
}
