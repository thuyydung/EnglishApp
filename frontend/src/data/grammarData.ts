import { GrammarLesson } from '../types';

export const GRAMMAR_LESSONS_DATA: GrammarLesson[] = [
  // --- 1. Thì Hiện Tại Đơn & Hiện Tại Tiếp Diễn (A1-A2) ---
  {
    id: 1,
    title: 'Thì Hiện Tại Đơn & Hiện Tại Tiếp Diễn (Present Simple vs Continuous)',
    level: 'A1-A2',
    summary: 'Nền tảng phân biệt giữa hành động lặp đi lặp lại / chân lý và hành động đang diễn ra tại thời điểm nói hoặc tạm thời.',
    formula: 'HT Đơn: S + V(s/es) | S + do/does not + V_inf\nHT Tiếp Diễn: S + am/is/are + V-ing',
    content: `### 1. Khái niệm và Cách sử dụng
- **Hiện Tại Đơn (Present Simple):** Diễn tả thói quen, hành động lặp đi lặp lại, sự thật hiển nhiên hoặc lịch trình cố định.
  - *Dấu hiệu nhận biết:* always, usually, often, sometimes, never, every day/week.
  - *Ví dụ:* Water boils at 100 degrees Celsius. / She drives to work every morning.
- **Hiện Tại Tiếp Diễn (Present Continuous):** Diễn tả hành động đang diễn ra ngay lúc nói, hoặc xu hướng tạm thời trong giai đoạn hiện tại.
  - *Dấu hiệu nhận biết:* now, right now, at the moment, currently, Look!, Listen!
  - *Ví dụ:* Look! The baby is sleeping. / I am currently working on an AI project.

### 2. Các Động Từ Không Chia Ở Thì Tiếp Diễn (Stative Verbs)
Các động từ chỉ cảm giác, sở hữu, tri giác không dùng ở thì tiếp diễn:
- Tri giác: see, hear, notice, smell, taste.
- Cảm xúc: love, like, hate, prefer, adore.
- Sở hữu & Trạng thái: have (khi mang nghĩa sở hữu), belong, own, seem, appear.
- *Lưu ý thi cử:* "I am having a car" (SAI) -> "I have a car" (ĐÚNG). Nhưng "I am having lunch" (ĐÚNG vì have = ăn).`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'Look! The students ________ basketball in the school playground.',
        options: ['play', 'are playing', 'plays', 'played'],
        answer: 'are playing',
        explanation: 'Dấu hiệu "Look!" báo hiệu hành động đang diễn ra trước mắt người nói, ta chia thì Hiện Tại Tiếp Diễn.'
      },
      {
        question: 'The flight to Tokyo ________ at 8:30 AM tomorrow according to the schedule.',
        options: ['departs', 'is departing', 'depart', 'departed'],
        answer: 'departs',
        explanation: 'Hành động theo lịch trình hoặc thời gian biểu cố định của phương tiện giao thông chia thì Hiện Tại Đơn.'
      },
      {
        question: 'He usually ________ by train, but this week he is taking the bus.',
        options: ['travels', 'is traveling', 'travel', 'traveled'],
        answer: 'travels',
        explanation: 'Từ "usually" chỉ thói quen thường nhật, chủ ngữ số ít "He" đi với động từ thêm -s/es: "travels".'
      }
    ])
  },

  // --- 2. Thì Hiện Tại Hoàn Thành & Hiện Tại Hoàn Thành Tiếp Diễn (B1-B2) ---
  {
    id: 2,
    title: 'Thì Hiện Tại Hoàn Thành & Tiếp Diễn (Present Perfect vs Continuous)',
    level: 'B1-B2',
    summary: 'Phân biệt giữa hành động đã hoàn tất để lại kết quả ở hiện tại và hành động kéo dài liên tục không ngắt quãng.',
    formula: 'HT Hoàn Thành: S + have/has + V3/ed\nHT Hoàn Thành Tiếp Diễn: S + have/has been + V-ing',
    content: `### 1. Cách phân biệt chuyên sâu
- **Present Perfect (have/has + V3/ed):** Nhấn mạnh vào **KẾT QUẢ** của hành động đã hoàn tất hoặc trải nghiệm kinh nghiệm.
  - *Ví dụ:* I have cleaned the kitchen. It looks spotless now. (Nhấn mạnh: bếp đã sạch bóng).
- **Present Perfect Continuous (have/has been + V-ing):** Nhấn mạnh vào **TÍNH LIÊN TỤC VÀ ĐỘ DÀI** của hành động kéo dài từ quá khứ tới hiện tại và có thể còn tiếp tục.
  - *Ví dụ:* I have been cleaning the kitchen for three hours and my back hurts. (Nhấn mạnh: đã lau dọn ròng rã 3 tiếng).

### 2. Dấu hiệu nhận biết điển hình
- Present Perfect: already, yet, just, ever, never, so far, recently, twice, three times.
- Present Perfect Continuous: for ... hours, since morning, all day, how long.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'She is exhausted because she ________ for the final examination all day.',
        options: ['has revised', 'has been revising', 'is revising', 'revises'],
        answer: 'has been revising',
        explanation: 'Nhấn mạnh tính liên tục của hành động kéo dài cả ngày ("all day") dẫn tới kết quả mệt mỏi ở hiện tại.'
      },
      {
        question: 'I ________ this novel three times because it is fascinating.',
        options: ['have read', 'have been reading', 'read', 'am reading'],
        answer: 'have read',
        explanation: 'Nhấn mạnh số lần trải nghiệm ("three times") dùng thì Hiện Tại Hoàn Thành.'
      }
    ])
  },

  // --- 3. Thì Quá Khứ Đơn & Quá Khứ Hoàn Thành (A2-B1) ---
  {
    id: 3,
    title: 'Thì Quá Khứ Đơn & Quá Khứ Hoàn Thành (Past Simple vs Past Perfect)',
    level: 'A2-B1',
    summary: 'Cách sắp xếp chuỗi hành động trong quá khứ: hành động nào xảy ra trước chia Quá Khứ Hoàn Thành, xảy ra sau chia Quá Khứ Đơn.',
    formula: 'Quá Khứ Đơn: S + V2/ed\nQuá Khứ Hoàn Thành: S + had + V3/ed',
    content: `### 1. Nguyên tắc chuỗi thời gian trong quá khứ
Khi có hai hành động cùng xảy ra trong quá khứ:
- Hành động xảy ra **TRƯỚC**: Chia **Past Perfect (had + V3/ed)**.
- Hành động xảy ra **SAU**: Chia **Past Simple (V2/ed)**.

### 2. Các liên từ chỉ thời gian thường gặp trong bài thi
- **By the time + S + V2/ed, S + had + V3/ed:**
  - *Ví dụ:* By the time the police arrived, the burglar had escaped.
- **After + S + had + V3/ed, S + V2/ed:**
  - *Ví dụ:* After he had submitted the report, he went home.
- **Before + S + V2/ed, S + had + V3/ed:**
  - *Ví dụ:* Before they signed the contract, they had reviewed every clause.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'By the time the manager arrived at the conference hall, the keynote speech ________.',
        options: ['already began', 'had already begun', 'has begun', 'was beginning'],
        answer: 'had already begun',
        explanation: 'Cấu trúc "By the time + Quá khứ đơn", vế chính diễn ra trước đó nên chia Quá khứ hoàn thành ("had already begun").'
      },
      {
        question: 'After the technician ________ the server, our team resumed work.',
        options: ['repaired', 'had repaired', 'has repaired', 'repairs'],
        answer: 'had repaired',
        explanation: 'Hành động sửa máy chủ xảy ra và hoàn tất trước khi nhóm làm việc lại, dùng Past Perfect sau "After".'
      }
    ])
  },

  // --- 4. Câu Điều Kiện Toàn Diện (Types 0, 1, 2, 3 & Mixed) (B1-C1) ---
  {
    id: 4,
    title: 'Câu Điều Kiện Toàn Diện (Conditionals: Types 0, 1, 2, 3 & Mixed)',
    level: 'B1-C1',
    summary: 'Hệ thống câu điều kiện từ có thật, giả định hiện tại, giả định quá khứ đến điều kiện hỗn hợp và đảo ngữ điều kiện.',
    formula: 'Loại 1: If + S + V(hiện tại), S + will + V_inf\nLoại 2: If + S + V2/ed (were), S + would + V_inf\nLoại 3: If + S + had + V3/ed, S + would have + V3/ed',
    content: `### 1. Tóm tắt 4 loại câu điều kiện chuẩn
- **Loại 0 (Chân lý):** If + S + V(hiện tại), S + V(hiện tại).
- **Loại 1 (Có thể xảy ra ở tương lai):** If + S + V(hiện tại), S + will + V_inf.
- **Loại 2 (Giả định trái với hiện tại):** If + S + were/V2/ed, S + would/could + V_inf.
- **Loại 3 (Giả định trái với quá khứ):** If + S + had + V3/ed, S + would have + V3/ed.

### 2. Câu Điều Kiện Hỗn Hợp (Mixed Conditionals)
- **Hỗn hợp 3 - 2:** Giả định nguyên nhân trong quá khứ dẫn đến kết quả ở hiện tại:
  - *Công thức:* If + S + had + V3/ed, S + would + V_inf (thường có "now", "today").
  - *Ví dụ:* If I had passed the IELTS test last month, I would be studying in Canada now.

### 3. Đảo Ngữ Câu Điều Kiện (Inversion)
- Loại 1: **Should + S + V_inf**, S + will + V...
- Loại 2: **Were + S + to-V (hoặc Were + S + adj/noun)**, S + would + V...
- Loại 3: **Had + S + V3/ed**, S + would have + V3/ed.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'If the company ________ the warning signs earlier, it would not have lost millions of dollars.',
        options: ['noticed', 'had noticed', 'has noticed', 'would notice'],
        answer: 'had noticed',
        explanation: 'Vế chính là "would not have lost" (Điều kiện loại 3), do đó vế If phải chia Quá khứ hoàn thành: "had noticed".'
      },
      {
        question: '________ you need any additional assistance, please do not hesitate to contact our customer support.',
        options: ['If', 'Should', 'Were', 'Had'],
        answer: 'Should',
        explanation: 'Đảo ngữ điều kiện loại 1: "Should + S + V_inf..." thay cho "If you need...".'
      }
    ])
  },

  // --- 5. Mệnh Đề Quan Hệ Đầy Đủ & Rút Gọn (B1-C1) ---
  {
    id: 5,
    title: 'Mệnh Đề Quan Hệ & Kỹ Thuật Rút Gọn (Relative Clauses & Reductions)',
    level: 'B1-C1',
    summary: 'Sử dụng đại từ quan hệ Who, Whom, Which, That, Whose và 3 quy tắc rút gọn mệnh đề đỉnh cao trong các bài đọc IELTS/TOEIC.',
    formula: 'Chủ động -> V-ing | Bị động -> V3/ed | Thứ tự (first/last/only) -> To-V',
    content: `### 1. Đại từ quan hệ cơ bản
- **Who:** Thay cho người (làm chủ ngữ hoặc tân ngữ).
- **Whom:** Thay cho người (chỉ làm tân ngữ, đứng sau giới từ: *to whom, with whom*).
- **Which:** Thay cho sự vật, sự việc, hoặc thay cho cả mệnh đề đứng trước khi có dấu phẩy.
- **Whose:** Chỉ sự sở hữu (*The author whose book won the Pulitzer*).
- **That:** Thay cho cả người và vật trong mệnh đề xác định (không dùng sau dấu phẩy và giới từ).

### 2. Kỹ Thuật Rút Gọn Mệnh Đề Quan Hệ (Cực kỳ quan trọng)
- **Quy tắc 1 (Chủ động):** Rút gọn thành cụm **V-ing**.
  - *Gốc:* The engineers who work at Google earn high salaries.
  - *Rút gọn:* The engineers **working** at Google earn high salaries.
- **Quy tắc 2 (Bị động):** Rút gọn thành cụm **V3/ed**.
  - *Gốc:* The software which was developed by our team was praised.
  - *Rút gọn:* The software **developed** by our team was praised.
- **Quy tắc 3 (Chứa the first, the second, the only, so sánh nhất):** Rút gọn thành cụm **To-V**.
  - *Gốc:* Neil Armstrong was the first person who walked on the moon.
  - *Rút gọn:* Neil Armstrong was the first person **to walk** on the moon.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The confidential documents ________ by the audit committee will be published tomorrow.',
        options: ['reviewed', 'reviewing', 'which reviewed', 'were reviewed'],
        answer: 'reviewed',
        explanation: 'Mệnh đề quan hệ rút gọn dạng bị động: "which were reviewed by..." rút gọn thành phân từ quá khứ "reviewed".'
      },
      {
        question: 'Applicants ________ a master degree in Data Science are encouraged to submit their resumes.',
        options: ['hold', 'holding', 'held', 'are holding'],
        answer: 'holding',
        explanation: 'Mệnh đề quan hệ rút gọn dạng chủ động: "Applicants who hold..." rút gọn thành "holding".'
      }
    ])
  },

  // --- 6. Câu Bị Động Toàn Diện & Nâng Cao (Passive Voice) (A2-B2) ---
  {
    id: 6,
    title: 'Câu Bị Động Toàn Diện & Bị Động Khách Quan (Passive Voice)',
    level: 'A2-B2',
    summary: 'Biến đổi câu bị động qua các thì, bị động với động từ khuyết thiếu và cấu trúc bị động tường thuật (It is believed that...).',
    formula: 'Bị động cơ bản: S + Be + V3/ed (+ by O)\nBị động khách quan: It is said that... | S + is said to have V3/ed',
    content: `### 1. Bảng quy đổi Bị Động qua các thì chính
- Hiện tại đơn: is/am/are + V3/ed
- Hiện tại hoàn thành: have/has been + V3/ed
- Quá khứ đơn: was/were + V3/ed
- Tương lai đơn: will be + V3/ed
- Modal verbs: must/can/should + be + V3/ed

### 2. Bị Động Khách Quan (Impersonal Passive)
Dùng khi thuật lại ý kiến, nhận định chung của công chúng (people say, believe, report, claim):
- **Cách 1:** It + be + V3/ed (said/believed/rumored) + that + S + V.
  - *Ví dụ:* It is estimated that global temperatures will rise by 1.5°C.
- **Cách 2:** S + be + V3/ed + to V (cùng thì) / to have V3/ed (trước thì).
  - *Ví dụ:* He is believed **to have stolen** the diamond last night.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The new environmental regulations must ________ by all manufacturing plants before July.',
        options: ['implement', 'be implemented', 'have implemented', 'implementing'],
        answer: 'be implemented',
        explanation: 'Động từ khuyết thiếu "must" ở thể bị động có công thức "must + be + V3/ed".'
      },
      {
        question: 'The CEO is reported ________ the company shortly before the market crash.',
        options: ['to leave', 'to have left', 'leaving', 'having left'],
        answer: 'to have left',
        explanation: 'Hành động rời công ty xảy ra trước thời điểm đưa tin, cấu trúc bị động dùng "is reported to have V3/ed".'
      }
    ])
  },

  // --- 7. Câu Tường Thuật / Gián Tiếp (Reported Speech) (B1-B2) ---
  {
    id: 7,
    title: 'Câu Tường Thuật & Lùi Thì (Reported Speech: Statements & Questions)',
    level: 'B1-B2',
    summary: 'Nguyên tắc lùi thì, chuyển đổi đại từ và trạng từ chỉ thời gian/nơi chốn khi tường thuật lời nói gián tiếp.',
    formula: 'S + said that + S + V (lùi thì)\nS + asked if/whether + S + V (thể khẳng định)',
    content: `### 1. Quy tắc Lùi Thì (Backshift of Tenses)
Khi động từ tường thuật ở quá khứ (said, told, asked):
- Hiện tại đơn -> Quá khứ đơn
- Hiện tại tiếp diễn -> Quá khứ tiếp diễn
- Hiện tại hoàn thành / Quá khứ đơn -> Quá khứ hoàn thành (had + V3/ed)
- Will -> Would | Can -> Could | May -> Might | Must -> Had to

### 2. Chuyển đổi Trạng từ chỉ Thời gian & Nơi chốn
- Now -> Then | Today -> That day | Yesterday -> The previous day / The day before
- Tomorrow -> The following day / The next day | Here -> There | This/These -> That/Those

### 3. Tường thuật Câu Hỏi (Reported Questions)
- Tuyệt đối đưa về thể khẳng định (Chủ ngữ đứng trước Động từ), không dùng trợ động từ do/does/did:
  - *Trực tiếp:* "Where do you live?" she asked.
  - *Gián tiếp:* She asked me where I lived. (KHÔNG dùng: where did I live).`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The inspector asked the supervisor where the hazardous chemicals ________ stored.',
        options: ['are', 'were', 'had', 'have been'],
        answer: 'were',
        explanation: 'Động từ tường thuật "asked" ở quá khứ, ta lùi thì hiện tại thành quá khứ: "where the chemicals were stored".'
      },
      {
        question: 'Emily said that she ________ the contract the following week.',
        options: ['will finalize', 'would finalize', 'finalizes', 'is finalizing'],
        answer: 'would finalize',
        explanation: '"The following week" xuất phát từ "next week", khi tường thuật lùi thì "will" thành "would".'
      }
    ])
  },

  // --- 8. Đảo Ngữ Với Trạng Từ Phủ Định (Inversion) (B2-C1) ---
  {
    id: 8,
    title: 'Đảo Ngữ Với Trạng Từ Phủ Định & Giới Hạn (Advanced Inversion)',
    level: 'B2-C1',
    summary: 'Cấu trúc đảo trợ động từ lên trước chủ ngữ khi đứng đầu câu bằng các từ phủ định hoặc bán phủ định.',
    formula: 'Phủ định đứng đầu + Trợ động từ + S + V_chính',
    content: `### 1. Các trạng từ phủ định gây đảo ngữ
- **Never, Rarely, Seldom, Little, Hardly, Scarcely, Barely:**
  - *Ví dụ:* Rarely **have I witnessed** such exceptional dedication.
- **No sooner ... than ... (Vừa mới ... thì đã ...):**
  - *Công thức:* No sooner + had + S + V3/ed + than + S + V2/ed.
  - *Ví dụ:* No sooner had we stepped outside than it began to pour.
- **Hardly / Barely ... when ...:**
  - *Công thức:* Hardly + had + S + V3/ed + when + S + V2/ed.

### 2. Đảo ngữ với cụm "Not until" và "Only when"
- Trợ động từ đảo ở **mệnh đề chính**, không đảo ở mệnh đề thời gian:
  - *Công thức:* Not until + time / S + V, + **Trợ động từ + S + V**.
  - *Ví dụ:* Not until she arrived at the office **did she realize** she had forgotten the presentation.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'Rarely ________ such an impressive breakthrough in cancer immunotherapy research.',
        options: ['we have seen', 'have we seen', 'we saw', 'did we saw'],
        answer: 'have we seen',
        explanation: 'Trạng từ phủ định "Rarely" đứng đầu câu yêu cầu đảo trợ động từ lên trước chủ ngữ: "have we seen".'
      },
      {
        question: 'No sooner had the keynote speaker stepped off the stage ________ the audience burst into thunderous applause.',
        options: ['when', 'than', 'then', 'that'],
        answer: 'than',
        explanation: 'Cấu trúc bắt cặp chuẩn mực: "No sooner had ... THAN ...".'
      }
    ])
  },

  // --- 9. Câu Chẻ Nhấn Mạnh (Cleft Sentences) (B2-C1) ---
  {
    id: 9,
    title: 'Câu Chẻ Nhấn Mạnh (Cleft Sentences: It is/was... that)',
    level: 'B2-C1',
    summary: 'Kỹ thuật dùng câu chẻ để nhấn mạnh chủ ngữ, tân ngữ, hoặc trạng ngữ chỉ thời gian, nơi chốn, phương thức.',
    formula: 'It + is/was + Thành phần cần nhấn mạnh + that/who + Mệnh đề còn lại',
    content: `### 1. Nhấn mạnh Chủ Ngữ (Subject Focus)
- *Câu gốc:* My brother designed this award-winning application.
- *Câu chẻ:* **It was my brother who/that** designed this award-winning application.

### 2. Nhấn mạnh Trạng Ngữ (Adverbial Focus)
- *Câu gốc:* We signed the bilateral trade agreement in Geneva last May.
- *Câu chẻ:* **It was in Geneva that** we signed the bilateral trade agreement last May.
- *Lưu ý:* Khi nhấn mạnh trạng từ chỉ nơi chốn/thời gian, luôn dùng liên từ **"THAT"** (không dùng where/when).

### 3. Wh-Cleft Sentences (Câu chẻ với What)
- *Công thức:* What + S + V + is/was + ...
- *Ví dụ:* **What impressed the investors most was** her transparent financial projection.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'It was in this historic laboratory ________ Alexander Fleming discovered penicillin by accident.',
        options: ['where', 'that', 'which', 'when'],
        answer: 'that',
        explanation: 'Trong câu chẻ "It was [trạng ngữ] that...", liên từ kết nối chuẩn ngữ pháp bắt buộc là "that", không dùng "where".'
      },
      {
        question: 'What our company desperately needs at this moment ________ visionary leadership.',
        options: ['is', 'are', 'being', 'were'],
        answer: 'is',
        explanation: 'Mệnh đề danh từ làm chủ ngữ "What our company needs" được coi là một thể đơn vị số ít, đi với "is".'
      }
    ])
  },

  // --- 10. Thức Giả Định (Subjunctive Mood) (B2-C1) ---
  {
    id: 10,
    title: 'Thức Giả Định Hiện Tại & Quá Khứ (The Subjunctive Mood)',
    level: 'B2-C1',
    summary: 'Cách dùng động từ nguyên thể không "to" sau các động từ/tính từ yêu cầu, đề nghị khẩn cấp (demand, suggest, imperative that...).',
    formula: 'S + demand/suggest/insist + that + S + (should) + V_nguyên_mẫu',
    content: `### 1. Thức Giả Định Sau Động Từ Yêu Cầu / Đề Xuất
Các động từ: *suggest, recommend, demand, insist, request, advise, order, require*:
- Động từ ở mệnh đề sau "that" luôn ở dạng **nguyên mẫu không chia (Bare Infinitive)** đối với mọi ngôi chủ ngữ.
- Phủ định dùng: **not + V_inf** (không dùng don't/doesn't).
- Bị động dùng: **be + V3/ed**.
  - *Ví dụ:* The professor suggested that she **study** harder. (KHÔNG chia "studies").
  - *Ví dụ:* The board demanded that the toxic products **be recalled** immediately.

### 2. Thức Giả Định Sau Tính Từ Cấp Thiết
Các tính từ: *vital, essential, crucial, mandatory, imperative, urgent, necessary*:
- *Công thức:* It is essential/vital that + S + (should) + V_inf.
  - *Ví dụ:* It is imperative that every flight attendant **remain** calm during turbulence.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The committee insisted that every employee ________ the new safety regulations without exception.',
        options: ['follows', 'follow', 'followed', 'is following'],
        answer: 'follow',
        explanation: 'Sau động từ "insist that", động từ mệnh đề sau giữ nguyên mẫu: "follow" (dù chủ ngữ "every employee" là số ít).'
      },
      {
        question: 'It is vital that all patient information ________ strictly confidential at all times.',
        options: ['is kept', 'be kept', 'kept', 'will be kept'],
        answer: 'be kept',
        explanation: 'Thức giả định bị động: "It is vital that + S + be + V3/ed" -> "be kept".'
      }
    ])
  },

  // --- 11. Sự Hòa Hợp Giữa Chủ Ngữ & Động Từ (A2-B2) ---
  {
    id: 11,
    title: 'Sự Hòa Hợp Giữa Chủ Ngữ & Động Từ (Subject-Verb Agreement)',
    level: 'A2-B2',
    summary: 'Xử lý các bẫy hòa hợp khó: either/neither, as well as, along with, cụm từ đo lường, và danh từ tập hợp.',
    formula: 'Neither S1 nor S2 + V (chia theo S2) | S1 as well as S2 + V (chia theo S1)',
    content: `### 1. Quy tắc chia theo Chủ Ngữ Gần Nhất
- **Either ... or ... / Neither ... nor ... / Not only ... but also ...:** Động từ hòa hợp với chủ ngữ đứng **ngay sát nó (S2)**:
  - *Ví dụ:* Neither the manager nor the **assistants were** aware of the update.
  - *Ví dụ:* Neither the assistants nor the **manager was** aware of the update.

### 2. Quy tắc chia theo Chủ Ngữ Thứ Nhất (S1)
- Khi hai chủ ngữ nối bằng: *together with, along with, as well as, accompanied by, in addition to*:
  - Động từ chia theo **Chủ ngữ thứ nhất (S1)**:
  - *Ví dụ:* The CEO, along with his senior directors, **has approved** the proposal.

### 3. Các trường hợp số ít đặc biệt
- Khoảng cách, thời gian, số tiền coi là 1 thể thống nhất -> Động từ **SỐ ÍT**:
  - *Ví dụ:* Ten miles **is** a long distance to walk in freezing weather.
  - *Ví dụ:* Five hundred thousand dollars **was** invested into the project.
- Đại từ bất định (Everyone, Everybody, Someone, Nothing, Each, Every) luôn đi với động từ **SỐ ÍT**.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The director, accompanied by his technical team, ________ arriving at the venue at 3 PM.',
        options: ['is', 'are', 'were', 'have been'],
        answer: 'is',
        explanation: 'Cụm "accompanied by" không làm thay đổi số của chủ ngữ chính "The director" (số ít), nên chọn "is".'
      },
      {
        question: 'Neither the team members nor the supervisor ________ willing to take responsibility for the error.',
        options: ['was', 'were', 'are', 'have been'],
        answer: 'was',
        explanation: 'Cấu trúc "Neither... nor...", động từ chia theo chủ ngữ gần nhất là "the supervisor" (số ít) -> "was".'
      }
    ])
  },

  // --- 12. Danh Động Từ & Động Từ Nguyên Mẫu (Gerund vs Infinitive) (A2-B2) ---
  {
    id: 12,
    title: 'Danh Động Từ & Động Từ Nguyên Mẫu (Gerund vs Infinitive)',
    level: 'A2-B2',
    summary: 'Nắm chắc các động từ đi với V-ing, To-V, và các động từ thay đổi nghĩa tùy theo cấu trúc (remember, stop, try, regret).',
    formula: 'Avoid/Enjoy/Consider + V-ing | Decide/Hope/Refuse + To-V',
    content: `### 1. Động từ luôn đi kèm Gerund (V-ing)
- *admit, avoid, consider, deny, enjoy, finish, postpone, practice, suggest, risk, mind, keep*.
  - *Ví dụ:* She avoids **taking** unnecessary financial risks.

### 2. Động từ luôn đi kèm Infinitive (To-V)
- *decide, hope, plan, refuse, promise, afford, tend, intend, expect, offer, agree*.
  - *Ví dụ:* They decided **to postpone** the product launch until autumn.

### 3. Động từ thay đổi nghĩa theo cấu trúc
- **Remember / Forget:**
  - + To-V: Nhớ phải làm gì (bổn phận tương lai): *Remember to turn off the lights.*
  - + V-ing: Nhớ lại đã làm gì trong quá khứ: *I remember meeting her at Oxford.*
- **Stop:**
  - + To-V: Dừng lại để làm việc khác: *He stopped to tie his shoelace.*
  - + V-ing: Ngừng hẳn một việc đang làm: *He stopped smoking two years ago.*
- **Try:**
  - + To-V: Cố gắng hết sức để làm gì: *Try to submit before 5 PM.*
  - + V-ing: Thử làm điều gì xem kết quả ra sao: *Try drinking warm ginger tea.*`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'Due to severe weather alerts, the airline decided ________ all domestic flights until tomorrow.',
        options: ['cancelling', 'to cancel', 'cancel', 'cancelled'],
        answer: 'to cancel',
        explanation: 'Động từ "decide" luôn đi với động từ nguyên mẫu có to: "decide to do something".'
      },
      {
        question: 'I vividly remember ________ the security deposit at the bank counter last Friday.',
        options: ['to pay', 'paying', 'pay', 'paid'],
        answer: 'paying',
        explanation: '"Remember + V-ing" diễn tả nhớ lại một việc mình đã thực hiện trong quá khứ ("paying the deposit").'
      }
    ])
  },

  // --- 13. Động Từ Khuyết Thiếu & Khuyết Thiếu Quá Khứ (Modal Verbs) (B1-C1) ---
  {
    id: 13,
    title: 'Động Từ Khuyết Thiếu & Suy Đoán Quá Khứ (Modal Verbs in the Past)',
    level: 'B1-C1',
    summary: 'Cấu trúc suy đoán logic trong quá khứ với Must have, Can\'t have, Should have, Could have, Might have.',
    formula: 'Must have V3/ed (Chắc hẳn đã) | Can\'t have V3/ed (Chắc chắn không thể đã) | Should have V3/ed (Lẽ ra nên)',
    content: `### 1. Suy đoán logic về sự việc trong Quá Khứ
- **Must have + V3/ed:** Chắc chắn là đã xảy ra (dựa trên bằng chứng rõ ràng 95%):
  - *Ví dụ:* The ground is wet. It **must have rained** heavily last night.
- **Can't have / Couldn't have + V3/ed:** Chắc chắn là đã không thể xảy ra:
  - *Ví dụ:* He **can't have committed** the crime; he was in Tokyo at that time.
- **Might have / May have + V3/ed:** Có thể là đã xảy ra (xác suất khoảng 40-50% không chắc chắn):
  - *Ví dụ:* She didn't reply. She **might have fallen** asleep.

### 2. Sự Tiếc Nuối hoặc Trách Móc
- **Should have + V3/ed:** Lẽ ra nên làm gì trong quá khứ nhưng thực tế đã không làm:
  - *Ví dụ:* You **should have backed up** the database before updating the software!
- **Needn't have + V3/ed:** Đã không cần phải làm nhưng thực tế đã làm (lãng phí công sức):
  - *Ví dụ:* You **needn't have bought** so much food; only four guests came.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The laboratory door was locked from the inside. The thief ________ entered through the window.',
        options: ['must have', 'should have', 'needn\'t have', 'would have'],
        answer: 'must have',
        explanation: 'Dựa trên suy luận logic có bằng chứng ("door locked from inside"), chọn "must have" (chắc hẳn đã vào qua cửa sổ).'
      },
      {
        question: 'You ________ left your laptop unattended in a busy public café; it could easily have been stolen!',
        options: ['shouldn\'t have', 'mustn\'t have', 'needn\'t have', 'couldn\'t have'],
        answer: 'shouldn\'t have',
        explanation: 'Trách móc một hành động không nên làm trong quá khứ: "shouldn\'t have + V3/ed".'
      }
    ])
  },

  // --- 14. Câu Hỏi Đuôi Toàn Diện (Tag Questions) (A2-B1) ---
  {
    id: 14,
    title: 'Câu Hỏi Đuôi Toàn Diện & 8 Trường Hợp Đặc Biệt (Tag Questions)',
    level: 'A2-B1',
    summary: 'Nguyên tắc vàng khẳng định - phủ định và 8 ngoại lệ bẫy đề thi: I am, Let\'s, mệnh đề mệnh lệnh, no one, seldom.',
    formula: 'Mệnh đề khẳng định, Trợ động từ phủ định + Đại từ?\nMệnh đề phủ định, Trợ động từ khẳng định + Đại từ?',
    content: `### 1. Nguyên Tắc Cốt Lõi
- Nếu vế trước là **Khẳng định** -> Đuôi là **Phủ định**: *You are ready, aren't you?*
- Nếu vế trước là **Phủ định** -> Đuôi là **Khẳng định**: *She hasn't finished, has she?*

### 2. Tám Trường Hợp Ngoại Lệ Hay Gặp Trong Đề Thi
1. **I am ... -> aren't I?** (*I am invited to the VIP party, aren't I?*)
2. **Let's ... -> shall we?** (*Let's review the mock test, shall we?*)
3. **Câu mệnh lệnh (Do this / Don't do that) -> will you?** (*Close the window, will you?*)
4. **Vế trước chứa từ bán phủ định (seldom, rarely, hardly, never, little) -> Đuôi KHẲNG ĐỊNH:**
   - *He seldom eats spicy food, **does he**?*
5. **Chủ ngữ là Nothing, Everything, Something -> Đại từ đuôi là IT:**
   - *Nothing went wrong during the launch, **did it**?*
6. **Chủ ngữ là Nobody, No one, Everyone, Somebody -> Đại từ đuôi là THEY:**
   - *Everyone enjoyed the banquet, **didn't they**?*`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'Nobody in the accounting department was aware of the policy revision, ________?',
        options: ['were they', 'wasn\'t they', 'was he', 'didn\'t they'],
        answer: 'were they',
        explanation: '"Nobody" mang nghĩa phủ định nên đuôi phải ở dạng khẳng định. Đại từ thay thế cho Nobody là "they", đi với to be số nhiều "were they".'
      },
      {
        question: 'Let\'s take a short coffee break before we examine the final section, ________?',
        options: ['shall we', 'will we', 'do we', 'can we'],
        answer: 'shall we',
        explanation: 'Quy tắc đặc biệt: Lời rủ rê bắt đầu bằng "Let\'s" luôn dùng câu hỏi đuôi "shall we?".'
      }
    ])
  },

  // --- 15. Cấu Trúc So Sánh (Comparatives & Double Comparatives) (A2-B2) ---
  {
    id: 15,
    title: 'Cấu Trúc So Sánh & So Sánh Kép (The more... the more...)',
    level: 'A2-B2',
    summary: 'So sánh hơn, so sánh nhất, so sánh bằng và cấu trúc so sánh kép (càng... thì càng...) ăn điểm trong IELTS Writing.',
    formula: 'So sánh kép: The + comp + S + V, the + comp + S + V',
    content: `### 1. So Sánh Hơn & So Sánh Nhất
- Tính từ ngắn: adj-er than / the adj-est (*taller than, the fastest*).
- Tính từ dài: more adj than / the most adj (*more efficient than, the most innovative*).
- Bất quy tắc: good -> better -> best | bad -> worse -> worst | far -> farther/further -> furthest.

### 2. Cấu Trúc So Sánh Kép (Double Comparatives)
Diễn tả hai vế biến thiên cùng lúc ("Càng ... thì càng ..."):
- **Công thức:** The + [so sánh hơn] + S + V, the + [so sánh hơn] + S + V.
  - *Ví dụ:* **The more** you practice with authentic tests, **the more confident** you become.
  - *Ví dụ:* **The higher** the inflation rate, **the less purchasing power** consumers possess.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The more sophisticated the cyberattacks become, ________ the security measures must be.',
        options: ['more resilient', 'the more resilient', 'resilient', 'the resilient'],
        answer: 'the more resilient',
        explanation: 'Cấu trúc so sánh kép: "The + so sánh hơn + S + V, THE + so sánh hơn + S + V".'
      },
      {
        question: 'Renewable energy is becoming increasingly ________ than conventional fossil fuels.',
        options: ['cost-effective', 'more cost-effective', 'most cost-effective', 'cost-effectively'],
        answer: 'more cost-effective',
        explanation: 'Sau "than" ta dùng dạng so sánh hơn của tính từ dài: "more cost-effective".'
      }
    ])
  },

  // --- 16. Giới Từ Chỉ Thời Gian & Nơi Chốn (Prepositions) (A1-B1) ---
  {
    id: 16,
    title: 'Giới Từ Thời Gian & Nơi Chốn (Prepositions: In, On, At & Others)',
    level: 'A1-B1',
    summary: 'Quy tắc tam giác kim tự tháp của In, On, At và các giới từ hay nhầm lẫn: by, until, during, for, since.',
    formula: 'At (giờ/điểm cụ thể) -> On (ngày/bề mặt) -> In (tháng/năm/không gian lớn)',
    content: `### 1. Tam giác Kim Tự Tháp Giới Từ
- **AT (Điểm cụ thể nhất):**
  - Thời gian: giờ cụ thể (*at 8:30 AM*), thời điểm ngắn (*at noon, at midnight, at dawn*).
  - Nơi chốn: địa chỉ cụ thể (*at 221B Baker Street*), địa điểm cụ thể (*at the bus stop, at the station*).
- **ON (Mức độ vừa):**
  - Thời gian: các thứ trong tuần (*on Monday*), ngày cụ thể (*on July 15th*), ngày lễ có chữ "day" (*on Christmas Day*).
  - Nơi chốn: bề mặt phẳng (*on the table, on the floor*), phương tiện công cộng lớn (*on the bus, on the train, on the plane*).
- **IN (Bao quát nhất):**
  - Thời gian: tháng, năm, thế kỷ, mùa (*in August, in 2026, in the 21st century, in summer*).
  - Nơi chốn: thành phố, quốc gia, lục địa (*in Hanoi, in Vietnam, in Asia*), bên trong không gian kín (*in the room, in the box*).

### 2. Phân biệt During vs For vs Since
- **During + Noun:** Trong suốt khoảng thời gian diễn ra sự kiện (*during the meeting, during the summer vacation*).
- **For + Khoảng thời gian:** Trong độ dài bao lâu (*for three hours, for five years*).
- **Since + Mốc thời gian:** Kể từ thời điểm nào (*since 2020, since yesterday*).`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The global climate symposium will officially open ________ Monday morning, October 12th.',
        options: ['at', 'in', 'on', 'by'],
        answer: 'on',
        explanation: 'Đi kèm với buổi cụ thể của một ngày xác định ("Monday morning / October 12th"), ta dùng giới từ "on".'
      },
      {
        question: 'Mobile phones must be switched off ________ the entire duration of the examination.',
        options: ['during', 'for', 'since', 'while'],
        answer: 'during',
        explanation: '"During + Noun phrase" diễn tả trong suốt quá trình diễn ra kỳ thi.'
      }
    ])
  },

  // --- 17. Mạo Từ (Articles: A, An, The & Zero Article) (A1-B2) ---
  {
    id: 17,
    title: 'Mạo Từ Toàn Diện (Articles: A, An, The & Zero Article)',
    level: 'A1-B2',
    summary: 'Khi nào dùng The, khi nào không dùng mạo từ (zero article), và các trường hợp chỉ tên địa lý, bệnh tật, môn thể thao.',
    formula: 'A/An (chưa xác định, số ít) | The (đã xác định/duy nhất) | Zero Article (tổng quát/danh từ trừu tượng)',
    content: `### 1. Quy tắc sử dụng mạo từ
- **A / An:** Đi với danh từ đếm được số ít, được nhắc tới **lần đầu tiên** hoặc mang nghĩa "một bất kỳ":
  - *An* đứng trước các từ phát âm bằng nguyên âm (/i/, /e/, /æ/, /ʌ/, /ɒ/): *an hour, an honest man, an umbrella*.
  - *A* đứng trước phụ âm: *a university, a European country* (phát âm là /j/ - bán phụ âm).
- **THE:** Đi với danh từ đã được xác định (cả người nói và nghe đều biết rõ), hoặc vật thể duy nhất:
  - *the Sun, the Moon, the President, the Internet*.
  - Đi với nhạc cụ: *play the piano, play the violin*.
  - Đi với dãy núi số nhiều (*the Himalayas*), chuỗi đảo (*the Philippines*), sông/đại dương (*the Nile, the Pacific*).

### 2. Zero Article (Không dùng mạo từ)
- Không dùng mạo từ trước:
  - Tên bữa ăn chung chung: *have breakfast, for dinner*.
  - Môn thể thao: *play football, play tennis*.
  - Danh từ số nhiều hoặc không đếm được mang tính khái quát: *Dogs are loyal. / Knowledge is power.*
  - Tên một ngọn núi đơn lẻ (*Mount Everest*) hoặc một hồ nước (*Lake Michigan*).`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'He obtained his MBA degree from ________ prestigious European university last summer.',
        options: ['a', 'an', 'the', 'no article'],
        answer: 'a',
        explanation: 'Từ "prestigious" bắt đầu bằng âm phụ âm /p/, đi với danh từ số ít lần đầu nhắc tới dùng "a".'
      },
      {
        question: '________ Pacific Ocean is the largest and deepest of Earth\'s oceanic divisions.',
        options: ['A', 'An', 'The', 'Zero article'],
        answer: 'The',
        explanation: 'Tên đại dương, biển, sông ngòi luôn bắt buộc đi kèm mạo từ xác định "The".'
      }
    ])
  },

  // --- 18. Cụm Động Từ Thông Dụng & Quy Tắc Tách Từ (Phrasal Verbs) (B1-B2) ---
  {
    id: 18,
    title: 'Cụm Động Từ & Quy Tắc Tách Từ (Phrasal Verbs: Rules & Collocations)',
    level: 'B1-B2',
    summary: 'Phân loại cụm động từ có thể tách (separable) và không thể tách (inseparable), cùng 30 phrasal verbs phổ biến nhất đề thi.',
    formula: 'Separable: Turn it off (Bắt buộc tách nếu là đại từ) | Inseparable: Look forward to + V-ing',
    content: `### 1. Phân loại Phrasal Verbs
- **Cụm động từ có thể tách (Separable):**
  - Tân ngữ là danh từ: Đặt trước hoặc sau giới từ đều được (*turn the light off* hoặc *turn off the light*).
  - **Tân ngữ là đại từ (it, them, him, her): BẮT BUỘC đặt ở giữa** (*turn IT off*, KHÔNG ĐƯỢC NÓI *turn off it*).
- **Cụm động từ không thể tách (Inseparable):**
  - Tân ngữ luôn đứng sau cụm từ: *look after my sister*, *run into an old friend*.
- **Cụm động từ ba từ (Three-part verbs):** Luôn không tách: *look forward to, catch up with, put up with, get rid of*.

### 2. Các Phrasal Verbs ghi điểm nhiều nhất
- **Call off:** Hủy bỏ (bằng *cancel*).
- **Put off:** Trì hoãn (bằng *postpone*).
- **Figure out:** Hiểu ra, tìm ra cách giải quyết (bằng *understand/resolve*).
- **Carry out:** Tiến hành (cuộc khảo sát, nghiên cứu) (bằng *conduct*).
- **Look forward to + V-ing:** Rất mong đợi điều gì.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The board of directors decided to ________ the meeting due to the sudden illness of the chairperson.',
        options: ['call off', 'call on', 'turn out', 'put up'],
        answer: 'call off',
        explanation: '"Call off" nghĩa là hủy bỏ (cancel) cuộc họp.'
      },
      {
        question: 'We are eagerly looking forward to ________ your delegation at our international symposium next week.',
        options: ['welcome', 'welcoming', 'welcomed', 'be welcomed'],
        answer: 'welcoming',
        explanation: 'Cấu trúc "look forward to" đi kèm danh động từ (V-ing): "looking forward to welcoming".'
      }
    ])
  },

  // --- 19. Thể Nhờ Vả (Causative Form: Have & Get) (A2-B2) ---
  {
    id: 19,
    title: 'Thể Nhờ Vả & Sai Khiến (Causative Form: Have, Get, Make, Let)',
    level: 'A2-B2',
    summary: 'Cấu trúc nhờ ai làm gì (chủ động) hoặc cho việc gì được làm bởi người khác (bị động).',
    formula: 'Chủ động: Have someone V_inf | Get someone to V\nBị động: Have/Get something V3/ed',
    content: `### 1. Thể Nhờ Vả Chủ Động (Active Causative)
- **HAVE someone V_inf:** Nhờ/thuê ai đó làm việc gì:
  - *Ví dụ:* I had the mechanic **inspect** my car brakes.
- **GET someone TO-V:** Thuyết phục hoặc nhờ ai làm việc gì:
  - *Ví dụ:* She got her roommate **to proofread** her thesis.
- **MAKE someone V_inf:** Bắt buộc ai phải làm gì:
  - *Ví dụ:* The strict coach made the athletes **run** 10 kilometers.
- **LET someone V_inf:** Cho phép ai làm gì:
  - *Ví dụ:* The teacher let us **leave** the classroom early.

### 2. Thể Nhờ Vả Bị Động (Passive Causative)
Khi dịch vụ được thực hiện cho mình bởi thợ hoặc người chuyên môn:
- **Công thức:** S + have / get + Something + **V3/ed** (+ by someone)
  - *Ví dụ:* We had our roof **repaired** after the storm. (Chúng tôi đã nhờ thợ sửa mái nhà).
  - *Ví dụ:* You should get your eyes **checked** annually.`,
    practiceQuizJson: JSON.stringify([
      {
        question: 'The marketing manager had the graphic designer ________ the promotional banner before Friday.',
        options: ['revise', 'to revise', 'revised', 'revising'],
        answer: 'revise',
        explanation: 'Cấu trúc nhờ vả chủ động với "have": "have someone + V_inf" -> "revise".'
      },
      {
        question: 'We need to get our central heating system ________ before the winter frost arrives.',
        options: ['servicing', 'serviced', 'to service', 'service'],
        answer: 'serviced',
        explanation: 'Cấu trúc nhờ vả bị động: "get something + V3/ed" -> "serviced".'
      }
    ])
  },

  // --- 20. Liên Từ Chỉ Nhượng Bộ & Nguyên Nhân (Conjunctions) (B1-B2) ---
  {
    id: 20,
    title: 'Liên Từ Chỉ Nhượng Bộ & Nguyên Nhân (Conjunctions of Contrast & Cause)',
    level: 'B1-B2',
    summary: 'Phân biệt tuyệt đối giữa liên từ nối mệnh đề (Although, Because) và giới từ nối cụm danh từ (In spite of, Because of).',
    formula: 'Although + S + V | In spite of / Despite + Noun/V-ing\nBecause + S + V | Because of / Due to + Noun/V-ing',
    content: `### 1. Nhóm Nhượng Bộ (Tương Phản: Mặc Dù)
- **Đi với Mệnh đề (S + V):**
  - *Although / Even though / Though + S + V:*
  - *Ví dụ:* Although the budget was constrained, the team delivered outstanding results.
- **Đi với Cụm Danh Từ / Danh Động Từ (Noun Phrase / V-ing):**
  - *Despite / In spite of + Noun Phrase / V-ing:*
  - *Ví dụ:* In spite of the tight budget, the team delivered outstanding results.
  - *Lưu ý thi cử:* **Despite** KHÔNG ĐI VỚI "of" (Dùng "Despite", KHÔNG dùng "Despite of").
  - Nếu muốn dùng mệnh đề sau despite: dùng cụm *Despite the fact that + S + V*.

### 2. Nhóm Nguyên Nhân (Bởi Vì)
- **Đi với Mệnh đề (S + V):**
  - *Because / Since / As + S + V:*
  - *Ví dụ:* As the demand for clean energy is surging, battery manufacturers are expanding capacity.
- **Đi với Cụm Danh Từ / V-ing:**
  - *Because of / Due to / Owing to / On account of + Noun Phrase:*
  - *Ví dụ:* The flight was grounded **due to dense fog** at the airport.`,
    practiceQuizJson: JSON.stringify([
      {
        question: '________ the unexpected technical malfunction during the demo, the client decided to proceed with the contract.',
        options: ['Although', 'Despite', 'Because', 'Even though'],
        answer: 'Despite',
        explanation: '"The unexpected technical malfunction" là cụm danh từ chỉ sự tương phản, ta dùng "Despite" (hoặc In spite of).'
      },
      {
        question: 'The scheduled outdoor marathon was postponed ________ the torrential downpour.',
        options: ['because', 'because of', 'since', 'as'],
        answer: 'because of',
        explanation: '"The torrential downpour" là cụm danh từ chỉ nguyên nhân, đi kèm giới từ "because of".'
      }
    ])
  }
];
