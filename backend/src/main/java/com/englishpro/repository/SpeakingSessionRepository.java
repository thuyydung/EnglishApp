package com.englishpro.repository;

import com.englishpro.entity.SpeakingSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SpeakingSessionRepository extends JpaRepository<SpeakingSession, Long> {
    List<SpeakingSession> findByUserIdOrderByStartTimeDesc(Long userId);
}
