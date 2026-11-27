package com.englishpro.repository;

import com.englishpro.entity.ExamAnswerDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamAnswerDetailRepository extends JpaRepository<ExamAnswerDetail, Long> {
    List<ExamAnswerDetail> findByAttemptId(Long attemptId);
}
