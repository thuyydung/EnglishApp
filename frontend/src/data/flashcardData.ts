import { FlashcardDeck, FlashcardItem } from '../types';

export interface FlashcardDeckExtended extends FlashcardDeck {
  iconName: string;
  totalCards: number;
}

export const FLASHCARD_DECKS_DATA: FlashcardDeckExtended[] = [
  {
    id: 1,
    title: '600 Từ Vựng TOEIC Căn Bản & Văn Phòng',
    description: 'Từ vựng cốt lõi thường xuyên xuất hiện trong bài thi TOEIC Part 5, 6 và hợp đồng kinh doanh',
    deckType: 'TOEIC',
    status: 'Đang học',
    color: 'from-blue-600 to-indigo-700',
    iconName: 'Briefcase',
    totalCards: 15,
  },
  {
    id: 2,
    title: 'IELTS Academic Vocabulary Band 7.5+',
    description: 'Bộ từ vựng học thuật chuyên sâu nâng tầm band điểm Writing Task 2 & Reading',
    deckType: 'IELTS',
    status: 'Mục tiêu',
    color: 'from-purple-600 to-indigo-800',
    iconName: 'GraduationCap',
    totalCards: 10,
  },
  {
    id: 3,
    title: '50 Phrasal Verbs Thông Dụng Nhất',
    description: 'Các cụm động từ tự nhiên người bản xứ hay dùng trong đời sống và giao tiếp công sở',
    deckType: 'General',
    status: 'Đang học',
    color: 'from-sky-500 to-blue-700',
    iconName: 'Zap',
    totalCards: 10,
  },
  {
    id: 4,
    title: 'Thành Ngữ Idioms Band 8.0+ Speaking',
    description: 'Thành ngữ tự nhiên, diễn đạt trôi chảy giúp ghi điểm tiêu chí Lexical Resource',
    deckType: 'Speaking',
    status: 'Đang học',
    color: 'from-amber-500 to-orange-600',
    iconName: 'Sparkles',
    totalCards: 8,
  },
  {
    id: 5,
    title: 'Công Nghệ, Kỹ Thuật Số & AI',
    description: 'Thuật ngữ trí tuệ nhân tạo, an ninh mạng, phát triển phần mềm và chuyển đổi số',
    deckType: 'Tech',
    status: 'Mới',
    color: 'from-cyan-600 to-blue-800',
    iconName: 'Cpu',
    totalCards: 7,
  },
  {
    id: 6,
    title: 'Đời Sống, Con Người & Gia Đình',
    description: 'Từ vựng sinh hoạt thường nhật, quan hệ xã hội, nhà cửa và thói quen',
    deckType: 'Life',
    status: 'Căn bản',
    color: 'from-emerald-500 to-teal-700',
    iconName: 'BookOpen',
    totalCards: 5,
  },
  {
    id: 7,
    title: 'Ẩm Thực, Y Tế & Chăm Sóc Sức Khỏe',
    description: 'Từ vựng nhà hàng, chế độ dinh dưỡng, triệu chứng bệnh và phòng khám',
    deckType: 'Health',
    status: 'Căn bản',
    color: 'from-rose-500 to-pink-700',
    iconName: 'BookOpen',
    totalCards: 5,
  },
  {
    id: 8,
    title: 'Du Lịch, Khách Sạn & Giao Thông',
    description: 'Hỏi đường, thủ tục check-in sân bay, đặt phòng khách sạn và trải nghiệm nghỉ dưỡng',
    deckType: 'Travel',
    status: 'Đang học',
    color: 'from-blue-500 to-teal-600',
    iconName: 'Plane',
    totalCards: 5,
  },
  {
    id: 9,
    title: 'Kinh Doanh, Đàm Phán & Đầu Tư Tài Chính',
    description: 'Thương lượng giá cả, ký kết hợp đồng thương mại, lãi suất và báo cáo doanh thu',
    deckType: 'Business',
    status: 'Nâng cao',
    color: 'from-blue-700 to-slate-800',
    iconName: 'Briefcase',
    totalCards: 4,
  },
  {
    id: 10,
    title: 'Môi Trường & Phát Triển Bền Vững',
    description: 'Biến đổi khí hậu, năng lượng tái tạo, rác thải nhựa và đa dạng sinh học',
    deckType: 'IELTS',
    status: 'Nâng cao',
    color: 'from-green-600 to-emerald-800',
    iconName: 'BookOpen',
    totalCards: 4,
  },
];

export const FLASHCARD_ITEMS_MAP: Record<number, FlashcardItem[]> = {
  // --- DECK 1: 600 Từ Vựng TOEIC Căn Bản ---
  1: [
    { id: 101, frontText: 'Negotiation', phonetic: '/nɪˌɡoʊ.ʃiˈeɪ.ʃən/', hint: 'Danh từ: Sự đàm phán thương lượng', backText: 'Sự đàm phán, thương lượng hợp đồng giữa hai hoặc nhiều bên', sortOrder: 1 },
    { id: 102, frontText: 'Implementation', phonetic: '/ˌɪm.plə.menˈteɪ.ʃən/', hint: 'Danh từ: Sự thực hiện, triển khai', backText: 'Sự triển khai thực hiện kế hoạch hoặc chính sách mới', sortOrder: 2 },
    { id: 103, frontText: 'Candidate', phonetic: '/ˈkæn.dɪ.deɪt/', hint: 'Danh từ: Ứng viên xin việc', backText: 'Người nộp đơn ứng tuyển cho một vị trí công việc', sortOrder: 3 },
    { id: 104, frontText: 'Compensation', phonetic: '/ˌkɑːm.pənˈseɪ.ʃən/', hint: 'Danh từ: Tiền lương bồi thường', backText: 'Khoản tiền đền bù thiệt hại hoặc gói lương thưởng', sortOrder: 4 },
    { id: 105, frontText: 'Warranty', phonetic: '/ˈwɔːr.ən.t̬i/', hint: 'Danh từ: Giấy bảo hành sản phẩm', backText: 'Cam kết bằng văn bản sửa chữa sản phẩm miễn phí trong thời hạn', sortOrder: 5 },
    { id: 106, frontText: 'Expenditure', phonetic: '/ɪkˈspen.də.tʃɚ/', hint: 'Danh từ: Khoản chi tiêu ngân sách', backText: 'Tổng số tiền đã chi tiêu cho một mục đích cụ thể', sortOrder: 6 },
    { id: 107, frontText: 'Merger', phonetic: '/ˈmɝː.dʒɚ/', hint: 'Danh từ: Sự sáp nhập công ty', backText: 'Sự kết hợp hợp nhất giữa hai doanh nghiệp thành một', sortOrder: 7 },
    { id: 108, frontText: 'Productivity', phonetic: '/ˌproʊ.dʌkˈtɪv.ə.t̬i/', hint: 'Danh từ: Năng suất làm việc', backText: 'Hiệu quả và tốc độ tạo ra sản phẩm của nhân sự/máy móc', sortOrder: 8 },
    { id: 109, frontText: 'Compliance', phonetic: '/kəmˈplaɪ.əns/', hint: 'Danh từ: Sự tuân thủ pháp lý', backText: 'Việc hành động đúng theo quy định và tiêu chuẩn pháp luật', sortOrder: 9 },
    { id: 110, frontText: 'Dividend', phonetic: '/ˈdɪv.ə.dend/', hint: 'Danh từ: Cổ tức chia cho cổ đông', backText: 'Lợi nhuận được công ty chi trả định kỳ cho người giữ cổ phiếu', sortOrder: 10 },
    { id: 111, frontText: 'Revenue', phonetic: '/ˈrev.ə.nuː/', hint: 'Danh từ: Tổng doanh thu', backText: 'Tổng số tiền một doanh nghiệp thu về từ việc bán hàng', sortOrder: 11 },
    { id: 112, frontText: 'Itinerary', phonetic: '/aɪˈtɪn.ə.rer.i/', hint: 'Danh từ: Lịch trình chuyến công tác', backText: 'Bản kế hoạch chi tiết các điểm đến và thời gian của chuyến đi', sortOrder: 12 },
    { id: 113, frontText: 'Specifications', phonetic: '/ˌspes.ə.fəˈkeɪ.ʃənz/', hint: 'Danh từ: Thông số kỹ thuật', backText: 'Mô tả chi tiết về kích thước, vật liệu và yêu cầu kỹ thuật', sortOrder: 13 },
    { id: 114, frontText: 'Subsidize', phonetic: '/ˈsʌb.sə.daɪz/', hint: 'Động từ: Trợ cấp kinh phí', backText: 'Chính phủ hoặc tổ chức hỗ trợ tiền để giảm giá thành sản phẩm', sortOrder: 14 },
    { id: 115, frontText: 'Unanimous', phonetic: '/juːˈnæn.ə.məs/', hint: 'Tính từ: Nhất trí đồng lòng 100%', backText: 'Tất cả mọi thành viên đều có chung một ý kiến và biểu quyết tán thành', sortOrder: 15 },
  ],

  // --- DECK 2: IELTS Academic Vocabulary Band 7.5+ ---
  2: [
    { id: 201, frontText: 'Unprecedented', phonetic: '/ʌnˈpres.ə.den.t̬ɪd/', hint: 'Tính từ: Chưa từng có tiền lệ', backText: 'Chưa từng xảy ra hoặc chưa từng được biết đến trong lịch sử trước đây', sortOrder: 1 },
    { id: 202, frontText: 'Exacerbate', phonetic: '/ɪɡˈzæs.ɚ.beɪt/', hint: 'Động từ: Làm trầm trọng thêm', backText: 'Làm cho một vấn đề tồi tệ hoặc một căn bệnh trở nên nghiêm trọng hơn', sortOrder: 2 },
    { id: 203, frontText: 'Ubiquitous', phonetic: '/juːˈbɪk.wə.t̬əs/', hint: 'Tính từ: Có mặt ở khắp mọi nơi', backText: 'Phổ biến rộng rãi đến mức dường như hiện diện ở bất cứ đâu', sortOrder: 3 },
    { id: 204, frontText: 'Pragmatic', phonetic: '/præɡˈmæt̬.ɪk/', hint: 'Tính từ: Thực tế, thực dụng', backText: 'Giải quyết các vấn đề dựa trên điều kiện thực tế thay vì lý thuyết suông', sortOrder: 4 },
    { id: 205, frontText: 'Disparity', phonetic: '/dɪˈsper.ə.t̬i/', hint: 'Danh từ: Sự chênh lệch bất bình đẳng', backText: 'Sự khác biệt lớn và không công bằng (về thu nhập, địa vị xã hội)', sortOrder: 5 },
    { id: 206, frontText: 'Mitigate', phonetic: '/ˈmɪt̬.ə.ɡeɪt/', hint: 'Động từ: Giảm thiểu tác hại', backText: 'Làm giảm mức độ nghiêm trọng, đau đớn hoặc tổn hại của một sự việc', sortOrder: 6 },
    { id: 207, frontText: 'Paradigm', phonetic: '/ˈper.ə.daɪm/', hint: 'Danh từ: Mô hình, khuôn mẫu tư duy', backText: 'Hệ thống mô hình mẫu mực hoặc khuôn khổ lý thuyết được chấp nhận', sortOrder: 7 },
    { id: 208, frontText: 'Coherent', phonetic: '/koʊˈhɪr.ənt/', hint: 'Tính từ: Mạch lạc, logic chặt chẽ', backText: 'Được diễn đạt rõ ràng và các phần liên kết chặt chẽ với nhau', sortOrder: 8 },
    { id: 209, frontText: 'Proliferation', phonetic: '/prəˌlɪf.əˈreɪ.ʃən/', hint: 'Danh từ: Sự sinh sôi bùng nổ nhanh chóng', backText: 'Sự gia tăng đột biến về số lượng hoặc quy mô của sự vật hiện tượng', sortOrder: 9 },
    { id: 210, frontText: 'Detrimental', phonetic: '/ˌdet.rəˈmen.t̬əl/', hint: 'Tính từ: Có hại, gây tổn hại', backText: 'Gây ra tổn thất hoặc tác động tiêu cực đến sức khỏe/môi trường', sortOrder: 10 },
  ],

  // --- DECK 3: 50 Phrasal Verbs Thông Dụng ---
  3: [
    { id: 301, frontText: 'Call off', phonetic: '/kɔːl ɔːf/', hint: 'Cụm động từ: Hủy bỏ sự kiện', backText: 'Quyết định hủy bỏ một sự kiện hoặc kế hoạch đã được sắp xếp trước đó', sortOrder: 1 },
    { id: 302, frontText: 'Put off', phonetic: '/pʊt ɔːf/', hint: 'Cụm động từ: Hoãn lại sang thời điểm khác', backText: 'Trì hoãn việc gì sang một ngày hoặc giờ muộn hơn', sortOrder: 2 },
    { id: 303, frontText: 'Carry out', phonetic: '/ˈker.i aʊt/', hint: 'Cụm động từ: Tiến hành thực hiện', backText: 'Thực hiện một cuộc khảo sát, thí nghiệm hoặc mệnh lệnh', sortOrder: 3 },
    { id: 304, frontText: 'Figure out', phonetic: '/ˈfɪɡ.jɚ aʊt/', hint: 'Cụm động từ: Tìm ra giải pháp / Hiểu ra', backText: 'Suy nghĩ và tìm ra lời giải cho một bài toán khó hoặc tình huống phức tạp', sortOrder: 4 },
    { id: 305, frontText: 'Look forward to', phonetic: '/lʊk ˈfɔːr.wɚd tuː/', hint: 'Cụm động từ (+ V-ing): Trông đợi hào hứng', backText: 'Cảm thấy vui sướng và háo hức mong chờ một sự việc sắp diễn ra', sortOrder: 5 },
    { id: 306, frontText: 'Turn down', phonetic: '/tɝːn daʊn/', hint: 'Cụm động từ: Từ chối lời mời/đề xuất', backText: 'Bác bỏ hoặc từ chối một lời mời làm việc, lời tỏ tình hoặc đề nghị', sortOrder: 6 },
    { id: 307, frontText: 'Give up', phonetic: '/ɡɪv ʌp/', hint: 'Cụm động từ: Từ bỏ nỗ lực / Đầu hàng', backText: 'Ngừng cố gắng thực hiện một mục tiêu hoặc bỏ một thói quen', sortOrder: 7 },
    { id: 308, frontText: 'Run out of', phonetic: '/rʌn aʊt əv/', hint: 'Cụm động từ: Hết sạch nguồn dự trữ', backText: 'Sử dụng hết sạch một nguồn tài nguyên (tiền, xăng, thời gian, kiên nhẫn)', sortOrder: 8 },
    { id: 309, frontText: 'Come up with', phonetic: '/kʌm ʌp wɪð/', hint: 'Cụm động từ: Nghĩ ra ý tưởng mới', backText: 'Nảy ra một ý tưởng sáng tạo, đề xuất mới hoặc giải pháp đột phá', sortOrder: 9 },
    { id: 310, frontText: 'Put up with', phonetic: '/pʊt ʌp wɪð/', hint: 'Cụm động từ: Chịu đựng điều khó chịu', backText: 'Chấp nhận chịu đựng một người hoặc hoàn cảnh phiền toái mà không phàn nàn', sortOrder: 10 },
  ],

  // --- DECK 4: Thành Ngữ Idioms Band 8.0+ ---
  4: [
    { id: 401, frontText: 'Hit the nail on the head', phonetic: '/hɪt ðə neɪl ɒn ðə hed/', hint: 'Thành ngữ: Nói trúng tim đen / Đúng hoàn toàn', backText: 'Nói hoặc phân tích chính xác tuyệt đối bản chất của vấn đề', sortOrder: 1 },
    { id: 402, frontText: 'Bite the bullet', phonetic: '/baɪt ðə ˈbʊl.ɪt/', hint: 'Thành ngữ: Cắn răng chịu đựng để làm', backText: 'Dũng cảm đối mặt và làm một việc khó khăn mà mình từng né tránh', sortOrder: 2 },
    { id: 403, frontText: 'Once in a blue moon', phonetic: '/wʌns ɪn ə bluː muːn/', hint: 'Thành ngữ: Rất hiếm khi xảy ra', backText: 'Một sự việc rất hy hữu, năm thì mười họa mới xảy ra một lần', sortOrder: 3 },
    { id: 404, frontText: 'Burn the midnight oil', phonetic: '/bɝːn ðə ˈmɪd.naɪt ɔɪl/', hint: 'Thành ngữ: Thức khuya cày cuốc', backText: 'Làm việc hoặc ôn thi chăm chỉ đến tận đêm muộn', sortOrder: 4 },
    { id: 405, frontText: 'See eye to eye', phonetic: '/siː aɪ tuː aɪ/', hint: 'Thành ngữ: Hoàn toàn đồng thuận ý kiến', backText: 'Hai người hoàn toàn thấu hiểu và có cùng quan điểm về một vấn đề', sortOrder: 5 },
    { id: 406, frontText: 'Cut corners', phonetic: '/kʌt ˈkɔːr.nɚz/', hint: 'Thành ngữ: Đi đường tắt / Làm ẩu để tiết kiệm', backText: 'Làm một việc qua loa, cẩu thả để tiết kiệm thời gian hoặc tiền bạc', sortOrder: 6 },
    { id: 407, frontText: 'Piece of cake', phonetic: '/piːs əv keɪk/', hint: 'Thành ngữ: Dễ như ăn kẹo', backText: 'Một công việc hoặc bài kiểm tra cực kỳ dễ dàng hoàn thành', sortOrder: 7 },
    { id: 408, frontText: 'Cost an arm and a leg', phonetic: '/kɑːst ən ɑːrm ənd ə leɡ/', hint: 'Thành ngữ: Giá đắt cắt cổ', backText: 'Một món đồ hoặc dịch vụ có mức giá cực kỳ đắt đỏ', sortOrder: 8 },
  ],

  // --- DECK 5: Công Nghệ, Kỹ Thuật Số & AI ---
  5: [
    { id: 501, frontText: 'Algorithm', phonetic: '/ˈæl.ɡə.rɪ.ðəm/', hint: 'Danh từ: Thuật toán máy tính', backText: 'Tập hợp các chỉ thị từng bước để máy tính giải quyết một bài toán', sortOrder: 1 },
    { id: 502, frontText: 'Artificial Intelligence', phonetic: '/ˌɑːr.t̬ə.fɪʃ.əl ɪnˈtel.ə.dʒəns/', hint: 'Cụm danh từ: Trí tuệ nhân tạo (AI)', backText: 'Hệ thống phần mềm có khả năng mô phỏng tư duy và học hỏi của con người', sortOrder: 2 },
    { id: 503, frontText: 'Cybersecurity', phonetic: '/ˌsaɪ.bɚ.səˈkjʊr.ə.t̬i/', hint: 'Danh từ: An toàn an ninh mạng', backText: 'Biện pháp bảo vệ mạng máy tính và dữ liệu chống lại sự tấn công trái phép', sortOrder: 3 },
    { id: 504, frontText: 'Scalability', phonetic: '/ˌskeɪ.ləˈbɪl.ə.t̬i/', hint: 'Danh từ: Khả năng mở rộng quy mô hệ thống', backText: 'Khả năng duy trì hiệu năng của phần mềm khi lượng người dùng tăng đột biến', sortOrder: 4 },
    { id: 505, frontText: 'Cloud Computing', phonetic: '/klaʊd kəmˈpjuː.t̬ɪŋ/', hint: 'Cụm danh từ: Điện toán đám mây', backText: 'Cung cấp tài nguyên máy chủ và lưu trữ qua mạng Internet', sortOrder: 5 },
    { id: 506, frontText: 'Automation', phonetic: '/ˌɑː.t̬əˈmeɪ.ʃən/', hint: 'Danh từ: Tự động hóa', backText: 'Việc ứng dụng công nghệ để vận hành quy trình mà không cần con người', sortOrder: 6 },
    { id: 507, frontText: 'Blockchain', phonetic: '/ˈblɑːk.tʃeɪn/', hint: 'Danh từ: Chuỗi khối phi tập trung', backText: 'Công nghệ lưu trữ dữ liệu phân tán, minh bạch và không thể chỉnh sửa', sortOrder: 7 },
  ],

  // --- DECK 6: Đời Sống, Con Người & Gia Đình ---
  6: [
    { id: 601, frontText: 'Sibling', phonetic: '/ˈsɪb.lɪŋ/', hint: 'Danh từ: Anh chị em ruột', backText: 'Người có cùng cha mẹ với mình (anh trai, em gái...)', sortOrder: 1 },
    { id: 602, frontText: 'Neighborhood', phonetic: '/ˈneɪ.bɚ.hʊd/', hint: 'Danh từ: Khu phố làng xóm', backText: 'Khu vực xung quanh nơi một người sinh sống cùng các hộ dân lân cận', sortOrder: 2 },
    { id: 603, frontText: 'Adolescence', phonetic: '/ˌæd.əˈles.əns/', hint: 'Danh từ: Tuổi dậy thì / Tuổi vị thành niên', backText: 'Giai đoạn chuyển tiếp từ một đứa trẻ sang người trưởng thành', sortOrder: 3 },
    { id: 604, frontText: 'Household', phonetic: '/ˈhaʊs.hoʊld/', hint: 'Danh từ: Hộ gia đình', backText: 'Tất cả những người cùng sống chung dưới một mái nhà', sortOrder: 4 },
    { id: 605, frontText: 'Upbringing', phonetic: '/ˈʌpˌbrɪŋ.ɪŋ/', hint: 'Danh từ: Sự nuôi dạy con cái', backText: 'Sự chăm sóc và giáo dục đứa trẻ nhận được từ cha mẹ khi còn nhỏ', sortOrder: 5 },
  ],

  // --- DECK 7: Ẩm Thực & Y Tế ---
  7: [
    { id: 701, frontText: 'Nutritious', phonetic: '/nuːˈtrɪʃ.əs/', hint: 'Tính từ: Bổ dưỡng, giàu dưỡng chất', backText: 'Chứa nhiều vitamin và khoáng chất cần thiết cho cơ thể phát triển', sortOrder: 1 },
    { id: 702, frontText: 'Prescription', phonetic: '/prɪˈskrɪp.ʃən/', hint: 'Danh từ: Đơn thuốc của bác sĩ', backText: 'Tờ giấy chỉ định thuốc cụ thể do bác sĩ kê cho bệnh nhân', sortOrder: 2 },
    { id: 703, frontText: 'Sedentary', phonetic: '/ˈsed.ən.ter.i/', hint: 'Tính từ: Ít vận động, ngồi nhiều', backText: 'Lối sống ngồi một chỗ quá nhiều và rất ít tham gia hoạt động thể chất', sortOrder: 3 },
    { id: 704, frontText: 'Symptom', phonetic: '/ˈsɪmp.təm/', hint: 'Danh từ: Triệu chứng bệnh lý', backText: 'Dấu hiệu thể chất cho thấy cơ thể đang mắc phải một căn bệnh', sortOrder: 4 },
    { id: 705, frontText: 'Cuisine', phonetic: '/kwɪˈziːn/', hint: 'Danh từ: Phong cách ẩm thực truyền thống', backText: 'Phong cách nấu nướng đặc trưng của một quốc gia hoặc vùng miền', sortOrder: 5 },
  ],

  // --- DECK 8: Du Lịch & Khách Sạn ---
  8: [
    { id: 801, frontText: 'Boarding pass', phonetic: '/ˈbɔːr.dɪŋ ˌpæs/', hint: 'Cụm danh từ: Thẻ lên máy bay', backText: 'Tấm vé cho phép hành khách bước lên máy bay tại cửa khởi hành', sortOrder: 1 },
    { id: 802, frontText: 'Accommodation', phonetic: '/əˌkɑː.məˈdeɪ.ʃən/', hint: 'Danh từ: Chỗ ở lưu trú', backText: 'Nơi ở tạm thời như khách sạn, nhà nghỉ hoặc căn hộ homestay', sortOrder: 2 },
    { id: 803, frontText: 'Baggage claim', phonetic: '/ˈbæɡ.ɪdʒ ˌkleɪm/', hint: 'Cụm danh từ: Băng chuyền nhận hành lý', backText: 'Khu vực tại sân bay nơi hành khách đến nhận lại vali ký gửi', sortOrder: 3 },
    { id: 804, frontText: 'Breathtaking', phonetic: '/ˈbreθˌteɪ.kɪŋ/', hint: 'Tính từ: Đẹp ngoạn mục nín thở', backText: 'Cảnh sắc thiên nhiên vô cùng tráng lệ và làm cho người ngắm sững sờ', sortOrder: 4 },
    { id: 805, frontText: 'Hospitality', phonetic: '/ˌhɑː.spɪˈtæl.ə.t̬i/', hint: 'Danh từ: Lòng hiếu khách / Ngành dịch vụ khách sạn', backText: 'Sự đón tiếp nồng hậu và chu đáo đối với khách du lịch và người lạ', sortOrder: 5 },
  ],

  // --- DECK 9: Kinh Doanh & Tài Chính ---
  9: [
    { id: 901, frontText: 'Acquisition', phonetic: '/ˌæk.wəˈzɪʃ.ən/', hint: 'Danh từ: Sự thâu tóm doanh nghiệp', backText: 'Việc một công ty mua lại cổ phần chi phối của một công ty khác', sortOrder: 1 },
    { id: 902, frontText: 'Feasibility', phonetic: '/ˌfiː.zəˈbɪl.ə.t̬i/', hint: 'Danh từ: Tính khả thi của dự án', backText: 'Mức độ có thể thực hiện thành công trên thực tế của một kế hoạch', sortOrder: 2 },
    { id: 903, frontText: 'Liquidity', phonetic: '/lɪˈkwɪd.ə.t̬i/', hint: 'Danh từ: Tính thanh khoản tiền mặt', backText: 'Khả năng chuyển đổi tài sản thành tiền mặt một cách nhanh chóng', sortOrder: 3 },
    { id: 904, frontText: 'Inflation', phonetic: '/ɪnˈfleɪ.ʃən/', hint: 'Danh từ: Tình trạng lạm phát giá cả', backText: 'Sự gia tăng liên tục của mức giá chung làm giảm sức mua đồng tiền', sortOrder: 4 },
  ],

  // --- DECK 10: Môi Trường & Bền Vững ---
  10: [
    { id: 1001, frontText: 'Renewable', phonetic: '/rɪˈnuː.ə.bəl/', hint: 'Tính từ: Có thể tái tạo được', backText: 'Nguồn năng lượng thiên nhiên không bao giờ cạn kiệt (mặt trời, gió, thủy triều)', sortOrder: 1 },
    { id: 1002, frontText: 'Biodiversity', phonetic: '/ˌbaɪ.oʊ.daɪˈvɝː.sə.t̬i/', hint: 'Danh từ: Đa dạng sinh học', backText: 'Sự phong phú về các loài thực vật và động vật trong một hệ sinh thái', sortOrder: 2 },
    { id: 1003, frontText: 'Deforestation', phonetic: '/diːˌfɔːr.əˈsteɪ.ʃən/', hint: 'Danh từ: Nạn phá rừng', backText: 'Hành động đốn hạ cây rừng trên diện rộng gây mất cân bằng sinh thái', sortOrder: 3 },
    { id: 1004, frontText: 'Sustainability', phonetic: '/səˌsteɪ.nəˈbɪl.ə.t̬i/', hint: 'Danh từ: Tính bền vững lâu dài', backText: 'Sự phát triển đáp ứng nhu cầu hiện tại mà không làm hại đến thế hệ tương lai', sortOrder: 4 },
  ],
};
