package com.englishpro.repository;

import com.englishpro.entity.FlashcardProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface FlashcardProgressRepository extends JpaRepository<FlashcardProgress, Long> {
    Optional<FlashcardProgress> findByUserIdAndCardId(Long userId, Long cardId);

    @Query("SELECT p FROM FlashcardProgress p WHERE p.user.id = :userId AND p.nextReviewAt <= :now")
    List<FlashcardProgress> findDueCardsForUser(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    List<FlashcardProgress> findByUserId(Long userId);
}
