package com.englishpro.repository;

import com.englishpro.entity.Vocabulary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VocabularyRepository extends JpaRepository<Vocabulary, Long> {
    List<Vocabulary> findByTopicId(Long topicId);
    List<Vocabulary> findByCefrLevel(String level);

    @Query("SELECT v FROM Vocabulary v WHERE " +
           "(:topicId IS NULL OR v.topic.id = :topicId) AND " +
           "(:level IS NULL OR v.cefrLevel = :level) AND " +
           "(:keyword IS NULL OR LOWER(v.word) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(v.meaning) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Vocabulary> filterVocabularies(@Param("topicId") Long topicId, 
                                        @Param("level") String level, 
                                        @Param("keyword") String keyword);
}
