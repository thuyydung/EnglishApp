package com.englishpro.dto;

import java.util.Map;

public class ExamSubmitRequest {
    private Long userId;
    private Long examId;
    private int durationSeconds;
    private Map<Long, String> answers; // Map questionId -> selectedOption (A, B, C, D)

    public ExamSubmitRequest() {}

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getExamId() { return examId; }
    public void setExamId(Long examId) { this.examId = examId; }
    public int getDurationSeconds() { return durationSeconds; }
    public void setDurationSeconds(int durationSeconds) { this.durationSeconds = durationSeconds; }
    public Map<Long, String> getAnswers() { return answers; }
    public void setAnswers(Map<Long, String> answers) { this.answers = answers; }
}
