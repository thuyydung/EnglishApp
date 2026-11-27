package com.englishpro.service;

import com.englishpro.dto.FlashcardReviewRequest;
import com.englishpro.entity.FlashcardDeck;
import com.englishpro.entity.FlashcardItem;
import com.englishpro.entity.FlashcardProgress;
import com.englishpro.entity.User;
import com.englishpro.repository.FlashcardDeckRepository;
import com.englishpro.repository.FlashcardItemRepository;
import com.englishpro.repository.FlashcardProgressRepository;
import com.englishpro.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FlashcardService {

    @Autowired
    private FlashcardDeckRepository deckRepository;

    @Autowired
    private FlashcardItemRepository itemRepository;

    @Autowired
    private FlashcardProgressRepository progressRepository;

    @Autowired
    private UserRepository userRepository;

    public List<FlashcardDeck> getDecks(Long userId) {
        return deckRepository.findByDeckTypeOrUserId("HeThongChung", userId);
    }

    public List<FlashcardItem> getCardsInDeck(Long deckId) {
        return itemRepository.findByDeckIdOrderBySortOrderAsc(deckId);
    }

    public List<FlashcardProgress> getDueCards(Long userId) {
        return progressRepository.findDueCardsForUser(userId, LocalDateTime.now());
    }

    public FlashcardProgress reviewCard(FlashcardReviewRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("Người dùng không tồn tại"));

        FlashcardItem card = itemRepository.findById(request.getCardId())
                .orElseThrow(() -> new RuntimeException("Thẻ Flashcard không tồn tại"));

        FlashcardProgress progress = progressRepository.findByUserIdAndCardId(user.getId(), card.getId())
                .orElseGet(() -> new FlashcardProgress(user, card));

        LocalDateTime now = LocalDateTime.now();
        progress.setLastReviewedAt(now);

        String rating = request.getRating() != null ? request.getRating().toUpperCase() : "GOOD";

        switch (rating) {
            case "AGAIN":
                progress.setBoxLevel(1);
                progress.setIncorrectCount(progress.getIncorrectCount() + 1);
                progress.setNextReviewAt(now.plusMinutes(10));
                progress.setStatus("CanOnTapNgay");
                break;
            case "HARD":
                progress.setNextReviewAt(now.plusDays(1));
                progress.setStatus("DangNho");
                break;
            case "GOOD":
                int nextBox = Math.min(progress.getBoxLevel() + 1, 5);
                progress.setBoxLevel(nextBox);
                progress.setCorrectCount(progress.getCorrectCount() + 1);
                if (nextBox == 2) progress.setNextReviewAt(now.plusDays(3));
                else if (nextBox == 3) progress.setNextReviewAt(now.plusDays(7));
                else progress.setNextReviewAt(now.plusDays(14));
                progress.setStatus(nextBox >= 4 ? "ThanhThao" : "DangNho");
                break;
            case "EASY":
                int easyBox = Math.min(progress.getBoxLevel() + 2, 5);
                progress.setBoxLevel(easyBox);
                progress.setCorrectCount(progress.getCorrectCount() + 1);
                progress.setNextReviewAt(now.plusDays(21));
                progress.setStatus("ThanhThao");
                break;
            default:
                progress.setNextReviewAt(now.plusDays(1));
                break;
        }

        return progressRepository.save(progress);
    }

    public FlashcardDeck createCustomDeck(String title, String description, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Người dùng không tồn tại"));
        FlashcardDeck deck = new FlashcardDeck(title, description, user, "CaNhan");
        return deckRepository.save(deck);
    }
}
