package com.englishpro.service;

import com.englishpro.entity.GrammarLesson;
import com.englishpro.repository.GrammarLessonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GrammarService {

    @Autowired
    private GrammarLessonRepository grammarLessonRepository;

    public List<GrammarLesson> getAllLessons() {
        return grammarLessonRepository.findAll();
    }

    public GrammarLesson getLessonById(Long id) {
        return grammarLessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bài học ngữ pháp"));
    }
}
