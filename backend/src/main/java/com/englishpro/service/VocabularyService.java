package com.englishpro.service;

import com.englishpro.entity.Topic;
import com.englishpro.entity.Vocabulary;
import com.englishpro.repository.TopicRepository;
import com.englishpro.repository.VocabularyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VocabularyService {

    @Autowired
    private VocabularyRepository vocabularyRepository;

    @Autowired
    private TopicRepository topicRepository;

    public List<Topic> getAllTopics() {
        return topicRepository.findAll();
    }

    public List<Vocabulary> getVocabularies(Long topicId, String level, String keyword) {
        if ("Tất cả".equalsIgnoreCase(level)) {
            level = null;
        }
        if (keyword != null && keyword.trim().isEmpty()) {
            keyword = null;
        }
        return vocabularyRepository.filterVocabularies(topicId, level, keyword);
    }

    public Vocabulary getVocabularyById(Long id) {
        return vocabularyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy từ vựng"));
    }
}
