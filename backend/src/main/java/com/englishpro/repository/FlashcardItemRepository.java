package com.englishpro.repository;

import com.englishpro.entity.FlashcardItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FlashcardItemRepository extends JpaRepository<FlashcardItem, Long> {
    List<FlashcardItem> findByDeckIdOrderBySortOrderAsc(Long deckId);
}
