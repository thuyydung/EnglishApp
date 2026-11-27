package com.englishpro.init;

import com.englishpro.entity.*;
import com.englishpro.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TopicRepository topicRepository;

    @Autowired
    private VocabularyRepository vocabularyRepository;

    @Autowired
    private GrammarLessonRepository grammarLessonRepository;

    @Autowired
    private FlashcardDeckRepository deckRepository;

    @Autowired
    private FlashcardItemRepository cardRepository;

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ChatRoomRepository roomRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            return; // Data already initialized
        }

        System.out.println(">>> Initializing comprehensive English Pro seed data for MySQL...");

        // 1. Users
        User admin = new User("Quản trị viên", "admin@englishpro.vn", passwordEncoder.encode("admin123"), "ROLE_ADMIN");
        admin.setCurrentLevel("Advanced");
        userRepository.save(admin);

        User student = new User("Nguyễn Văn An", "hocvien@englishpro.vn", passwordEncoder.encode("12345678"), "ROLE_USER");
        student.setCurrentLevel("Intermediate");
        student.setStudyTarget("TOEIC");
        student.setStreakDays(7);
        userRepository.save(student);

        // 2. Topics by Levels
        Topic tLife = new Topic("Đời Sống & Gia Đình", "LIFE", "Sinh hoạt hằng ngày, thành viên gia đình và các mối quan hệ", "Home");
        Topic tFood = new Topic("Ẩm Thực & Mua Sắm", "FOOD", "Món ăn, nhà hàng, đi siêu thị và hỏi giá cả", "ShoppingBag");
        Topic tTravel = new Topic("Du Lịch & Khách Sạn", "TRV_BASIC", "Sân bay, hỏi đường, đặt phòng khách sạn và kỳ nghỉ", "Plane");
        Topic tOffice = new Topic("Công Sở & Họp Hành", "OFFICE", "Giao tiếp văn phòng, viết email chuyên nghiệp và tổ chức cuộc họp", "Briefcase");
        Topic tBiz = new Topic("Kinh Doanh & Hợp Đồng", "BIZ", "Thương lượng giá cả, ký kết hợp đồng thương mại và tài chính", "FileText");
        Topic tTech = new Topic("Công Nghệ & Kỹ Thuật Số", "TECH", "Trí tuệ nhân tạo, phần mềm, bảo mật mạng và chuyển đổi số", "Cpu");
        Topic tPhrasal = new Topic("Phrasal Verbs Thông Dụng", "PV_B2", "Các cụm động từ thường xuyên xuất hiện trong bài thi TOEIC & giao tiếp", "Zap");
        Topic tAcademic = new Topic("Học Thuật & Nghiên Cứu", "ACAD", "Từ vựng học thuật cao cấp chuyên biệt cho bài viết IELTS", "GraduationCap");
        Topic tEnv = new Topic("Môi Trường & Sinh Thái", "ENV", "Biến đổi khí hậu, phát triển bền vững và năng lượng tái tạo", "Globe");
        Topic tIdioms = new Topic("Thành Ngữ Idioms Band 8.0+", "IDIOMS", "Thành ngữ tự nhiên giúp ghi điểm tối đa trong phần thi IELTS Speaking", "Sparkles");

        topicRepository.saveAll(List.of(tLife, tFood, tTravel, tOffice, tBiz, tTech, tPhrasal, tAcademic, tEnv, tIdioms));

        // 3. Vocabularies
        List<Vocabulary> vocabs = new ArrayList<>();
        vocabs.add(createVocab(tOffice, "Accommodate", "Verb", "/əˈkɒm.ə.deɪt/", "Cung cấp chỗ ở; đáp ứng nhu cầu", "The hotel can accommodate up to 500 conference guests.", "Khách sạn có thể đáp ứng chỗ cho tối đa 500 khách dự hội nghị.", "B2"));
        vocabs.add(createVocab(tBiz, "Negotiation", "Noun", "/nɪˌɡoʊ.ʃiˈeɪ.ʃən/", "Cuộc đàm phán, thương lượng", "The contract is currently under intense negotiation.", "Hợp đồng hiện đang trong quá trình thương lượng gay gắt.", "B1"));
        vocabs.add(createVocab(tTech, "Artificial Intelligence", "Noun", "/ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/", "Trí tuệ nhân tạo", "Artificial intelligence is reshaping modern language learning.", "Trí tuệ nhân tạo đang định hình lại việc học ngôn ngữ hiện đại.", "B2"));
        vocabs.add(createVocab(tAcademic, "Comprehensive", "Adjective", "/ˌkɒm.prɪˈhen.sɪv/", "Toàn diện, bao quát", "This program offers a comprehensive study guide for IELTS.", "Chương trình này cung cấp một cẩm nang học tập toàn diện cho kỳ thi IELTS.", "C1"));
        vocabs.add(createVocab(tOffice, "Productivity", "Noun", "/ˌprɒd.ʌkˈtɪv.ə.ti/", "Năng suất làm việc", "Adopting agile methodologies significantly boosted team productivity.", "Áp dụng phương pháp Agile đã gia tăng đáng kể năng suất của nhóm.", "B2"));
        vocabs.add(createVocab(tBiz, "Liability", "Noun", "/ˌlaɪ.əˈbɪl.ə.ti/", "Nghĩa vụ pháp lý, trách nhiệm bồi thường", "The insurance policy limits company liability in unexpected accidents.", "Hợp đồng bảo hiểm giới hạn trách nhiệm bồi thường của công ty.", "B2"));
        vocabs.add(createVocab(tPhrasal, "Look forward to", "Phrasal Verb", "/lʊk ˈfɔː.wəd tuː/", "Háo hức mong chờ điều gì", "We look forward to hearing from you regarding the job offer.", "Chúng tôi rất mong chờ nhận được phản hồi từ bạn.", "B1"));
        vocabs.add(createVocab(tPhrasal, "Call off", "Phrasal Verb", "/kɔːl ɒf/", "Hủy bỏ sự kiện đã lên lịch", "The outdoor workshop was called off because of torrential rain.", "Hội thảo ngoài trời đã bị hủy bỏ do mưa lớn.", "B1"));
        vocabs.add(createVocab(tIdioms, "Piece of cake", "Idiom", "/piːs əv keɪk/", "Dễ như ăn kẹo, cực kỳ đơn giản", "After thorough revision, the speaking test felt like a piece of cake.", "Sau khi ôn tập kỹ, bài thi nói diễn ra dễ như ăn kẹo.", "B1"));
        vocabs.add(createVocab(tIdioms, "Burn the midnight oil", "Idiom", "/bɜːn ðə ˈmɪd.naɪt ɔɪl/", "Thức khuya làm việc, ôn thi thâu đêm", "Students often burn the midnight oil before entrance exams.", "Học sinh thường thức khuya cày cuốc trước các kỳ thi đại học.", "C1"));
        vocabularyRepository.saveAll(vocabs);

        // 4. Grammar Lessons
        List<GrammarLesson> grammars = new ArrayList<>();
        GrammarLesson g1 = new GrammarLesson();
        g1.setTitle("Thì Hiện Tại Hoàn Thành (Present Perfect Tense)");
        g1.setLevel("Intermediate");
        g1.setFormula("S + have/has + V3/ed + O");
        g1.setSummary("Diễn tả hành động xảy ra trong quá khứ kéo dài đến hiện tại hoặc vừa mới xảy ra.");
        g1.setContent("### 1. Khái niệm\nThì Hiện tại hoàn thành dùng để diễn tả:\n- Hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại.\n- Trải nghiệm tính đến thời điểm hiện tại.\n- Hành động vừa mới diễn ra (với *just*, *already*).\n\n### 2. Dấu hiệu nhận biết\nSince, for, already, yet, just, ever, never, so far, recently.");
        g1.setPracticeQuizJson("[{\"question\": \"She ______ lived in Hanoi for 5 years.\", \"options\": [\"has\", \"have\", \"is\", \"had\"], \"correct\": \"has\", \"explain\": \"Chủ ngữ ngôi thứ 3 số ít 'She' đi với trợ động từ 'has'.\"}]");
        grammars.add(g1);

        GrammarLesson g2 = new GrammarLesson();
        g2.setTitle("Câu Điều Kiện Loại 2 & 3 (Conditionals Type 2 & 3)");
        g2.setLevel("Intermediate");
        g2.setFormula("If + S + V2/were, S + would/could + V-bare\nIf + S + had + V3/ed, S + would/could have + V3/ed");
        g2.setSummary("Giả định trái ngược với hiện tại (Loại 2) hoặc hối tiếc về quá khứ (Loại 3).");
        g2.setContent("### 1. Câu điều kiện loại 2\nDiễn tả điều kiện không có thật ở hiện tại. Dùng 'were' cho mọi ngôi.\n\n### 2. Câu điều kiện loại 3\nDiễn tả điều kiện trái ngược với sự thật trong quá khứ.");
        g2.setPracticeQuizJson("[{\"question\": \"If I ______ rich, I would buy that car.\", \"options\": [\"am\", \"was\", \"were\", \"will be\"], \"correct\": \"were\", \"explain\": \"Trong câu điều kiện loại 2, 'were' dùng cho mọi ngôi.\"}]");
        grammars.add(g2);

        grammarLessonRepository.saveAll(grammars);

        // 5. Flashcard Decks & Cards
        FlashcardDeck deck1 = new FlashcardDeck("600 Từ Vựng TOEIC Căn Bản", "Bộ từ vựng then chốt cho mục tiêu 650+ TOEIC", null, "HeThongChung");
        FlashcardDeck deck2 = new FlashcardDeck("Từ Vựng Du Lịch & Đời Sống", "Giao tiếp khách sạn, sân bay và ẩm thực", null, "HeThongChung");
        FlashcardDeck deck3 = new FlashcardDeck("Công Nghệ Thông Tin & Kỹ Thuật Số", "Thuật ngữ lập trình, AI và mạng máy tính", null, "HeThongChung");
        deckRepository.saveAll(List.of(deck1, deck2, deck3));

        List<FlashcardItem> cards = new ArrayList<>();
        cards.add(new FlashcardItem(deck1, "Accommodate", "Cung cấp chỗ ở; đáp ứng nhu cầu (/əˈkɒm.ə.deɪt/)", "/əˈkɒm.ə.deɪt/", "Nhớ từ: Hotel capacity", 1));
        cards.add(new FlashcardItem(deck1, "Negotiation", "Cuộc đàm phán, thương lượng hợp đồng", "/nɪˌɡoʊ.ʃiˈeɪ.ʃən/", "Nhớ từ: Business deal", 2));
        cards.add(new FlashcardItem(deck1, "Productivity", "Năng suất làm việc hiệu quả của nhóm", "/ˌprɒd.ʌkˈtɪv.ə.ti/", "Nhớ từ: Output rate", 3));
        cards.add(new FlashcardItem(deck2, "Reservation", "Việc đặt chỗ trước (phòng khách sạn, vé)", "/ˌrez.əˈveɪ.ʃən/", "Nhớ từ: Advance booking", 1));
        cards.add(new FlashcardItem(deck2, "Departure", "Sự khởi hành, giờ cất cánh chuyến bay", "/dɪˈpɑː.tʃər/", "Nhớ từ: Leaving time", 2));
        cards.add(new FlashcardItem(deck3, "Artificial Intelligence", "Trí tuệ nhân tạo (AI)", "/ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/", "Nhớ từ: Machine smarts", 1));
        cards.add(new FlashcardItem(deck3, "Cybersecurity", "An ninh mạng, bảo mật dữ liệu số", "/ˈsaɪ.bə.sɪˌkjʊə.rə.ti/", "Nhớ từ: Info defense", 2));
        cardRepository.saveAll(cards);

        // 6. Exam & Questions
        Exam exam1 = new Exam("TOEIC Full Practice Reading Test 2026 - Đề Số 01", "TOEIC", 20, 100.0, "Đề thi thử TOEIC rút gọn Part 5 (Incomplete Sentences) & Part 7 (Reading Comprehension).");
        examRepository.save(exam1);

        Question q1 = new Question();
        q1.setExam(exam1);
        q1.setQuestionNumber(1);
        q1.setQuestionText("Mr. Johnson will review the financial report before he ______ the meeting.");
        q1.setOptionA("attends");
        q1.setOptionB("attended");
        q1.setOptionC("attending");
        q1.setOptionD("will attend");
        q1.setCorrectAnswer("A");
        q1.setExplanation("Trong mệnh đề trạng ngữ chỉ thời gian với 'before', ta dùng thì hiện tại đơn (attends) để diễn tả hành động tương lai.");
        q1.setScore(25.0);

        Question q2 = new Question();
        q2.setExam(exam1);
        q2.setQuestionNumber(2);
        q2.setQuestionText("The company aims to increase workplace productivity ______ 15% this quarter.");
        q2.setOptionA("at");
        q2.setOptionB("by");
        q2.setOptionC("for");
        q2.setOptionD("with");
        q2.setCorrectAnswer("B");
        q2.setExplanation("Giới từ 'by' được sử dụng khi nói về tỷ lệ hoặc mức độ tăng/giảm (increase by 15%).");
        q2.setScore(25.0);

        Question q3 = new Question();
        q3.setExam(exam1);
        q3.setQuestionNumber(3);
        q3.setQuestionText("All employees are required to wear their security badges ______ entering the research facility.");
        q3.setOptionA("when");
        q3.setOptionB("during");
        q3.setOptionC("while");
        q3.setOptionD("due to");
        q3.setCorrectAnswer("A");
        q3.setExplanation("'When' có thể đi cùng V-ing (when entering = khi bước vào). 'During' chỉ đi với danh từ.");
        q3.setScore(25.0);

        Question q4 = new Question();
        q4.setExam(exam1);
        q4.setQuestionNumber(4);
        q4.setPassage("Notice to All Passengers:\nDue to scheduled runway maintenance, Flight VN-204 to Tokyo will be delayed by approximately forty-five minutes. Boarding will commence at Gate 12 starting at 10:15 AM.");
        q4.setQuestionText("What is the primary reason for the flight delay?");
        q4.setOptionA("Inclement weather conditions");
        q4.setOptionB("Runway maintenance work");
        q4.setOptionC("Mechanical inspection");
        q4.setOptionD("Staff shortage");
        q4.setCorrectAnswer("B");
        q4.setExplanation("Đoạn thông báo nêu rõ: 'Due to scheduled runway maintenance' -> Bảo trì đường băng (B).");
        q4.setScore(25.0);

        questionRepository.saveAll(List.of(q1, q2, q3, q4));

        // 7. Chat Rooms
        ChatRoom r1 = new ChatRoom("Phòng Luyện Thi IELTS 7.0+", "Trao đổi kỹ năng Speaking, Writing Task 2 học thuật", "IELTS");
        ChatRoom r2 = new ChatRoom("Cộng Đồng Ôn Thi TOEIC 800+", "Chia sẻ mẹo làm bài Part 5, 6, 7 và ngân hàng câu hỏi", "TOEIC");
        ChatRoom r3 = new ChatRoom("Giao Tiếp Tiếng Anh Hàng Ngày", "Thực hành phản xạ tiếng Anh tự do với mọi người", "General");
        roomRepository.saveAll(List.of(r1, r2, r3));

        System.out.println(">>> Comprehensive English Pro seed data initialized successfully!");
    }

    private Vocabulary createVocab(Topic topic, String word, String pos, String phonetic, String meaning, String ex, String exMeaning, String level) {
        Vocabulary v = new Vocabulary();
        v.setTopic(topic);
        v.setWord(word);
        v.setPartOfSpeech(pos);
        v.setPhonetic(phonetic);
        v.setMeaning(meaning);
        v.setExampleSentence(ex);
        v.setExampleMeaning(exMeaning);
        v.setCefrLevel(level);
        return v;
    }
}
