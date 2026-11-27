package com.englishpro.repository;

import com.englishpro.entity.ExamAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamAttemptRepository extends JpaRepository<ExamAttempt, Long> {
    List<ExamAttempt> findByUserIdOrderByStartTimeDesc(Long userId);
    List<ExamAttempt> findByExamId(Long examId);
}
