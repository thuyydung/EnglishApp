package com.englishpro.repository;

import com.englishpro.entity.SpeakingTurn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SpeakingTurnRepository extends JpaRepository<SpeakingTurn, Long> {
    List<SpeakingTurn> findBySessionIdOrderByTurnNumberAsc(Long sessionId);
}
