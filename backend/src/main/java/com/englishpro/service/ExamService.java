package com.englishpro.service;

import com.englishpro.dto.ExamSubmitRequest;
import com.englishpro.entity.*;
import com.englishpro.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ExamAttemptRepository attemptRepository;

    @Autowired
    private ExamAnswerDetailRepository answerDetailRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Exam> getAvailableExams(String examType) {
        if (examType != null && !examType.isEmpty() && !"ALL".equalsIgnoreCase(examType)) {
            return examRepository.findByExamTypeAndStatus(examType, "Công bố");
        }
        return examRepository.findByStatus("Công bố");
    }

    public Exam getExamWithQuestions(Long examId) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đề thi"));
        List<Question> questions = questionRepository.findByExamIdOrderByQuestionNumberAsc(examId);
        exam.setQuestions(questions);
        return exam;
    }

    @Transactional
    public ExamAttempt submitExam(ExamSubmitRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("Người dùng không tồn tại"));

        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new RuntimeException("Đề thi không tồn tại"));

        List<Question> questions = questionRepository.findByExamIdOrderByQuestionNumberAsc(exam.getId());

        ExamAttempt attempt = new ExamAttempt();
        attempt.setUser(user);
        attempt.setExam(exam);
        attempt.setStartTime(LocalDateTime.now().minusSeconds(request.getDurationSeconds()));
        attempt.setSubmitTime(LocalDateTime.now());
        attempt.setDurationSeconds(request.getDurationSeconds());
        attempt.setTotalQuestions(questions.size());
        attempt.setStatus("Đã chấm xong");

        int correctCount = 0;
        double totalEarnedScore = 0.0;
        List<ExamAnswerDetail> details = new ArrayList<>();

        Map<Long, String> userAnswers = request.getAnswers() != null ? request.getAnswers() : Map.of();

        for (Question q : questions) {
            String selected = userAnswers.get(q.getId());
            boolean isCorrect = selected != null && selected.equalsIgnoreCase(q.getCorrectAnswer());
            double earned = isCorrect ? q.getScore() : 0.0;

            if (isCorrect) {
                correctCount++;
                totalEarnedScore += earned;
            }

            ExamAnswerDetail detail = new ExamAnswerDetail(attempt, q, selected, isCorrect, earned);
            details.add(detail);
        }

        attempt.setCorrectAnswers(correctCount);
        attempt.setScore(totalEarnedScore);
        attempt.setDetails(details);

        ExamAttempt savedAttempt = attemptRepository.save(attempt);
        for (ExamAnswerDetail d : details) {
            answerDetailRepository.save(d);
        }

        return savedAttempt;
    }

    public List<ExamAttempt> getUserAttempts(Long userId) {
        return attemptRepository.findByUserIdOrderByStartTimeDesc(userId);
    }

    public ExamAttempt getAttemptDetail(Long attemptId) {
        ExamAttempt attempt = attemptRepository.findById(attemptId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy kết quả bài thi"));
        List<ExamAnswerDetail> details = answerDetailRepository.findByAttemptId(attemptId);
        attempt.setDetails(details);
        return attempt;
    }
}
